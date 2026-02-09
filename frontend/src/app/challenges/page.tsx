'use client';

import { useEffect, useState, useMemo } from 'react';
import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';
import Header from '@/components/layout/Header';
import { challengesApi } from '@/lib/api/challenges';
import { Challenge } from '@/types';
import Link from 'next/link';
import { getDifficultyColor } from '@/lib/utils';

export default function ChallengesPage() {
  const { user, loading: authLoading } = useAuth();
  const router = useRouter();
  const [challenges, setChallenges] = useState<Challenge[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!authLoading && !user) {
      router.push('/login');
    }
  }, [user, authLoading, router]);

  useEffect(() => {
    if (user) {
      loadChallenges();
    }
  }, [user]);

  // Prevent navigation to completed challenges - global click interceptor
  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const completedCard = target.closest('[data-completed="true"]');
      if (completedCard) {
        e.preventDefault();
        e.stopPropagation();
        e.stopImmediatePropagation();
        return false;
      }
    };

    // Use capture phase to intercept before any other handlers
    document.addEventListener('click', handleClick, true);
    document.addEventListener('mousedown', handleClick, true);
    document.addEventListener('contextmenu', handleClick, true);
    
    return () => {
      document.removeEventListener('click', handleClick, true);
      document.removeEventListener('mousedown', handleClick, true);
      document.removeEventListener('contextmenu', handleClick, true);
    };
  }, []);

  // Reload challenges when page becomes visible (user returns from challenge page)
  useEffect(() => {
    const handleVisibilityChange = () => {
      if (document.visibilityState === 'visible' && user) {
        loadChallenges();
      }
    };
    
    const handleFocus = () => {
      if (user) {
        loadChallenges();
      }
    };
    
    document.addEventListener('visibilitychange', handleVisibilityChange);
    window.addEventListener('focus', handleFocus);
    
    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      window.removeEventListener('focus', handleFocus);
    };
  }, [user]);

  const loadChallenges = async () => {
    try {
      setLoading(true);
      const response = await challengesApi.getAll();
      if (response.success && response.data) {
        const allChallenges = response.data.challenges || [];
        
        // DEBUG: Log raw data
        console.log('=== CHALLENGE GROUPING DEBUG ===');
        console.log('Total challenges received:', allChallenges.length);
        allChallenges.forEach((c: Challenge, i: number) => {
          console.log(`${i + 1}. "${c.title}" - Story: "${c.storyTitle || 'NONE'}", Chapter: ${c.storyChapter || 'N/A'}, Completed: ${c.isCompleted}`);
        });
        
        // Group challenges by story title
        const storyGroups = new Map<string, Challenge[]>();
        const standaloneChallenges: Challenge[] = [];
        
        // First pass: Group by story title
        allChallenges.forEach((challenge: Challenge) => {
          const storyTitle = challenge.storyTitle?.trim();
          if (storyTitle && storyTitle !== '') {
            if (!storyGroups.has(storyTitle)) {
              storyGroups.set(storyTitle, []);
            }
            storyGroups.get(storyTitle)!.push(challenge);
          } else {
            standaloneChallenges.push(challenge);
          }
        });
        
        console.log('🔍 GROUPING: Story groups found:', storyGroups.size);
        storyGroups.forEach((chapters, title) => {
          console.log(`  - "${title}": ${chapters.length} chapters`);
        });
        
        // Second pass: For each story, find and show only the next incomplete chapter
        const groupedChallenges: Challenge[] = [];
        
        storyGroups.forEach((chapters, storyTitle) => {
          // Sort chapters by chapter number (ascending)
          const sortedChapters = [...chapters].sort((a, b) => {
            const chapterA = a.storyChapter ?? 0;
            const chapterB = b.storyChapter ?? 0;
            return chapterA - chapterB;
          });
          
          const totalChapters = sortedChapters.length;
          console.log(`🔍 GROUPING: Processing "${storyTitle}" with ${totalChapters} chapters`);
          
          // Find the FIRST incomplete chapter
          const nextIncompleteChapter = sortedChapters.find(ch => {
            const isCompleted = ch.isCompleted === true;
            console.log(`  Chapter ${ch.storyChapter} (${ch.title}): completed=${isCompleted}`);
            return !isCompleted;
          });
          
          if (nextIncompleteChapter) {
            // Show only the next incomplete chapter
            const completedCount = sortedChapters.filter(ch => ch.isCompleted === true).length;
            console.log(`✅ GROUPING: Showing Chapter ${nextIncompleteChapter.storyChapter} for "${storyTitle}" (${completedCount}/${totalChapters} completed)`);
            
            groupedChallenges.push({
              ...nextIncompleteChapter,
              storyProgress: {
                currentChapter: nextIncompleteChapter.storyChapter ?? 1,
                totalChapters: totalChapters,
              },
              _completedChapters: completedCount,
              _totalChapters: totalChapters,
            } as any);
          } else {
            // All chapters completed - show the last chapter as completed
            const lastChapter = sortedChapters[sortedChapters.length - 1];
            if (lastChapter) {
              console.log(`✅ GROUPING: All chapters completed for "${storyTitle}", showing last chapter as completed`);
              groupedChallenges.push({
                ...lastChapter,
                storyProgress: {
                  currentChapter: lastChapter.storyChapter ?? totalChapters,
                  totalChapters: totalChapters,
                },
                _completedChapters: totalChapters,
                _totalChapters: totalChapters,
              } as any);
            }
          }
        });
        
        // Add standalone challenges (non-story challenges)
        const sortedStandalone = standaloneChallenges.sort((a, b) => {
          if (a.isCompleted && !b.isCompleted) return 1;
          if (!a.isCompleted && b.isCompleted) return -1;
          return 0;
        });
        
        const finalChallenges = [...groupedChallenges, ...sortedStandalone];
        console.log('✅ GROUPING: Final result -', finalChallenges.length, 'challenges to display');
        finalChallenges.forEach((c, idx) => {
          console.log(`  ${idx + 1}. ${c.title} (Chapter ${c.storyChapter || 'N/A'}, Story: ${c.storyTitle || 'None'}, Completed: ${c.isCompleted})`);
        });
        
        // IMPORTANT: Set the grouped challenges
        setChallenges(finalChallenges);
      } else {
        console.error('🔍 GROUPING: API response was not successful');
        setChallenges([]);
      }
    } catch (error) {
      console.error('🔍 GROUPING: Failed to load challenges:', error);
      setChallenges([]);
    } finally {
      setLoading(false);
    }
  };

  if (authLoading || loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="text-6xl mb-4 animate-bounce">🎯</div>
          <div className="text-xl text-gray-600">Loading challenges...</div>
        </div>
      </div>
    );
  }

  if (!user) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <div className="container mx-auto px-4 py-8">
        <div className="mb-6">
          <h1 className="text-3xl font-bold mb-2 flex items-center gap-3">
            <span className="text-4xl">🎮</span>
            Challenges
          </h1>
          <p className="text-gray-600 flex items-center gap-2">
            <span>📚</span> Learn PL/SQL step by step, from basics to advanced!
          </p>
          <div className="mt-4 bg-gradient-to-r from-purple-100 to-blue-100 p-4 rounded-lg border-2 border-purple-300">
            <p className="text-sm text-gray-700 flex items-center gap-2">
              <span className="text-xl">💡</span>
              <span>
                <strong>New!</strong> Play "The Database Detective" storyline - solve mysteries while learning PL/SQL! 
                Look for challenges with the 🕵️ detective icon.
              </span>
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {challenges.map((challenge) => (
            challenge.isCompleted ? (
              // Completed challenge - not clickable
              <div
                key={challenge.id}
                className="bg-white p-6 rounded-lg shadow border-2 border-green-400 bg-gradient-to-br from-green-50 to-white cursor-not-allowed opacity-90 select-none"
                style={{ 
                  pointerEvents: 'none',
                  userSelect: 'none',
                  WebkitUserSelect: 'none',
                  MozUserSelect: 'none',
                  msUserSelect: 'none',
                  position: 'relative'
                }}
                tabIndex={-1}
                role="presentation"
                aria-disabled="true"
                data-completed="true"
              >
              <div className="flex items-start justify-between mb-3">
                <h3 className="text-xl font-semibold flex items-center gap-2">
                  {challenge.storyTitle && <span className="text-2xl">🕵️</span>}
                  {challenge.isCompleted && <span className="text-2xl">✅</span>}
                  {challenge.title}
                  {challenge.difficulty === 'easy' && <span className="text-green-500">✨</span>}
                </h3>
                {challenge.isCompleted && (
                  <span className="text-green-700 text-sm font-bold flex items-center gap-1 bg-green-200 px-3 py-1.5 rounded-full border-2 border-green-400 shadow-sm">
                    <span className="text-lg">✅</span> Completed
                  </span>
                )}
              </div>
              {challenge.storyTitle && (
                <div className="mb-2 text-xs text-purple-600 font-semibold flex items-center gap-1 flex-wrap">
                  <span>📖</span> {challenge.storyTitle} - Chapter {challenge.storyChapter}
                  {(challenge as any)._totalChapters && (
                    <span className="text-purple-500 ml-1">
                      ({((challenge as any)._completedChapters || 0)}/{(challenge as any)._totalChapters} completed)
                    </span>
                  )}
                </div>
              )}
              <p className="text-gray-600 mb-4 line-clamp-2">{challenge.description}</p>
              <div className="flex items-center justify-between">
                <span
                  className={`px-3 py-1 rounded text-sm font-medium flex items-center gap-1 ${getDifficultyColor(
                    challenge.difficulty
                  )}`}
                >
                  {challenge.difficulty === 'easy' && '🟢'}
                  {challenge.difficulty === 'medium' && '🟡'}
                  {challenge.difficulty === 'hard' && '🔴'}
                  {challenge.difficulty}
                </span>
                <div className="flex items-center gap-3">
                  {challenge.isCompleted && (
                    <span className="text-green-600 font-bold flex items-center gap-1 text-sm">
                      <span>🏆</span> +{challenge.points}
                    </span>
                  )}
                  <span className={`font-semibold flex items-center gap-1 ${challenge.isCompleted ? 'text-green-600' : 'text-blue-600'}`}>
                    <span>🎯</span> {challenge.points} pts
                  </span>
                </div>
              </div>
                <div className="mt-4 pt-4 border-t border-green-300">
                  <p className="text-xs text-green-700 text-center italic">
                    ✓ Challenge completed - View only
                  </p>
                </div>
              </div>
            ) : (
              // Incomplete challenge - clickable
              <Link
                key={challenge.id}
                href={`/challenges/${challenge.id}`}
                className={`bg-white p-6 rounded-lg shadow hover:shadow-xl transition-all transform hover:scale-[1.02] border-2 cursor-pointer ${
                  challenge.storyTitle
                    ? 'border-purple-300 hover:border-purple-400 bg-gradient-to-br from-purple-50 to-white'
                    : 'border-transparent hover:border-blue-300'
                }`}
              >
                <div className="flex items-start justify-between mb-3">
                  <h3 className="text-xl font-semibold flex items-center gap-2">
                    {challenge.storyTitle && <span className="text-2xl">🕵️</span>}
                    {challenge.title}
                    {challenge.difficulty === 'easy' && <span className="text-green-500">✨</span>}
                  </h3>
                </div>
                {challenge.storyTitle && (
                  <div className="mb-2 text-xs text-purple-600 font-semibold flex items-center gap-1">
                    <span>📖</span> {challenge.storyTitle} - Chapter {challenge.storyChapter}
                    {(challenge as any)._totalChapters && (
                      <span className="text-purple-500 ml-1">
                        ({((challenge as any)._completedChapters || 0)}/{(challenge as any)._totalChapters} completed)
                      </span>
                    )}
                  </div>
                )}
                <p className="text-gray-600 mb-4 line-clamp-2">{challenge.description}</p>
                <div className="flex items-center justify-between">
                  <span
                    className={`px-3 py-1 rounded text-sm font-medium flex items-center gap-1 ${getDifficultyColor(
                      challenge.difficulty
                    )}`}
                  >
                    {challenge.difficulty === 'easy' && '🟢'}
                    {challenge.difficulty === 'medium' && '🟡'}
                    {challenge.difficulty === 'hard' && '🔴'}
                    {challenge.difficulty}
                  </span>
                  <div className="flex items-center gap-3">
                    <span className="font-semibold flex items-center gap-1 text-blue-600">
                      <span>🎯</span> {challenge.points} pts
                    </span>
                  </div>
                </div>
              </Link>
            )
          ))}
        </div>

        {challenges.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500">No challenges available yet.</p>
          </div>
        )}
      </div>
    </div>
  );
}

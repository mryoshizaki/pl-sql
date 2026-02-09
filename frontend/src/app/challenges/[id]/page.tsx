'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import Header from '@/components/layout/Header';
import StoryDisplay from '@/components/game/StoryDisplay';
import QueryResultDisplay from '@/components/game/QueryResultDisplay';
import CelebrationModal from '@/components/game/CelebrationModal';
import { challengesApi } from '@/lib/api/challenges';
import { Challenge } from '@/types';
import dynamic from 'next/dynamic';

// Dynamically import Monaco Editor to avoid SSR issues
const MonacoEditor = dynamic(() => import('@monaco-editor/react'), { ssr: false });

export default function ChallengeDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { user, loading: authLoading } = useAuth();
  const [challenge, setChallenge] = useState<Challenge | null>(null);
  const [code, setCode] = useState('');
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [showCelebration, setShowCelebration] = useState(false);
  const [autoNavigateCountdown, setAutoNavigateCountdown] = useState<number | null>(null);
  const [autoNavigateTimer, setAutoNavigateTimer] = useState<NodeJS.Timeout | null>(null);
  const [countdownInterval, setCountdownInterval] = useState<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (!authLoading && !user) {
      router.push('/login');
    }
  }, [user, authLoading, router]);

  useEffect(() => {
    if (user && params.id) {
      loadChallenge();
    }
  }, [user, params.id]);

  // Cleanup timers on unmount
  useEffect(() => {
    return () => {
      if (autoNavigateTimer) {
        clearTimeout(autoNavigateTimer);
      }
      if (countdownInterval) {
        clearInterval(countdownInterval);
      }
    };
  }, [autoNavigateTimer, countdownInterval]);

  const loadChallenge = async () => {
    try {
      const response = await challengesApi.getById(params.id as string);
      if (response.success && response.data) {
        const challengeData = response.data;
        setChallenge(challengeData);
        // If already completed, keep current code (read-only), otherwise use starter code
        if (!challengeData.isCompleted) {
          setCode(challengeData.starterCode || '');
        }
        return challengeData;
      }
    } catch (error) {
      console.error('Failed to load challenge:', error);
    } finally {
      setLoading(false);
    }
    return null;
  };

  const handleSubmit = async () => {
    if (!challenge) return;
    
    // Prevent submission if already completed
    if (challenge.isCompleted) {
      setResult({
        passed: false,
        message: 'This challenge has already been completed. You cannot submit it again.',
      });
      return;
    }

    setSubmitting(true);
    setResult(null);

    try {
      const response = await challengesApi.submit(challenge.id, {
        code,
        language: 'plsql',
      });

      if (response.success && response.data) {
        // Always set the result, whether passed or failed
        setResult(response.data);
        
        // Only reload challenge and show celebration if it passed
        if (response.data.passed) {
          // Reload challenge to get updated completion status and next challenge info
          const updatedChallenge = await loadChallenge();
          // Update challenge state with the reloaded data to ensure nextChallenge is available
          if (updatedChallenge) {
            setChallenge(updatedChallenge);
            
            // Show celebration for first completion
            if (response.data.isFirstCompletion) {
              // Wait a bit to ensure challenge data is fully loaded with nextChallenge
              setTimeout(() => {
                setShowCelebration(true);
              }, 300);
            }
            
            // Automatically navigate to next challenge after showing success message
            if (updatedChallenge.nextChallenge) {
              // Start countdown
              setAutoNavigateCountdown(3);
              
              // Update countdown every second
              const interval = setInterval(() => {
                setAutoNavigateCountdown((prev) => {
                  if (prev === null || prev <= 1) {
                    return null;
                  }
                  return prev - 1;
                });
              }, 1000);
              
              setCountdownInterval(interval);
              
              // Navigate after 3 seconds
              const navigateTimer = setTimeout(() => {
                if (interval) clearInterval(interval);
                setAutoNavigateCountdown(null);
                setCountdownInterval(null);
                router.push(`/challenges/${updatedChallenge.nextChallenge!.id}`);
              }, 3000);
              
              setAutoNavigateTimer(navigateTimer);
            }
          }
        }
      } else {
        // Handle case where success is false
        setResult({
          passed: false,
          message: response.message || 'Submission failed',
        });
      }
    } catch (error: any) {
      // Handle axios errors - extract message from response if available
      console.error('Submission error:', error);
      const errorResponse = error.response?.data;
      
      // Check if backend returned error data in the response
      if (errorResponse?.data) {
        // Backend returned error with data object (validation result)
        setResult(errorResponse.data);
      } else {
        // Backend returned error message
        const errorMessage = errorResponse?.message || error.message || 'Submission failed';
        setResult({
          passed: false,
          message: errorMessage,
          testResults: [],
        });
      }
    } finally {
      setSubmitting(false);
    }
  };

  if (authLoading || loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-xl">Loading...</div>
      </div>
    );
  }

  if (!user || !challenge) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <div className="container mx-auto px-4 py-8">
        <div className="mb-6">
          <button
            onClick={() => router.back()}
            className="text-blue-600 hover:underline mb-4 flex items-center gap-2 hover:gap-3 transition-all"
          >
            <span className="text-xl">←</span> Back to Challenges
          </button>
          <h1 className="text-3xl font-bold mb-2 flex items-center gap-2">
            {challenge.title}
            {challenge.difficulty === 'easy' && <span className="text-green-500 text-2xl animate-pulse">✨</span>}
            {challenge.difficulty === 'medium' && <span className="text-yellow-500 text-2xl">⭐</span>}
            {challenge.difficulty === 'hard' && <span className="text-red-500 text-2xl">🔥</span>}
          </h1>
          <div className="flex gap-4 text-sm text-gray-600 flex-wrap">
            <span className="flex items-center gap-1">
              <span>📊</span> Difficulty: <span className="font-semibold capitalize">{challenge.difficulty}</span>
            </span>
            <span className="flex items-center gap-1">
              <span>🎯</span> Points: <span className="font-semibold text-blue-600">{challenge.points}</span>
            </span>
            <span className="flex items-center gap-1">
              <span>📁</span> Category: <span className="font-semibold">{challenge.category}</span>
            </span>
          </div>
        </div>

        {/* Story Display */}
        <StoryDisplay
          storyTitle={challenge.storyTitle}
          storyChapter={challenge.storyChapter}
          storyContext={challenge.storyContext}
          storyNarrative={challenge.storyNarrative}
          storyProgress={challenge.storyProgress}
          npcName={challenge.npcName}
          npcAvatar={challenge.npcAvatar}
          npcRole={challenge.npcRole}
          npcDialogue={challenge.npcDialogue}
          locationName={challenge.locationName}
          locationIcon={challenge.locationIcon}
          questObjective={challenge.questObjective}
        />

        <div className="grid lg:grid-cols-2 gap-6">
          <div className="space-y-6">
            <div className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition-shadow">
              <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                <span className="text-2xl">📝</span> Description
              </h2>
              <p className="text-gray-700 mb-4">{challenge.description}</p>
              <h3 className="text-lg font-semibold mb-2 flex items-center gap-2">
                <span className="text-xl">📋</span> Instructions
              </h3>
              <div className="text-gray-700 whitespace-pre-wrap bg-gray-50 p-4 rounded border-l-4 border-blue-500">
                {challenge.instructions}
              </div>
            </div>

            {challenge.testCases && challenge.testCases.length > 0 && (
              <div className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition-shadow">
                <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                  <span className="text-2xl">🧪</span> Test Cases
                </h2>
                <ul className="space-y-3">
                  {challenge.testCases.map((testCase, index) => (
                    <li key={index} className="text-sm bg-blue-50 p-3 rounded border-l-4 border-blue-400">
                      <span className="font-medium text-blue-700 flex items-center gap-2">
                        <span>✓</span> Test {index + 1}:
                      </span>{' '}
                      <span className="text-gray-700">{testCase.description}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          <div className="space-y-6">
            <div className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition-shadow">
              <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                <span className="text-2xl">💻</span> Code Editor
              </h2>
              <div className="border-2 border-gray-300 rounded-lg overflow-hidden shadow-inner" style={{ height: '400px' }}>
                <MonacoEditor
                  height="400px"
                  language="sql"
                  value={code}
                  onChange={(value) => setCode(value || '')}
                  theme="vs-light"
                  options={{
                    minimap: { enabled: false },
                    fontSize: 14,
                    wordWrap: 'on',
                    readOnly: challenge.isCompleted,
                  }}
                />
              </div>
              {challenge.isCompleted ? (
                <div className="mt-4 w-full bg-green-100 border-2 border-green-400 text-green-800 py-3 rounded-lg font-semibold flex items-center justify-center gap-2">
                  <span>✅</span> Challenge Already Completed
                </div>
              ) : (
                <button
                  onClick={handleSubmit}
                  disabled={submitting || !code.trim()}
                  className="mt-4 w-full bg-gradient-to-r from-blue-600 to-blue-700 text-white py-3 rounded-lg hover:from-blue-700 hover:to-blue-800 disabled:opacity-50 disabled:cursor-not-allowed font-semibold flex items-center justify-center gap-2 transition-all transform hover:scale-[1.02] active:scale-[0.98] shadow-lg"
                >
                  {submitting ? (
                    <>
                      <span className="animate-spin">⏳</span> Submitting...
                    </>
                  ) : (
                    <>
                      <span>🚀</span> Submit Solution
                    </>
                  )}
                </button>
              )}
            </div>

            {result && (
              <div
                className={`p-6 rounded-lg shadow-lg transform transition-all duration-300 ${
                  result.passed
                    ? 'bg-gradient-to-br from-green-50 to-green-100 border-2 border-green-400 animate-pulse'
                    : 'bg-gradient-to-br from-red-50 to-red-100 border-2 border-red-400'
                }`}
              >
                <h3
                  className={`text-lg font-semibold mb-2 flex items-center gap-2 ${
                    result.passed ? 'text-green-800' : 'text-red-800'
                  }`}
                >
                  <span className="text-2xl">
                    {result.passed ? '🎉' : '❌'}
                  </span>
                  {result.passed ? 'All Tests Passed!' : 'Tests Failed'}
                </h3>
                <p className={result.passed ? 'text-green-700 font-medium' : 'text-red-700'}>
                  {result.message}
                </p>
                {result.testResults && (
                  <div className="mt-4 space-y-2">
                    {result.testResults.map((test: any, index: number) => (
                      <div
                        key={index}
                        className={`p-3 rounded text-sm flex items-center gap-2 ${
                          test.passed ? 'bg-green-200 border border-green-300' : 'bg-red-200 border border-red-300'
                        }`}
                      >
                        <span className="text-lg">{test.passed ? '✅' : '❌'}</span>
                        <div className="flex-1">
                          <span className="font-medium">Test {index + 1}:</span>{' '}
                          {test.passed ? 'Passed' : 'Failed'}
                          {test.error && (
                            <div className="text-red-600 mt-1 text-xs bg-red-50 p-2 rounded">
                              {test.error}
                            </div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
                {result.passed && (
                  <>
                    {result.alreadyCompleted && (
                      <div className="mt-4 bg-yellow-100 p-4 rounded-lg border-2 border-yellow-400">
                        <p className="text-yellow-800 font-semibold text-center flex items-center justify-center gap-2">
                          <span>ℹ️</span>
                          <span>Challenge already completed! No additional points awarded.</span>
                        </p>
                      </div>
                    )}
                    {result.isFirstCompletion && challenge.successMessage && (
                      <div className="mt-4 bg-gradient-to-r from-green-100 to-green-200 p-4 rounded-lg border-2 border-green-400">
                        <p className="text-green-800 font-semibold text-center">
                          {challenge.successMessage}
                        </p>
                      </div>
                    )}
                    {result.isFirstCompletion && (
                      <div className="mt-4 bg-green-200 p-4 rounded-lg border-2 border-green-400">
                        <div className="flex items-center gap-2 text-green-800 font-bold text-lg">
                          <span className="text-2xl">🏆</span>
                          <span>Score: +{result.score} points</span>
                          <span className="text-xl animate-bounce">🎊</span>
                        </div>
                      </div>
                    )}
                    {result.isFirstCompletion && challenge.nextChallenge && (
                      <div className="mt-4 bg-gradient-to-r from-blue-100 to-purple-100 p-4 rounded-lg border-2 border-blue-400">
                        <p className="text-blue-800 font-semibold mb-3 text-center flex items-center justify-center gap-2">
                          <span>🎮</span>
                          <span>Next Challenge Ready!</span>
                        </p>
                        <p className="text-sm text-blue-700 mb-4 text-center">
                          Chapter {challenge.nextChallenge.chapter}: {challenge.nextChallenge.title}
                        </p>
                        {autoNavigateCountdown !== null ? (
                          <div className="space-y-2">
                            <p className="text-sm text-blue-600 text-center">
                              Navigating automatically in {autoNavigateCountdown} second{autoNavigateCountdown !== 1 ? 's' : ''}...
                            </p>
                            <button
                              onClick={() => {
                                if (autoNavigateTimer) {
                                  clearTimeout(autoNavigateTimer);
                                  setAutoNavigateTimer(null);
                                }
                                if (countdownInterval) {
                                  clearInterval(countdownInterval);
                                  setCountdownInterval(null);
                                }
                                setAutoNavigateCountdown(null);
                                router.push(`/challenges/${challenge.nextChallenge!.id}`);
                              }}
                              className="w-full bg-gradient-to-r from-blue-600 to-blue-700 text-white py-3 rounded-lg hover:from-blue-700 hover:to-blue-800 font-semibold flex items-center justify-center gap-2 transition-all transform hover:scale-[1.02] active:scale-[0.98] shadow-lg"
                            >
                              <span>➡️</span> Go to Next Challenge Now
                            </button>
                            <button
                              onClick={() => {
                                if (autoNavigateTimer) {
                                  clearTimeout(autoNavigateTimer);
                                  setAutoNavigateTimer(null);
                                }
                                if (countdownInterval) {
                                  clearInterval(countdownInterval);
                                  setCountdownInterval(null);
                                }
                                setAutoNavigateCountdown(null);
                              }}
                              className="w-full bg-gray-200 text-gray-700 py-2 rounded-lg hover:bg-gray-300 font-medium transition-all"
                            >
                              Cancel Auto-Navigation
                            </button>
                          </div>
                        ) : (
                          <button
                            onClick={() => {
                              router.push(`/challenges/${challenge.nextChallenge!.id}`);
                            }}
                            className="w-full bg-gradient-to-r from-blue-600 to-blue-700 text-white py-3 rounded-lg hover:from-blue-700 hover:to-blue-800 font-semibold flex items-center justify-center gap-2 transition-all transform hover:scale-[1.02] active:scale-[0.98] shadow-lg"
                          >
                            <span>➡️</span> Go to Next Challenge
                          </button>
                        )}
                      </div>
                    )}
                    {challenge.queryResultData && challenge.queryResultData.length > 0 && (
                      <div className="mt-4">
                        <QueryResultDisplay data={challenge.queryResultData} success={true} />
                      </div>
                    )}
                  </>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Celebration Modal */}
      <CelebrationModal
        show={showCelebration}
        message={challenge.successMessage || 'Great job! Challenge completed!'}
        points={result?.score || challenge.points}
        onClose={() => {
          setShowCelebration(false);
          // If there's a next challenge, don't auto-close - let user click the button
          if (!challenge.nextChallenge) {
            // Only auto-close if no next challenge
          }
        }}
        nextChallenge={challenge.nextChallenge || null}
        onNextChallenge={() => {
          if (challenge.nextChallenge) {
            setShowCelebration(false);
            router.push(`/challenges/${challenge.nextChallenge.id}`);
          }
        }}
      />
    </div>
  );
}

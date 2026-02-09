'use client';

import { useEffect, useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';
import Header from '@/components/layout/Header';
import WorldMap from '@/components/game/WorldMap';
import { gameApi } from '@/lib/api/game';
import { GameProgress } from '@/types';
import Link from 'next/link';

export default function DashboardPage() {
  const { user, loading: authLoading } = useAuth();
  const router = useRouter();
  const [progress, setProgress] = useState<GameProgress | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!authLoading && !user) {
      router.push('/login');
    }
  }, [user, authLoading, router]);

  useEffect(() => {
    if (user) {
      loadProgress();
    }
  }, [user]);

  const loadProgress = async () => {
    try {
      const response = await gameApi.getProgress();
      if (response.success && response.data) {
        setProgress(response.data);
      }
    } catch (error) {
      console.error('Failed to load progress:', error);
    } finally {
      setLoading(false);
    }
  };

  if (authLoading || loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="text-6xl mb-4 animate-spin">⚙️</div>
          <div className="text-xl text-gray-600">Loading your progress...</div>
        </div>
      </div>
    );
  }

  if (!user) {
    return null;
  }

  const progressPercentage = progress
    ? Math.round((progress.challengesCompleted / progress.totalChallenges) * 100)
    : 0;

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-6 flex items-center gap-3">
          <span className="text-4xl">📊</span>
          Dashboard
        </h1>

        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-6 rounded-lg shadow-lg border-2 border-blue-300 transform hover:scale-105 transition-transform">
            <h3 className="text-lg font-semibold mb-2 flex items-center gap-2">
              <span className="text-2xl">⭐</span> Level
            </h3>
            <p className="text-4xl font-bold text-blue-600">{progress?.currentLevel || 1}</p>
            <p className="text-sm text-gray-600 mt-2">Keep learning to level up! 🚀</p>
          </div>
          <div className="bg-gradient-to-br from-green-50 to-green-100 p-6 rounded-lg shadow-lg border-2 border-green-300 transform hover:scale-105 transition-transform">
            <h3 className="text-lg font-semibold mb-2 flex items-center gap-2">
              <span className="text-2xl">🏆</span> Total Score
            </h3>
            <p className="text-4xl font-bold text-green-600">
              {progress?.totalScore.toLocaleString() || 0}
            </p>
            <p className="text-sm text-gray-600 mt-2">Earn more by completing challenges! 💪</p>
          </div>
          <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-6 rounded-lg shadow-lg border-2 border-purple-300 transform hover:scale-105 transition-transform">
            <h3 className="text-lg font-semibold mb-2 flex items-center gap-2">
              <span className="text-2xl">✅</span> Challenges Completed
            </h3>
            <p className="text-4xl font-bold text-purple-600">
              {progress?.challengesCompleted || 0} / {progress?.totalChallenges || 0}
            </p>
            <p className="text-sm text-gray-600 mt-2">You&apos;re making great progress! 🎉</p>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-lg mb-8 border-2 border-gray-200">
          <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
            <span className="text-2xl">📈</span> Overall Progress
          </h2>
          <div className="w-full bg-gray-200 rounded-full h-6 shadow-inner">
            <div
              className="bg-gradient-to-r from-blue-500 to-blue-600 h-6 rounded-full transition-all duration-500 flex items-center justify-end pr-2"
              style={{ width: `${progressPercentage}%` }}
            >
              {progressPercentage > 10 && (
                <span className="text-white text-xs font-bold">⭐</span>
              )}
            </div>
          </div>
          <div className="flex justify-between items-center mt-2">
            <p className="text-sm text-gray-600">{progressPercentage}% Complete</p>
            <p className="text-sm font-semibold text-blue-600">
              {progress?.challengesCompleted || 0} of {progress?.totalChallenges || 0} challenges
            </p>
          </div>
        </div>

        {/* World Map Section */}
        <div className="bg-white p-6 rounded-lg shadow-lg mb-8 border-2 border-gray-200">
          <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
            <span className="text-2xl">🗺️</span> Database City - Your Adventure Map
          </h2>
          <WorldMap
            locations={[
              {
                id: 'training',
                name: 'Training Room',
                icon: '🏛️',
                description: 'Learn the basics',
                unlocked: true,
                completed: (progress?.challengesCompleted || 0) > 0,
              },
              {
                id: 'hr-office',
                name: 'HR Office',
                icon: '🏢',
                description: 'Solve employee mysteries',
                unlocked: (progress?.challengesCompleted || 0) >= 1,
                completed: (progress?.challengesCompleted || 0) >= 2,
              },
              {
                id: 'finance',
                name: 'Finance Dept',
                icon: '💰',
                description: 'Financial queries',
                unlocked: (progress?.challengesCompleted || 0) >= 3,
                completed: false,
              },
              {
                id: 'warehouse',
                name: 'Warehouse',
                icon: '📦',
                description: 'Inventory management',
                unlocked: (progress?.challengesCompleted || 0) >= 5,
                completed: false,
              },
            ]}
            currentLocation="training"
            onLocationClick={(id) => {
              if (id === 'training' || id === 'hr-office') {
                router.push('/challenges');
              }
            }}
          />
          <p className="text-sm text-gray-500 mt-4 text-center">
            💡 Click on unlocked locations to explore challenges!
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-white p-6 rounded-lg shadow-lg border-2 border-gray-200">
            <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
              <span className="text-2xl">⚡</span> Quick Actions
            </h2>
            <div className="space-y-3">
              <Link
                href="/challenges"
                className="block px-4 py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg hover:from-blue-700 hover:to-blue-800 text-center font-semibold transform hover:scale-105 transition-all flex items-center justify-center gap-2 shadow-lg"
              >
                <span>🎮</span> View Challenges
              </Link>
              <Link
                href="/quizzes"
                className="block px-4 py-3 bg-gradient-to-r from-green-600 to-green-700 text-white rounded-lg hover:from-green-700 hover:to-green-800 text-center font-semibold transform hover:scale-105 transition-all flex items-center justify-center gap-2 shadow-lg"
              >
                <span>📝</span> Take a Quiz
              </Link>
              <Link
                href="/leaderboard"
                className="block px-4 py-3 bg-gradient-to-r from-purple-600 to-purple-700 text-white rounded-lg hover:from-purple-700 hover:to-purple-800 text-center font-semibold transform hover:scale-105 transition-all flex items-center justify-center gap-2 shadow-lg"
              >
                <span>🏆</span> View Leaderboard
              </Link>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-lg border-2 border-gray-200">
            <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
              <span className="text-2xl">📜</span> Recent Activity
            </h2>
            {progress?.recentActivity && progress.recentActivity.length > 0 ? (
              <ul className="space-y-3">
                {progress.recentActivity.map((activity) => (
                  <li key={activity.challengeId} className="text-sm bg-gray-50 p-3 rounded border-l-4 border-green-400">
                    <div className="flex items-center justify-between">
                      <span className="font-medium flex items-center gap-2">
                        <span>✅</span> {activity.challengeTitle}
                      </span>
                      <span className="text-green-600 font-bold flex items-center gap-1">
                        <span>+</span>{activity.score} <span>🎯</span>
                      </span>
                    </div>
                    <p className="text-xs text-gray-500 mt-1">
                      {new Date(activity.completedAt).toLocaleDateString()}
                    </p>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="text-center py-8">
                <div className="text-4xl mb-2">📭</div>
                <p className="text-gray-500 text-sm">No recent activity</p>
                <p className="text-gray-400 text-xs mt-1">Complete your first challenge to see it here!</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

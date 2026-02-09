'use client';

import { useEffect, useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';
import Header from '@/components/layout/Header';
import { quizzesApi } from '@/lib/api/quizzes';
import { Quiz } from '@/types';
import Link from 'next/link';
import { getDifficultyColor } from '@/lib/utils';

export default function QuizzesPage() {
  const { user, loading: authLoading } = useAuth();
  const router = useRouter();
  const [quizzes, setQuizzes] = useState<Quiz[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!authLoading && !user) {
      router.push('/login');
    }
  }, [user, authLoading, router]);

  useEffect(() => {
    if (user) {
      loadQuizzes();
    }
  }, [user]);

  const loadQuizzes = async () => {
    try {
      const response = await quizzesApi.getAll();
      if (response.success && response.data) {
        setQuizzes(response.data.quizzes);
      }
    } catch (error) {
      console.error('Failed to load quizzes:', error);
    } finally {
      setLoading(false);
    }
  };

  if (authLoading || loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-xl">Loading...</div>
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
        <h1 className="text-3xl font-bold mb-6">Quizzes</h1>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {quizzes.map((quiz) => (
            <Link
              key={quiz.id}
              href={`/quizzes/${quiz.id}`}
              className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition-shadow"
            >
              <h3 className="text-xl font-semibold mb-3">{quiz.title}</h3>
              {quiz.description && (
                <p className="text-gray-600 mb-4 line-clamp-2">{quiz.description}</p>
              )}
              <div className="flex items-center justify-between">
                <span
                  className={`px-2 py-1 rounded text-sm font-medium ${getDifficultyColor(
                    quiz.difficulty
                  )}`}
                >
                  {quiz.difficulty}
                </span>
                <div className="text-sm text-gray-600">
                  {quiz.questionCount} questions • {quiz.points} pts
                </div>
              </div>
              {quiz.timeLimit && (
                <div className="mt-2 text-sm text-gray-500">
                  Time limit: {Math.floor(quiz.timeLimit / 60)} minutes
                </div>
              )}
            </Link>
          ))}
        </div>

        {quizzes.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500">No quizzes available yet.</p>
          </div>
        )}
      </div>
    </div>
  );
}

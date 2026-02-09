'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import Header from '@/components/layout/Header';
import { quizzesApi } from '@/lib/api/quizzes';
import { QuizQuestion } from '@/types';

export default function QuizDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { user, loading: authLoading } = useAuth();
  const [quiz, setQuiz] = useState<{ id: string; title: string; questions: QuizQuestion[] } | null>(null);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<any>(null);

  useEffect(() => {
    if (!authLoading && !user) {
      router.push('/login');
    }
  }, [user, authLoading, router]);

  useEffect(() => {
    if (user && params.id) {
      loadQuiz();
    }
  }, [user, params.id]);

  const loadQuiz = async () => {
    try {
      const response = await quizzesApi.getById(params.id as string);
      if (response.success && response.data) {
        setQuiz(response.data);
      }
    } catch (error) {
      console.error('Failed to load quiz:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async () => {
    if (!quiz) return;

    setSubmitting(true);
    setResult(null);

    try {
      const answerArray = Object.entries(answers).map(([questionId, answer]) => ({
        questionId,
        answer,
      }));

      const response = await quizzesApi.submit(quiz.id, answerArray);

      if (response.success && response.data) {
        setResult(response.data);
      }
    } catch (error: any) {
      setResult({
        score: 0,
        message: error.message || 'Submission failed',
      });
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

  if (!user || !quiz) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <div className="container mx-auto px-4 py-8">
        <div className="mb-6">
          <button
            onClick={() => router.back()}
            className="text-blue-600 hover:underline mb-4"
          >
            ← Back to Quizzes
          </button>
          <h1 className="text-3xl font-bold mb-2">{quiz.title}</h1>
        </div>

        {!result ? (
          <div className="bg-white p-6 rounded-lg shadow">
            <div className="space-y-6">
              {quiz.questions.map((question, index) => (
                <div key={question.id} className="border-b pb-6 last:border-b-0">
                  <h3 className="text-lg font-semibold mb-4">
                    Question {index + 1}: {question.question}
                  </h3>
                  {question.type === 'multiple-choice' && question.options && (
                    <div className="space-y-2">
                      {question.options.map((option, optIndex) => (
                        <label
                          key={optIndex}
                          className="flex items-center p-3 border rounded hover:bg-gray-50 cursor-pointer"
                        >
                          <input
                            type="radio"
                            name={question.id}
                            value={option}
                            checked={answers[question.id] === option}
                            onChange={(e) =>
                              setAnswers({ ...answers, [question.id]: e.target.value })
                            }
                            className="mr-3"
                          />
                          <span>{option}</span>
                        </label>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
            <button
              onClick={handleSubmit}
              disabled={submitting || Object.keys(answers).length !== quiz.questions.length}
              className="mt-6 w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {submitting ? 'Submitting...' : 'Submit Quiz'}
            </button>
          </div>
        ) : (
          <div className="bg-white p-6 rounded-lg shadow">
            <h2 className="text-2xl font-bold mb-4">Quiz Results</h2>
            <div className="mb-6">
              <p className="text-lg">
                Score: <span className="font-bold">{result.correctAnswers}</span> /{' '}
                {result.totalQuestions}
              </p>
              <p className="text-lg">
                Points: <span className="font-bold text-green-600">+{result.score}</span>
              </p>
            </div>
            <div className="space-y-4">
              {result.results?.map((r: any, index: number) => (
                <div
                  key={index}
                  className={`p-4 rounded ${
                    r.correct ? 'bg-green-50 border border-green-200' : 'bg-red-50 border border-red-200'
                  }`}
                >
                  <p className="font-semibold mb-2">
                    {r.correct ? '✓ Correct' : '✗ Incorrect'}
                  </p>
                  <p className="text-sm text-gray-700">Your answer: {r.userAnswer}</p>
                  {!r.correct && (
                    <p className="text-sm text-gray-700">Correct answer: {r.correctAnswer}</p>
                  )}
                  {r.explanation && (
                    <p className="text-sm text-gray-600 mt-2">{r.explanation}</p>
                  )}
                </div>
              ))}
            </div>
            <button
              onClick={() => router.push('/quizzes')}
              className="mt-6 w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
            >
              Back to Quizzes
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

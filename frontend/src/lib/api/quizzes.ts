import { apiClient } from './client';
import { ApiResponse, Quiz, QuizQuestion } from '@/types';

export interface QuizAnswer {
  questionId: string;
  answer: string;
}

export interface QuizSubmissionResponse {
  score: number;
  totalQuestions: number;
  correctAnswers: number;
  results: Array<{
    questionId: string;
    correct: boolean;
    userAnswer: string;
    correctAnswer: string;
    explanation?: string;
  }>;
}

export const quizzesApi = {
  getAll: async (): Promise<ApiResponse<{ quizzes: Quiz[] }>> => {
    const response = await apiClient.get('/quizzes');
    return response.data;
  },

  getById: async (id: string): Promise<ApiResponse<{
    id: string;
    title: string;
    questions: QuizQuestion[];
  }>> => {
    const response = await apiClient.get(`/quizzes/${id}`);
    return response.data;
  },

  submit: async (id: string, answers: QuizAnswer[]): Promise<ApiResponse<QuizSubmissionResponse>> => {
    const response = await apiClient.post(`/quizzes/${id}/submit`, { answers });
    return response.data;
  },
};

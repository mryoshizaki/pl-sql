import { apiClient } from './client';
import { ApiResponse, Challenge } from '@/types';

export interface ChallengeFilters {
  difficulty?: string;
  category?: string;
  page?: number;
  limit?: number;
}

export interface ChallengeSubmission {
  code: string;
  language: string;
}

export interface ChallengeSubmissionResponse {
  passed: boolean;
  testResults: Array<{
    testCaseId: string;
    passed: boolean;
    output: string;
    error: string | null;
  }>;
  score: number;
  message: string;
  isFirstCompletion?: boolean;
  alreadyCompleted?: boolean;
}

export const challengesApi = {
  getAll: async (filters?: ChallengeFilters): Promise<ApiResponse<{
    challenges: Challenge[];
    pagination: {
      page: number;
      limit: number;
      total: number;
      totalPages: number;
    };
  }>> => {
    // Request all challenges by setting a high limit
    const response = await apiClient.get('/challenges', { 
      params: { ...filters, limit: 100, page: 1 } 
    });
    return response.data;
  },

  getById: async (id: string): Promise<ApiResponse<Challenge>> => {
    const response = await apiClient.get(`/challenges/${id}`);
    return response.data;
  },

  submit: async (id: string, data: ChallengeSubmission): Promise<ApiResponse<ChallengeSubmissionResponse>> => {
    const response = await apiClient.post(`/challenges/${id}/submit`, data);
    return response.data;
  },
};

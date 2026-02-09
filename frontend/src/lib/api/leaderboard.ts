import { apiClient } from './client';
import { ApiResponse, LeaderboardEntry } from '@/types';

export interface LeaderboardFilters {
  limit?: number;
  timeframe?: string;
}

export interface LeaderboardResponse {
  leaderboard: LeaderboardEntry[];
  userRank: number | null;
}

export const leaderboardApi = {
  get: async (filters?: LeaderboardFilters): Promise<ApiResponse<LeaderboardResponse>> => {
    const response = await apiClient.get('/leaderboard', { params: filters });
    return response.data;
  },
};

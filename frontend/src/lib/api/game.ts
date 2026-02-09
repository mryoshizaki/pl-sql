import { apiClient } from './client';
import { ApiResponse, GameProgress } from '@/types';

export interface UpdateProgressData {
  challengeId: string;
  score: number;
  completed: boolean;
}

export const gameApi = {
  getProgress: async (): Promise<ApiResponse<GameProgress>> => {
    const response = await apiClient.get('/game/progress');
    return response.data;
  },

  updateProgress: async (data: UpdateProgressData): Promise<ApiResponse<{ success: boolean }>> => {
    const response = await apiClient.post('/game/progress', data);
    return response.data;
  },
};

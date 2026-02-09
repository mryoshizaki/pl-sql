import { Response } from 'express';
import { AuthRequest } from '../types';
import * as gameService from '../services/game.service';

export const getProgress = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const progress = await gameService.getUserProgress(req.user!.id);
    res.json({
      success: true,
      data: progress,
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error.message || 'Failed to fetch progress',
    });
  }
};

export const updateProgress = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { challengeId, score, completed } = req.body;
    const result = await gameService.updateUserProgress(req.user!.id, challengeId, score, completed);
    res.json({
      success: true,
      data: result,
    });
  } catch (error: any) {
    res.status(400).json({
      success: false,
      message: error.message || 'Failed to update progress',
    });
  }
};

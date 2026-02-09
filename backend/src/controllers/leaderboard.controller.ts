import { Response } from 'express';
import { AuthRequest } from '../types';
import * as leaderboardService from '../services/leaderboard.service';

export const getLeaderboard = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const options = {
      limit: parseInt(req.query.limit as string) || 100,
      timeframe: req.query.timeframe as string | undefined,
      userId: req.user?.id,
    };

    const result = await leaderboardService.getLeaderboard(options);
    res.json({
      success: true,
      data: result,
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error.message || 'Failed to fetch leaderboard',
    });
  }
};

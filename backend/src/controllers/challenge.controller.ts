import { Response } from 'express';
import { AuthRequest } from '../types';
import * as challengeService from '../services/challenge.service';

export const getAllChallenges = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    // Debug: Log authentication status
    console.log('getAllChallenges - req.user:', req.user ? { id: req.user.id, username: req.user.username } : 'not authenticated');
    
    const filters = {
      difficulty: req.query.difficulty as string | undefined,
      category: req.query.category as string | undefined,
      page: parseInt(req.query.page as string) || 1,
      limit: parseInt(req.query.limit as string) || 10,
      userId: req.user?.id,
    };

    const result = await challengeService.getAllChallenges(filters);
    res.json({
      success: true,
      data: result,
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error.message || 'Failed to fetch challenges',
    });
  }
};

export const getChallengeById = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const challenge = await challengeService.getChallengeById(req.params.id, req.user?.id);
    res.json({
      success: true,
      data: challenge,
    });
  } catch (error: any) {
    res.status(404).json({
      success: false,
      message: error.message || 'Challenge not found',
    });
  }
};

export const submitChallenge = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { code } = req.body;
    const userId = req.user!.id;
    const challengeId = req.params.id;

    console.log('Submitting challenge:', { challengeId, userId, codeLength: code?.length });
    
    const result = await challengeService.submitChallenge(userId, challengeId, code);
    
    console.log('Submission result:', { passed: result.passed, message: result.message });
    
    // Always return 200, even if validation failed
    // The passed field in the result indicates success/failure
    res.json({
      success: true,
      data: result,
    });
  } catch (error: any) {
    console.error('Submission error:', error);
    res.status(400).json({
      success: false,
      message: error.message || 'Submission failed',
      data: error.data || null,
    });
  }
};

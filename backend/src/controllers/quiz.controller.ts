import { Response } from 'express';
import { AuthRequest } from '../types';
import * as quizService from '../services/quiz.service';

export const getAllQuizzes = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const quizzes = await quizService.getAllQuizzes();
    res.json({
      success: true,
      data: { quizzes },
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error.message || 'Failed to fetch quizzes',
    });
  }
};

export const getQuizById = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const quiz = await quizService.getQuizById(req.params.id);
    res.json({
      success: true,
      data: quiz,
    });
  } catch (error: any) {
    res.status(404).json({
      success: false,
      message: error.message || 'Quiz not found',
    });
  }
};

export const submitQuiz = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { answers } = req.body;
    const result = await quizService.submitQuiz(req.user!.id, req.params.id, answers);
    res.json({
      success: true,
      data: result,
    });
  } catch (error: any) {
    res.status(400).json({
      success: false,
      message: error.message || 'Quiz submission failed',
    });
  }
};

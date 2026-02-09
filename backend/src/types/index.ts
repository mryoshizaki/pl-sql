import { Request } from 'express';
import { JwtPayload } from 'jsonwebtoken';

export interface AuthRequest extends Request {
  user?: {
    id: string;
    username: string;
    email: string;
  };
}

export interface JWTPayload extends JwtPayload {
  userId: string;
  username: string;
  email: string;
}

export interface ChallengeTestCase {
  description: string;
  expectedOutput: string;
  input: any;
}

export interface ChallengeSubmission {
  code: string;
  language: string;
}

export interface QuizAnswer {
  questionId: string;
  answer: string;
}

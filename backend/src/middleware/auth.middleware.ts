import { Response, NextFunction } from 'express';
import { verifyToken } from '../utils/jwt';
import { AuthRequest } from '../types';

export const authenticate = (req: AuthRequest, res: Response, next: NextFunction): void => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      res.status(401).json({
        success: false,
        message: 'No token provided or invalid format',
      });
      return;
    }

    const token = authHeader.substring(7); // Remove 'Bearer ' prefix
    const decoded = verifyToken(token);

    req.user = {
      id: decoded.userId,
      username: decoded.username,
      email: decoded.email,
    };

    next();
  } catch (error: any) {
    res.status(401).json({
      success: false,
      message: 'Invalid or expired token',
      error: error.message,
    });
  }
};

/**
 * Optional authentication middleware - doesn't fail if no token is provided,
 * but sets req.user if a valid token is present
 */
export const optionalAuthenticate = (req: AuthRequest, res: Response, next: NextFunction): void => {
  try {
    const authHeader = req.headers.authorization;

    if (authHeader && authHeader.startsWith('Bearer ')) {
      const token = authHeader.substring(7); // Remove 'Bearer ' prefix
      try {
        const decoded = verifyToken(token);
        req.user = {
          id: decoded.userId,
          username: decoded.username,
          email: decoded.email,
        };
        // Debug log for authentication
        console.log('optionalAuthenticate: User authenticated', { userId: req.user.id, username: req.user.username });
      } catch (error: any) {
        // Invalid token, but continue without authentication
        console.log('optionalAuthenticate: Invalid token', error.message);
        req.user = undefined;
      }
    } else {
      // No token provided
      console.log('optionalAuthenticate: No token provided');
    }
    // Continue with or without authentication
    next();
  } catch (error: any) {
    // Any other error, continue without authentication
    console.log('optionalAuthenticate: Error', error.message);
    next();
  }
};
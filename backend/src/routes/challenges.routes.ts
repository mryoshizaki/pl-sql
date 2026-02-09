import { Router } from 'express';
import * as challengeController from '../controllers/challenge.controller';
import { authenticate, optionalAuthenticate } from '../middleware/auth.middleware';

const router = Router();

// Use optional authentication for GET routes so completion status is shown when user is logged in
router.get('/', optionalAuthenticate, challengeController.getAllChallenges);
router.get('/:id', optionalAuthenticate, challengeController.getChallengeById);
router.post('/:id/submit', authenticate, challengeController.submitChallenge);

export default router;

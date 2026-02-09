import { Router } from 'express';
import * as gameController from '../controllers/game.controller';
import { authenticate } from '../middleware/auth.middleware';

const router = Router();

router.get('/progress', authenticate, gameController.getProgress);
router.post('/progress', authenticate, gameController.updateProgress);

export default router;

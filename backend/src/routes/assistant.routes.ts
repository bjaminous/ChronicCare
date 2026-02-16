import { Router } from 'express';
import { AssistantController } from '../controllers/assistant.controller';
import { authMiddleware } from '../middlewares/auth.middleware';

const router = Router();

// All assistant routes require authentication
router.use(authMiddleware);

router.post('/ask', AssistantController.askAssistant);

export default router;

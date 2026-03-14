/**
 * chatbot.ts
 * Routes for the medical chatbot.
 */
import { Router } from 'express';
import { ChatbotController } from '../controllers/chatbotController';
import { authMiddleware } from '../middlewares/auth.middleware';

const router = Router();

router.use(authMiddleware);

router.get('/greeting', ChatbotController.getGreeting);
router.get('/history', ChatbotController.getHistory);
router.post('/ask', ChatbotController.ask);

export default router;

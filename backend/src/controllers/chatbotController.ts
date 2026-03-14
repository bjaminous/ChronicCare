/**
 * chatbotController.ts
 * Controller for handling chatbot interactions.
 */
import { Request, Response } from 'express';
import { ChatbotService } from '../services/chatbotService';
import { AIService } from '../services/aiService';
import prisma from '../config/database';
import logger from '../utils/logger';

export class ChatbotController {
    /**
     * POST /api/chatbot/ask
     * Processes a user question and returns a response.
     */
    static async ask(req: Request, res: Response): Promise<void> {
        try {
            if (!req.user) {
                res.status(401).json({ error: 'Not authenticated' });
                return;
            }

            const { question } = req.body;
            if (!question || question.trim().length === 0) {
                res.status(400).json({ error: 'Question is required' });
                return;
            }

            const response = await ChatbotService.processQuestion(
                req.user.userId,
                req.user.role,
                question
            );

            res.status(200).json({ response });
        } catch (error: any) {
            logger.error('Chatbot ask error:', error);
            res.status(500).json({ error: 'Failed to process chatbot question' });
        }
    }

    /**
     * GET /api/chatbot/history
     * Fetches the user's chatbot interaction history.
     */
    static async getHistory(req: Request, res: Response): Promise<void> {
        try {
            if (!req.user) {
                res.status(401).json({ error: 'Not authenticated' });
                return;
            }

            const history = await prisma.chatbotMessage.findMany({
                where: { userId: req.user.userId },
                orderBy: { createdAt: 'desc' },
                take: 50,
            });

            res.status(200).json(history);
        } catch (error: any) {
            logger.error('Get chatbot history error:', error);
            res.status(500).json({ error: 'Failed to fetch chatbot history' });
        }
    }

    /**
     * GET /api/chatbot/greeting
     * Returns a personalized greeting.
     */
    static async getGreeting(req: Request, res: Response): Promise<void> {
        try {
            if (!req.user) {
                res.status(401).json({ error: 'Not authenticated' });
                return;
            }

            const greeting = AIService.getGreeting(req.user.role, req.user.firstName || 'Utilisateur');
            res.status(200).json({ greeting });
        } catch (error: any) {
            logger.error('Get chatbot greeting error:', error);
            res.status(500).json({ error: 'Failed to fetch greeting' });
        }
    }
}

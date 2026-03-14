/**
 * aiService.ts
 * Simple NLP service to analyze user queries for medical terms.
 */
import prisma from '../config/database';
import logger from '../utils/logger';

export class AIService {
    /**
     * Extracts potential medical terms from a string of text.
     */
    static async extractMedicalTerms(text: string): Promise<string[]> {
        try {
            // In a real app, this might use a library like natural or an external API
            // For now, we'll do a simple keyword match against our database
            const allTerms = await prisma.medicalTerm.findMany({ select: { terme: true } });
            const normalizedText = text.toLowerCase();

            return allTerms
                .filter(t => normalizedText.includes(t.terme.toLowerCase()))
                .map(t => t.terme);
        } catch (error) {
            logger.error('Extract medical terms error:', error);
            return [];
        }
    }

    /**
     * Generates a context-aware greeting based on user role.
     */
    static getGreeting(role: string, name: string): string {
        if (role === 'MEDECIN') {
            return `Bonjour Docteur ${name}. Comment puis-je vous aider dans votre pratique aujourd'hui ?`;
        }
        return `Bonjour ${name}. Je suis votre assistant VitaCare. Comment puis-je vous aider à mieux comprendre votre santé ?`;
    }
}

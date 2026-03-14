/**
 * chatbotService.ts
 * Logic for the medical chatbot.
 */
import prisma from '../config/database';
import { AIService } from './aiService';
import logger from '../utils/logger';

export class ChatbotService {
    /**
     * Processes a user's question and returns a tailored response.
     */
    static async processQuestion(userId: number, role: string, question: string): Promise<string> {
        try {
            // 1. Detect medical terms in the question
            const detectedTerms = await AIService.extractMedicalTerms(question);

            let response = '';

            if (detectedTerms.length > 0) {
                // 2. Fetch definitions for detected terms
                const termsData = await prisma.medicalTerm.findMany({
                    where: {
                        terme: { in: detectedTerms }
                    }
                });

                response = `J'ai détecté les termes suivants : **${detectedTerms.join(', ')}**.\n\n`;

                termsData.forEach(term => {
                    if (role === 'MEDECIN') {
                        response += `**${term.terme}** : ${term.definitionMedicale}\n\n`;
                    } else {
                        response += `**${term.terme}** : ${term.definitionSimple}\n\n`;
                    }

                    if (term.conseils) {
                        response += `*Conseil : ${term.conseils}*\n\n`;
                    }
                });
            } else {
                response = "Je n'ai pas pu identifier de terme médical spécifique dans votre question. Pouvez-vous préciser ? Vous pouvez me poser des questions sur la glycémie, la tension, ou d'autres termes de santé.";
            }

            // 3. Add safety disclaimer
            response += "\n\n---\n⚠️ **Note de sécurité** : Je suis un assistant virtuel. Mes réponses sont fournies à titre indicatif et ne remplacent en aucun cas un diagnostic médical ou l'avis de votre médecin. En cas d'urgence, contactez le 15.";

            // 4. Save to history
            await prisma.chatbotMessage.create({
                data: {
                    userId,
                    role: role as any,
                    question,
                    reponse: response,
                }
            });

            return response;
        } catch (error) {
            logger.error('Process chatbot question error:', error);
            return "Désolé, j'ai rencontré une erreur technique en traitant votre demande. Veuillez réessayer plus tard.";
        }
    }
}

import { Request, Response } from 'express';
import logger from '../utils/logger';

export class AssistantController {
    private static responses: Record<string, string> = {
        'tension': "Pour enregistrer votre tension, allez dans 'Mes Constantes' et cliquez sur 'Ajouter'. Saisissez votre tension systolique et diastolique.",
        'glucose': "Vous pouvez suivre votre glycémie dans la section 'Mes Constantes'. Il est recommandé de la mesurer à jeun le matin.",
        'rendez-vous': "Pour prendre un rendez-vous, accédez à la page 'Rendez-vous' et choisissez un créneau disponible proposé par votre médecin.",
        'alerte': "Les alertes sont générées automatiquement si vos constantes dépassent les seuils de sécurité. Votre médecin sera immédiatement informé.",
        'contact': "Vous pouvez contacter votre médecin via la messagerie interne pour toute question non urgente.",
        'medicaments': "Veuillez consulter la section ordonnances dans votre dossier patient ou contacter votre médecin pour toute question sur votre traitement.",
        'default': "Je ne suis pas sûr de comprendre. Pourriez-vous reformuler ? Vous pouvez me poser des questions sur votre tension, votre glycémie, vos rendez-vous ou comment utiliser l'application."
    };

    static async askAssistant(req: Request, res: Response): Promise<void> {
        try {
            const { message } = req.body;

            if (!message) {
                res.status(400).json({ error: 'Message is required' });
                return;
            }

            const lowerMessage = message.toLowerCase();
            let reply = this.responses['default'];

            for (const key in this.responses) {
                if (lowerMessage.includes(key) && key !== 'default') {
                    reply = this.responses[key];
                    break;
                }
            }

            // Simulate a small delay for "AI" feel
            await new Promise(resolve => setTimeout(resolve, 500));

            res.status(200).json({ reply });
        } catch (error: any) {
            logger.error('Assistant error:', error);
            res.status(500).json({ error: 'Assistant is having some trouble. Please try again later.' });
        }
    }
}

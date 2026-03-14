/**
 * medicalTermController.ts
 * Controller for managing medical terms in the glossary.
 */
import { Request, Response } from 'express';
import prisma from '../config/database';
import logger from '../utils/logger';

export class MedicalTermController {
    /**
     * GET /api/medical-terms
     * Fetches all medical terms.
     */
    static async getAll(_req: Request, res: Response): Promise<void> {
        try {
            const terms = await prisma.medicalTerm.findMany({
                orderBy: { terme: 'asc' },
            });
            res.status(200).json(terms);
        } catch (error: any) {
            logger.error('Get medical terms error:', error);
            res.status(500).json({ error: 'Failed to fetch medical terms' });
        }
    }

    /**
     * GET /api/medical-terms/:id
     * Fetches a single medical term by ID.
     */
    static async getById(req: Request, res: Response): Promise<void> {
        try {
            const id = parseInt(req.params.id, 10);
            if (isNaN(id)) {
                res.status(400).json({ error: 'Invalid term ID' });
                return;
            }

            const term = await prisma.medicalTerm.findUnique({
                where: { id },
            });

            if (!term) {
                res.status(404).json({ error: 'Medical term not found' });
                return;
            }

            res.status(200).json(term);
        } catch (error: any) {
            logger.error('Get medical term error:', error);
            res.status(500).json({ error: 'Failed to fetch medical term' });
        }
    }

    /**
     * GET /api/medical-terms/search/:query
     * Searches for medical terms by name.
     */
    static async search(req: Request, res: Response): Promise<void> {
        try {
            const query = req.params.query;
            const terms = await prisma.medicalTerm.findMany({
                where: {
                    terme: {
                        contains: query,
                    },
                },
                orderBy: { terme: 'asc' },
            });
            res.status(200).json(terms);
        } catch (error: any) {
            logger.error('Search medical terms error:', error);
            res.status(500).json({ error: 'Failed to search medical terms' });
        }
    }

    /**
     * POST /api/medical-terms
     * Creates a new medical term (Admin only).
     */
    static async create(req: Request, res: Response): Promise<void> {
        try {
            const { terme, definitionSimple, definitionMedicale, conseils, niveauRisque } = req.body;

            if (!terme || !definitionSimple || !definitionMedicale) {
                res.status(400).json({ error: 'Terme, simple definition and medical definition are required' });
                return;
            }

            const newTerm = await prisma.medicalTerm.create({
                data: {
                    terme,
                    definitionSimple,
                    definitionMedicale,
                    conseils,
                    niveauRisque,
                },
            });

            res.status(201).json(newTerm);
        } catch (error: any) {
            logger.error('Create medical term error:', error);
            res.status(500).json({ error: 'Failed to create medical term' });
        }
    }
}

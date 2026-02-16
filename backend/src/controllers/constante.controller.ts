import { Request, Response } from 'express';
import prisma from '../config/database';
import { CreateConstanteDTO } from '../models/Constante';
import { AlerteService } from '../services/alerte.service';
import logger from '../utils/logger';

export class ConstanteController {
    // GET /api/constantes - Get constants with filters
    static async getConstantes(req: Request, res: Response): Promise<void> {
        try {
            const { patientId, startDate, endDate, limit = '50' } = req.query;

            const where: any = {};

            if (patientId) {
                where.patientId = parseInt(patientId as string);
            }

            if (startDate || endDate) {
                where.measuredAt = {};
                if (startDate) where.measuredAt.gte = new Date(startDate as string);
                if (endDate) where.measuredAt.lte = new Date(endDate as string);
            }

            const constantes = await prisma.constante.findMany({
                where,
                orderBy: { measuredAt: 'desc' },
                take: parseInt(limit as string),
                include: {
                    patient: {
                        include: {
                            user: {
                                select: {
                                    firstName: true,
                                    lastName: true,
                                },
                            },
                        },
                    },
                },
            });

            res.status(200).json(constantes);
        } catch (error: any) {
            logger.error('Get constantes error:', error);
            res.status(500).json({ error: 'Failed to fetch health constants' });
        }
    }

    // GET /api/constantes/:id - Get single constant
    static async getConstanteById(req: Request, res: Response): Promise<void> {
        try {
            const { id } = req.params;

            const constante = await prisma.constante.findUnique({
                where: { id: parseInt(id) },
                include: {
                    patient: {
                        include: {
                            user: {
                                select: {
                                    firstName: true,
                                    lastName: true,
                                },
                            },
                        },
                    },
                },
            });

            if (!constante) {
                res.status(404).json({ error: 'Health constant not found' });
                return;
            }

            res.status(200).json(constante);
        } catch (error: any) {
            logger.error('Get constante by ID error:', error);
            res.status(500).json({ error: 'Failed to fetch health constant' });
        }
    }

    // POST /api/constantes - Create constant (triggers alert check)
    static async createConstante(req: Request, res: Response): Promise<void> {
        try {
            const data: CreateConstanteDTO = req.body;

            if (!data.patientId) {
                res.status(400).json({ error: 'Patient ID is required' });
                return;
            }

            // Create constante
            const constante = await prisma.constante.create({
                data: {
                    ...data,
                    measuredAt: data.measuredAt ? new Date(data.measuredAt) : new Date(),
                },
            });

            // Check for alerts
            await AlerteService.checkConstanteAndGenerateAlerts(constante.id, data.patientId, {
                systolicBP: data.systolicBP,
                diastolicBP: data.diastolicBP,
                heartRate: data.heartRate,
                bloodGlucose: data.bloodGlucose,
                oxygenSaturation: data.oxygenSaturation,
                temperature: data.temperature,
            });

            logger.info(`Health constant created for patient ${data.patientId}`);
            res.status(201).json(constante);
        } catch (error: any) {
            logger.error('Create constante error:', error);
            res.status(500).json({ error: 'Failed to create health constant' });
        }
    }

    // PUT /api/constantes/:id - Update constant
    static async updateConstante(req: Request, res: Response): Promise<void> {
        try {
            const { id } = req.params;
            const data = req.body;

            const constante = await prisma.constante.update({
                where: { id: parseInt(id) },
                data,
            });

            logger.info(`Health constant ${id} updated`);
            res.status(200).json(constante);
        } catch (error: any) {
            logger.error('Update constante error:', error);
            res.status(500).json({ error: 'Failed to update health constant' });
        }
    }

    // DELETE /api/constantes/:id - Delete constant
    static async deleteConstante(req: Request, res: Response): Promise<void> {
        try {
            const { id } = req.params;

            await prisma.constante.delete({
                where: { id: parseInt(id) },
            });

            logger.info(`Health constant ${id} deleted`);
            res.status(204).send();
        } catch (error: any) {
            logger.error('Delete constante error:', error);
            res.status(500).json({ error: 'Failed to delete health constant' });
        }
    }
}

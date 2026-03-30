import { Request, Response } from 'express';
import prisma from '../config/database';
import logger from '../utils/logger';

export class PatientController {
    // GET /api/patients/dashboard - Patient dashboard data
    static async getDashboard(req: Request, res: Response): Promise<void> {
        try {
            if (!req.user) {
                res.status(401).json({ error: 'Not authenticated' });
                return;
            }

            // Get patient record
            let patient = await prisma.patient.findFirst({
                where: { userId: req.user.userId },
                include: {
                    user: true,
                    assignedMedecin: {
                        include: {
                            user: true,
                        },
                    },
                },
            });

            if (!patient) {
                // Self-healing: Create missing patient record if user has PATIENT role
                if (req.user.role === 'PATIENT') {
                    logger.info(`Self-healing: Creating missing patient record for user ${req.user.userId}`);
                    patient = await prisma.patient.create({
                        data: {
                            userId: req.user.userId,
                            dateOfBirth: new Date('1900-01-01'), // Placeholder
                        },
                        include: {
                            user: true,
                            assignedMedecin: {
                                include: {
                                    user: true,
                                },
                            },
                        },
                    });
                } else {
                    res.status(404).json({ error: 'Patient record not found' });
                    return;
                }
            }

            // Get latest constants
            const latestConstantes = await prisma.constante.findMany({
                where: { patientId: patient.id },
                orderBy: { measuredAt: 'desc' },
                take: 5,
            });

            // Get unresolved alerts
            const unresolvedAlertes = await prisma.alerte.findMany({
                where: {
                    patientId: patient.id,
                    isResolved: false,
                },
                orderBy: { createdAt: 'desc' },
            });

            // Get upcoming appointments
            const upcomingRendezVous = await prisma.rendezVous.findMany({
                where: {
                    patientId: patient.id,
                    dateTime: { gte: new Date() },
                },
                orderBy: { dateTime: 'asc' },
                take: 5,
                include: {
                    medecin: {
                        include: {
                            user: true,
                        },
                    },
                },
            });

            res.status(200).json({
                patient,
                latestConstantes,
                unresolvedAlertes,
                upcomingRendezVous,
            });
        } catch (error: any) {
            logger.error('Patient dashboard error:', error);
            res.status(500).json({ error: 'Failed to fetch dashboard data' });
        }
    }

    // GET /api/patients/constantes - Get patient's health constants
    static async getConstantes(req: Request, res: Response): Promise<void> {
        try {
            if (!req.user) {
                res.status(401).json({ error: 'Not authenticated' });
                return;
            }

            const patient = await prisma.patient.findFirst({
                where: { userId: req.user.userId },
            });

            if (!patient) {
                res.status(404).json({ error: 'Patient record not found' });
                return;
            }

            const { limit = '50', startDate, endDate } = req.query;
            const where: any = { patientId: patient.id };

            if (startDate || endDate) {
                where.measuredAt = {};
                if (startDate) where.measuredAt.gte = new Date(startDate as string);
                if (endDate) where.measuredAt.lte = new Date(endDate as string);
            }

            const constantes = await prisma.constante.findMany({
                where,
                orderBy: { measuredAt: 'desc' },
                take: parseInt(limit as string),
            });

            res.status(200).json(constantes);
        } catch (error: any) {
            logger.error('Get patient constantes error:', error);
            res.status(500).json({ error: 'Failed to fetch health constants' });
        }
    }

    // POST /api/patients/constantes - Add new health constant
    static async addConstante(req: Request, res: Response): Promise<void> {
        try {
            if (!req.user) {
                res.status(401).json({ error: 'Not authenticated' });
                return;
            }

            const patient = await prisma.patient.findFirst({
                where: { userId: req.user.userId },
            });

            if (!patient) {
                res.status(404).json({ error: 'Patient record not found' });
                return;
            }

            const data = { ...req.body, patientId: patient.id };

            const constante = await prisma.constante.create({
                data: {
                    ...data,
                    measuredAt: data.measuredAt ? new Date(data.measuredAt) : new Date(),
                },
            });

            // Check for alerts
            const { AlerteService } = await import('../services/alerte.service');
            await AlerteService.checkConstanteAndGenerateAlerts(constante.id, patient.id, {
                systolicBP: data.systolicBP,
                diastolicBP: data.diastolicBP,
                heartRate: data.heartRate,
                bloodGlucose: data.bloodGlucose,
                oxygenSaturation: data.oxygenSaturation,
                temperature: data.temperature,
            });

            logger.info(`Patient ${patient.id} added health constant`);
            res.status(201).json(constante);
        } catch (error: any) {
            logger.error('Add patient constante error:', error);
            res.status(500).json({ error: 'Failed to add health constant' });
        }
    }

    // GET /api/patients/messages - Get messages
    static async getMessages(req: Request, res: Response): Promise<void> {
        try {
            if (!req.user) {
                res.status(401).json({ error: 'Not authenticated' });
                return;
            }

            const messages = await prisma.message.findMany({
                where: {
                    OR: [{ senderId: req.user.userId }, { receiverId: req.user.userId }],
                },
                orderBy: { createdAt: 'desc' },
                include: {
                    sender: {
                        select: {
                            id: true,
                            firstName: true,
                            lastName: true,
                            role: true,
                        },
                    },
                },
            });

            res.status(200).json(messages);
        } catch (error: any) {
            logger.error('Get patient messages error:', error);
            res.status(500).json({ error: 'Failed to fetch messages' });
        }
    }

    // POST /api/patients/messages - Send message
    static async sendMessage(req: Request, res: Response): Promise<void> {
        try {
            if (!req.user) {
                res.status(401).json({ error: 'Not authenticated' });
                return;
            }

            const { receiverId, subject, content } = req.body;

            if (!receiverId || !content) {
                res.status(400).json({ error: 'Receiver and content are required' });
                return;
            }

            const message = await prisma.message.create({
                data: {
                    senderId: req.user.userId,
                    receiverId: parseInt(receiverId),
                    subject,
                    content,
                },
            });

            logger.info(`Patient user ${req.user.userId} sent message`);
            res.status(201).json(message);
        } catch (error: any) {
            logger.error('Send patient message error:', error);
            res.status(500).json({ error: 'Failed to send message' });
        }
    }

    // GET /api/patients/rendez-vous - Get appointments
    static async getRendezVous(req: Request, res: Response): Promise<void> {
        try {
            if (!req.user) {
                res.status(401).json({ error: 'Not authenticated' });
                return;
            }

            const patient = await prisma.patient.findFirst({
                where: { userId: req.user.userId },
            });

            if (!patient) {
                res.status(404).json({ error: 'Patient record not found' });
                return;
            }

            const rendezVous = await prisma.rendezVous.findMany({
                where: { patientId: patient.id },
                orderBy: { dateTime: 'desc' },
                include: {
                    medecin: {
                        include: {
                            user: true,
                        },
                    },
                },
            });

            res.status(200).json(rendezVous);
        } catch (error: any) {
            logger.error('Get patient rendez-vous error:', error);
            res.status(500).json({ error: 'Failed to fetch appointments' });
        }
    }

    // GET /api/patients/availabilities - Get available slots from assigned doctor
    static async getAvailableSlots(req: Request, res: Response): Promise<void> {
        try {
            if (!req.user) {
                res.status(401).json({ error: 'Not authenticated' });
                return;
            }

            const patient = await prisma.patient.findFirst({
                where: { userId: req.user.userId },
                select: { id: true, assignedMedecinId: true }
            });

            if (!patient || !patient.assignedMedecinId) {
                res.status(404).json({ error: 'No assigned doctor found' });
                return;
            }

            const availabilities = await prisma.disponibilite.findMany({
                where: {
                    medecinId: patient.assignedMedecinId,
                    isReserved: false,
                    dateTime: { gte: new Date() }
                },
                orderBy: { dateTime: 'asc' }
            });

            res.status(200).json(availabilities);
        } catch (error: any) {
            logger.error('Get available slots error:', error);
            res.status(500).json({ error: 'Failed to fetch available slots' });
        }
    }

    // POST /api/patients/rendez-vous/:slotId/book - Book a specific slot
    static async bookRendezVous(req: Request, res: Response): Promise<void> {
        try {
            if (!req.user) {
                res.status(401).json({ error: 'Not authenticated' });
                return;
            }

            const { slotId } = req.params;
            const { reason, type = 'PRESENTIEL' } = req.body;

            const patient = await prisma.patient.findFirst({
                where: { userId: req.user.userId }
            });

            if (!patient) {
                res.status(404).json({ error: 'Patient record not found' });
                return;
            }

            const slot = await prisma.disponibilite.findUnique({
                where: { id: parseInt(slotId) }
            });

            if (!slot || slot.isReserved || slot.dateTime < new Date()) {
                res.status(400).json({ error: 'This slot is no longer available' });
                return;
            }

            // Create rendezvous and update slot atomically
            const [rendezVous] = await prisma.$transaction([
                prisma.rendezVous.create({
                    data: {
                        patientId: patient.id,
                        medecinId: slot.medecinId,
                        dateTime: slot.dateTime,
                        reason,
                        type,
                        status: 'SCHEDULED'
                    }
                }),
                prisma.disponibilite.update({
                    where: { id: slot.id },
                    data: { isReserved: true }
                })
            ]);

            logger.info(`Patient ${patient.id} booked slot ${slotId} with medecin ${slot.medecinId}`);
            res.status(201).json(rendezVous);
        } catch (error: any) {
            logger.error('Book rendezvous error:', error);
            res.status(500).json({ error: 'Failed to book appointment' });
        }
    }
}

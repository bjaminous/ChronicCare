import { Request, Response } from 'express';
import prisma from '../config/database';
import { AlerteService } from '../services/alerte.service';
import logger from '../utils/logger';

export class MedecinController {
    // Helper to get or create medecin record
    private static async getOrCreateMedecin(userId: number, role: string): Promise<any> {
        let medecin = await prisma.medecin.findFirst({
            where: { userId },
        });

        if (!medecin && role === 'MEDECIN') {
            logger.info(`Self-healing: Creating missing medecin record for user ${userId}`);
            medecin = await prisma.medecin.create({
                data: {
                    userId,
                    specialization: 'Généraliste', // Default specialization
                    licenseNumber: `TEMP-${userId}`, // Placeholder license
                },
            });
        }
        return medecin;
    }

    // GET /api/medecins/dashboard - Doctor dashboard data
    static async getDashboard(req: Request, res: Response): Promise<void> {
        try {
            if (!req.user) {
                res.status(401).json({ error: 'Not authenticated' });
                return;
            }

            const medecin = await MedecinController.getOrCreateMedecin(req.user.userId, req.user.role);

            if (!medecin) {
                res.status(404).json({ error: 'Medecin record not found' });
                return;
            }

            // Get patient count
            const patientCount = await prisma.patient.count({
                where: { assignedMedecinId: medecin.id },
            });

            // Get urgent alerts count
            const urgentAlertesCount = await prisma.alerte.count({
                where: {
                    patient: { assignedMedecinId: medecin.id },
                    isResolved: false,
                    severity: { in: ['HIGH', 'CRITICAL'] },
                },
            });

            // Get today's appointments
            const today = new Date();
            today.setHours(0, 0, 0, 0);
            const tomorrow = new Date(today);
            tomorrow.setDate(tomorrow.getDate() + 1);

            const todayRendezVous = await prisma.rendezVous.findMany({
                where: {
                    medecinId: medecin.id,
                    dateTime: {
                        gte: today,
                        lt: tomorrow,
                    },
                },
                orderBy: { dateTime: 'asc' },
                include: {
                    patient: {
                        include: {
                            user: true,
                        },
                    },
                },
            });

            // Get recent alerts
            const recentAlertes = await prisma.alerte.findMany({
                where: {
                    patient: { assignedMedecinId: medecin.id },
                    isResolved: false,
                },
                orderBy: [{ severity: 'desc' }, { createdAt: 'desc' }],
                take: 10,
                include: {
                    patient: {
                        include: {
                            user: true,
                        },
                    },
                },
            });

            // Auto-assign unassigned patients if doctor has none (for demo/development)
            if (patientCount === 0) {
                const unassignedCount = await prisma.patient.count({ where: { assignedMedecinId: null } });
                if (unassignedCount > 0) {
                    logger.info(`Auto-assigning ${unassignedCount} unassigned patients to medecin ${medecin.id}`);
                    await prisma.patient.updateMany({
                        where: { assignedMedecinId: null },
                        data: { assignedMedecinId: medecin.id }
                    });
                    // Refresh count
                    const newCount = await prisma.patient.count({ where: { assignedMedecinId: medecin.id } });
                    res.status(200).json({
                        medecin,
                        stats: {
                            totalPatients: newCount,
                            urgentAlerts: urgentAlertesCount,
                            appointmentsToday: todayRendezVous.length,
                        },
                        todayAppointments: todayRendezVous,
                        recentAlertes,
                    });
                    return;
                }
            }

            res.status(200).json({
                medecin,
                stats: {
                    totalPatients: patientCount,
                    urgentAlerts: urgentAlertesCount,
                    appointmentsToday: todayRendezVous.length,
                },
                todayAppointments: todayRendezVous,
                recentAlertes,
            });
        } catch (error: any) {
            logger.error('Medecin dashboard error:', error);
            res.status(500).json({ error: 'Failed to fetch dashboard data' });
        }
    }

    // GET /api/medecins/patients - Get assigned patients
    static async getPatients(req: Request, res: Response): Promise<void> {
        try {
            if (!req.user) {
                res.status(401).json({ error: 'Not authenticated' });
                return;
            }

            const medecin = await MedecinController.getOrCreateMedecin(req.user.userId, req.user.role);

            if (!medecin) {
                res.status(404).json({ error: 'Medecin record not found' });
                return;
            }

            let patients = await prisma.patient.findMany({
                where: { assignedMedecinId: medecin.id },
                include: {
                    user: {
                        select: {
                            id: true,
                            email: true,
                            firstName: true,
                            lastName: true,
                            phone: true,
                            address: true,
                        },
                    },
                    constantes: {
                        orderBy: { measuredAt: 'desc' },
                        take: 1,
                    },
                    alertes: {
                        where: { isResolved: false },
                        orderBy: { severity: 'desc' },
                    },
                },
            });

            // If no patients assigned, try to find unassigned ones (demo mode)
            if (patients.length === 0) {
                const unassignedPatients = await prisma.patient.findMany({
                    where: { assignedMedecinId: null },
                    include: {
                        user: {
                            select: {
                                id: true,
                                email: true,
                                firstName: true,
                                lastName: true,
                                phone: true,
                                address: true,
                            },
                        },
                        constantes: {
                            orderBy: { measuredAt: 'desc' },
                            take: 1,
                        },
                        alertes: {
                            where: { isResolved: false },
                            orderBy: { severity: 'desc' },
                        },
                    },
                });

                if (unassignedPatients.length > 0) {
                    logger.info(`Found ${unassignedPatients.length} unassigned patients to show as unassigned or to be assigned.`);
                    // For now, let's just return them to make the page populated
                    res.status(200).json(unassignedPatients);
                    return;
                }
            }

            res.status(200).json(patients);
        } catch (error: any) {
            logger.error('Get medecin patients error:', error);
            res.status(500).json({ error: 'Failed to fetch patients' });
        }
    }

    // GET /api/medecins/alertes - Get patient alerts
    static async getAlertes(req: Request, res: Response): Promise<void> {
        try {
            if (!req.user) {
                res.status(401).json({ error: 'Not authenticated' });
                return;
            }

            const medecin = await MedecinController.getOrCreateMedecin(req.user.userId, req.user.role);

            if (!medecin) {
                res.status(404).json({ error: 'Medecin record not found' });
                return;
            }

            const { unresolvedOnly = 'true' } = req.query;
            const alertes = await AlerteService.getMedecinAlertes(
                medecin.id,
                unresolvedOnly === 'true'
            );

            res.status(200).json(alertes);
        } catch (error: any) {
            logger.error('Get medecin alertes error:', error);
            res.status(500).json({ error: 'Failed to fetch alerts' });
        }
    }

    // PUT /api/medecins/alertes/:id - Update alert status
    static async updateAlerte(req: Request, res: Response): Promise<void> {
        try {
            if (!req.user) {
                res.status(401).json({ error: 'Not authenticated' });
                return;
            }

            const { id } = req.params;
            const { isResolved } = req.body;

            if (isResolved) {
                const resolvedBy = `${req.user.email}`;
                await AlerteService.resolveAlerte(parseInt(id), resolvedBy);
            }

            const updatedAlerte = await prisma.alerte.findUnique({
                where: { id: parseInt(id) },
            });

            logger.info(`Alert ${id} updated by medecin user ${req.user.userId}`);
            res.status(200).json(updatedAlerte);
        } catch (error: any) {
            logger.error('Update medecin alerte error:', error);
            res.status(500).json({ error: 'Failed to update alert' });
        }
    }

    // GET /api/medecins/agenda - Get schedule/appointments
    static async getAgenda(req: Request, res: Response): Promise<void> {
        try {
            if (!req.user) {
                res.status(401).json({ error: 'Not authenticated' });
                return;
            }

            const medecin = await MedecinController.getOrCreateMedecin(req.user.userId, req.user.role);

            if (!medecin) {
                res.status(404).json({ error: 'Medecin record not found' });
                return;
            }

            const { startDate, endDate } = req.query;
            const where: any = { medecinId: medecin.id };

            if (startDate || endDate) {
                where.dateTime = {};
                if (startDate) where.dateTime.gte = new Date(startDate as string);
                if (endDate) where.dateTime.lte = new Date(endDate as string);
            }

            const rendezVous = await prisma.rendezVous.findMany({
                where,
                orderBy: { dateTime: 'asc' },
                include: {
                    patient: {
                        include: {
                            user: true,
                        },
                    },
                },
            });

            res.status(200).json(rendezVous);
        } catch (error: any) {
            logger.error('Get medecin agenda error:', error);
            res.status(500).json({ error: 'Failed to fetch schedule' });
        }
    }

    // GET /api/medecins/patients/:id - Get detailed patient data
    static async getPatientDetail(req: Request, res: Response): Promise<void> {
        try {
            if (!req.user) {
                res.status(401).json({ error: 'Not authenticated' });
                return;
            }

            const medecin = await MedecinController.getOrCreateMedecin(req.user.userId, req.user.role);
            if (!medecin) {
                res.status(404).json({ error: 'Medecin record not found' });
                return;
            }

            const { id } = req.params;
            const patientId = parseInt(id);

            const patient = await prisma.patient.findUnique({
                where: { id: patientId },
                include: {
                    user: {
                        select: {
                            id: true,
                            email: true,
                            firstName: true,
                            lastName: true,
                            phone: true,
                            address: true,
                        },
                    },
                    constantes: {
                        orderBy: { measuredAt: 'desc' },
                        take: 100, // Get history for charts
                    },
                    alertes: {
                        orderBy: { createdAt: 'desc' },
                        take: 20,
                    },
                    rendezVous: {
                        orderBy: { dateTime: 'desc' },
                        take: 10,
                    },
                },
            });

            if (!patient) {
                res.status(404).json({ error: 'Patient not found' });
                return;
            }

            // Security check: Only assigned medecin can view patient details
            // (In demo/dev, we might want to bypass this if assignedMedecinId is null, 
            // but for now let's be strict if it IS assigned)
            if (patient.assignedMedecinId && patient.assignedMedecinId !== medecin.id) {
                res.status(403).json({ error: 'Unauthorized: This patient is not assigned to you' });
                return;
            }

            res.status(200).json(patient);
        } catch (error: any) {
            logger.error('Get patient detail error:', error);
            res.status(500).json({ error: 'Failed to fetch patient details' });
        }
    }

    // PUT /api/medecins/rendez-vous/:id - Update appointment status
    static async updateRendezVous(req: Request, res: Response): Promise<void> {
        try {
            if (!req.user) {
                res.status(401).json({ error: 'Not authenticated' });
                return;
            }

            const medecin = await MedecinController.getOrCreateMedecin(req.user.userId, req.user.role);
            if (!medecin) {
                res.status(404).json({ error: 'Medecin record not found' });
                return;
            }

            const { id } = req.params;
            const { status } = req.body;

            const rdv = await prisma.rendezVous.findUnique({
                where: { id: parseInt(id) },
            });

            if (!rdv) {
                res.status(404).json({ error: 'Appointment not found' });
                return;
            }

            if (rdv.medecinId !== medecin.id) {
                res.status(403).json({ error: 'Unauthorized: This appointment is not assigned to you' });
                return;
            }

            const updatedRdv = await prisma.rendezVous.update({
                where: { id: parseInt(id) },
                data: { status },
                include: {
                    patient: {
                        include: {
                            user: true,
                        },
                    },
                },
            });

            logger.info(`Appointment ${id} status updated to ${status} by medecin ${medecin.id}`);
            res.status(200).json(updatedRdv);
        } catch (error: any) {
            logger.error('Update rendezvous error:', error);
            res.status(500).json({ error: 'Failed to update appointment' });
        }
    }

    // POST /api/medecins/disponibilites - Add new availability slot
    static async addDisponibilite(req: Request, res: Response): Promise<void> {
        try {
            if (!req.user) {
                res.status(401).json({ error: 'Not authenticated' });
                return;
            }

            const medecin = await MedecinController.getOrCreateMedecin(req.user.userId, req.user.role);
            if (!medecin) {
                res.status(404).json({ error: 'Medecin record not found' });
                return;
            }

            const { dateTime } = req.body;
            if (!dateTime) {
                res.status(400).json({ error: 'Date and time are required' });
                return;
            }

            const disponibilite = await prisma.disponibilite.create({
                data: {
                    medecinId: medecin.id,
                    dateTime: new Date(dateTime),
                },
            });

            logger.info(`Medecin ${medecin.id} added a new availability slot for ${dateTime}`);
            res.status(201).json(disponibilite);
        } catch (error: any) {
            logger.error('Add disponibilite error:', error);
            res.status(500).json({ error: 'Failed to add availability slot' });
        }
    }

    // GET /api/medecins/disponibilites - Get doctor's availabilities
    static async getDisponibilites(req: Request, res: Response): Promise<void> {
        try {
            if (!req.user) {
                res.status(401).json({ error: 'Not authenticated' });
                return;
            }

            const medecin = await MedecinController.getOrCreateMedecin(req.user.userId, req.user.role);
            if (!medecin) {
                res.status(404).json({ error: 'Medecin record not found' });
                return;
            }

            const { futureOnly = 'true' } = req.query;
            const where: any = { medecinId: medecin.id };

            if (futureOnly === 'true') {
                where.dateTime = { gte: new Date() };
                where.isReserved = false;
            }

            const disponibilites = await prisma.disponibilite.findMany({
                where,
                orderBy: { dateTime: 'asc' },
            });

            res.status(200).json(disponibilites);
        } catch (error: any) {
            logger.error('Get disponibilites error:', error);
            res.status(500).json({ error: 'Failed to fetch availability slots' });
        }
    }

    // DELETE /api/medecins/disponibilites/:id - Delete an availability slot
    static async deleteDisponibilite(req: Request, res: Response): Promise<void> {
        try {
            if (!req.user) {
                res.status(401).json({ error: 'Not authenticated' });
                return;
            }

            const medecin = await MedecinController.getOrCreateMedecin(req.user.userId, req.user.role);
            if (!medecin) {
                res.status(404).json({ error: 'Medecin record not found' });
                return;
            }

            const { id } = req.params;
            const slotId = parseInt(id);

            const slot = await prisma.disponibilite.findUnique({
                where: { id: slotId },
            });

            if (!slot) {
                res.status(404).json({ error: 'Availability slot not found' });
                return;
            }

            if (slot.medecinId !== medecin.id) {
                res.status(403).json({ error: 'Unauthorized' });
                return;
            }

            if (slot.isReserved) {
                res.status(400).json({ error: 'Cannot delete a reserved slot' });
                return;
            }

            await prisma.disponibilite.delete({
                where: { id: slotId },
            });

            logger.info(`Medecin ${medecin.id} deleted availability slot ${id}`);
            res.status(204).send();
        } catch (error: any) {
            logger.error('Delete disponibilite error:', error);
            res.status(500).json({ error: 'Failed to delete availability slot' });
        }
    }
}

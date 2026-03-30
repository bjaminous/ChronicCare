import { Request, Response } from 'express';
import prisma from '../config/database';
import { Role } from '@prisma/client';
import logger from '../utils/logger';
import fs from 'fs';
import path from 'path';

export class AdminController {
    // GET /api/admin/dashboard - Admin dashboard stats
    static async getDashboard(_req: Request, res: Response): Promise<void> {
        try {
            // Get user counts by role
            const patientCount = await prisma.user.count({ where: { role: Role.PATIENT } });
            const medecinCount = await prisma.user.count({ where: { role: Role.MEDECIN } });
            const adminCount = await prisma.user.count({ where: { role: Role.ADMIN } });
            const totalUsers = patientCount + medecinCount + adminCount;

            // Get total alerts
            const totalAlertes = await prisma.alerte.count();

            // Get recent logs (parsed)
            const logFile = path.join(__dirname, '../../logs/app.log');
            let recentLogs: any[] = [];
            
            if (fs.existsSync(logFile)) {
                const logContent = fs.readFileSync(logFile, 'utf-8');
                const logLines = logContent.split('\n').filter((line) => line.trim() !== '');
                
                recentLogs = logLines.slice(-5).reverse().map(line => {
                    const match = line.match(/^\[(.*?)\] \[(.*?)\] (.*)$/);
                    if (match) {
                        return {
                            timestamp: match[1],
                            level: match[2].toLowerCase(),
                            message: match[3]
                        };
                    }
                    return { message: line, level: 'info', timestamp: new Date().toISOString() };
                });
            }

            res.status(200).json({
                userCounts: {
                    _all: totalUsers,
                    [Role.PATIENT]: patientCount,
                    [Role.MEDECIN]: medecinCount,
                    [Role.ADMIN]: adminCount,
                },
                totalAlertes,
                recentLogs,
                system: {
                    dbLatency: '12ms', // Simplified for now
                    uptime: '99.9%', // Simplified for now
                    status: 'Optimal'
                }
            });
        } catch (error: any) {
            logger.error('Admin dashboard error:', error);
            res.status(500).json({ error: 'Failed to fetch dashboard data' });
        }
    }

    // GET /api/admin/users - Get all users
    static async getUsers(req: Request, res: Response): Promise<void> {
        try {
            const { role, limit = '100' } = req.query;

            const where: any = {};
            if (role) {
                where.role = role;
            }

            const users = await prisma.user.findMany({
                where,
                take: parseInt(limit as string),
                select: {
                    id: true,
                    email: true,
                    firstName: true,
                    lastName: true,
                    role: true,
                    phone: true,
                    address: true,
                    createdAt: true,
                    updatedAt: true,
                },
                orderBy: { createdAt: 'desc' },
            });

            res.status(200).json(users);
        } catch (error: any) {
            logger.error('Get users error:', error);
            res.status(500).json({ error: 'Failed to fetch users' });
        }
    }

    // POST /api/admin/users - Create new user (similar to register)
    static async createUser(req: Request, res: Response): Promise<void> {
        try {
            const { AuthService } = await import('../services/auth.service');
            const result = await AuthService.register(req.body);

            logger.info(`Admin created new user: ${req.body.email}`);
            res.status(201).json(result.user);
        } catch (error: any) {
            logger.error('Admin create user error:', error);
            res.status(400).json({ error: error.message || 'Failed to create user' });
        }
    }

    // PUT /api/admin/users/:id - Update user
    static async updateUser(req: Request, res: Response): Promise<void> {
        try {
            const { id } = req.params;
            const { email, firstName, lastName, phone, address, role } = req.body;

            const updatedUser = await prisma.user.update({
                where: { id: parseInt(id) },
                data: {
                    ...(email && { email }),
                    ...(firstName && { firstName }),
                    ...(lastName && { lastName }),
                    ...(phone && { phone }),
                    ...(address && { address }),
                    ...(role && { role }),
                },
                select: {
                    id: true,
                    email: true,
                    firstName: true,
                    lastName: true,
                    role: true,
                    phone: true,
                    address: true,
                    createdAt: true,
                    updatedAt: true,
                },
            });

            logger.info(`Admin updated user ${id}`);
            res.status(200).json(updatedUser);
        } catch (error: any) {
            logger.error('Admin update user error:', error);
            res.status(500).json({ error: 'Failed to update user' });
        }
    }

    // DELETE /api/admin/users/:id - Delete user
    static async deleteUser(req: Request, res: Response): Promise<void> {
        try {
            const { id } = req.params;

            await prisma.user.delete({
                where: { id: parseInt(id) },
            });

            logger.info(`Admin deleted user ${id}`);
            res.status(204).send();
        } catch (error: any) {
            logger.error('Admin delete user error:', error);
            res.status(500).json({ error: 'Failed to delete user' });
        }
    }

    // GET /api/admin/logs - Get system logs
    static async getLogs(req: Request, res: Response): Promise<void> {
        try {
            const { lines = '100' } = req.query;
            const logFile = path.join(__dirname, '../../logs/app.log');

            if (!fs.existsSync(logFile)) {
                res.status(200).json([]);
                return;
            }

            const logContent = fs.readFileSync(logFile, 'utf-8');
            const logLines = logContent.split('\n').filter((line) => line.trim() !== '');
            const count = parseInt(lines as string);
            
            const parsedLogs = logLines.slice(-count).reverse().map(line => {
                const match = line.match(/^\[(.*?)\] \[(.*?)\] (.*)$/);
                if (match) {
                    return {
                        timestamp: match[1],
                        level: match[2].toLowerCase(),
                        message: match[3]
                    };
                }
                return { message: line, level: 'info', timestamp: new Date().toISOString() };
            });

            res.status(200).json(parsedLogs);
        } catch (error: any) {
            logger.error('Get logs error:', error);
            res.status(500).json({ error: 'Failed to fetch logs' });
        }
    }
}

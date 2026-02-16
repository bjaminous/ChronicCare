import { Request, Response } from 'express';
import { AuthService } from '../services/auth.service';
import { Role } from '@prisma/client';
import logger from '../utils/logger';

export class AuthController {
    // POST /api/auth/register
    static async register(req: Request, res: Response): Promise<void> {
        try {
            const { email, password, firstName, lastName, role, phone, address, ...additionalData } =
                req.body;

            // Validate required fields
            if (!email || !password || !firstName || !lastName || !role) {
                res.status(400).json({ error: 'Missing required fields' });
                return;
            }

            // Register user
            const result = await AuthService.register(
                {
                    email,
                    password,
                    firstName,
                    lastName,
                    role: role as Role,
                    phone,
                    address,
                },
                additionalData
            );

            logger.info(`New user registered: ${email} (${role})`);
            res.status(201).json(result);
        } catch (error: any) {
            logger.error('Registration error:', error);
            res.status(400).json({ error: error.message || 'Registration failed' });
        }
    }

    // POST /api/auth/login
    static async login(req: Request, res: Response): Promise<void> {
        try {
            const { email, password } = req.body;

            if (!email || !password) {
                res.status(400).json({ error: 'Email and password are required' });
                return;
            }

            const result = await AuthService.login({ email, password });

            logger.info(`User logged in: ${email}`);
            res.status(200).json(result);
        } catch (error: any) {
            logger.error('Login error:', error);
            res.status(401).json({ error: error.message || 'Login failed' });
        }
    }

    // GET /api/auth/me
    static async getMe(req: Request, res: Response): Promise<void> {
        try {
            if (!req.user) {
                res.status(401).json({ error: 'Not authenticated' });
                return;
            }

            const user = await AuthService.getUserById(req.user.userId);

            if (!user) {
                res.status(404).json({ error: 'User not found' });
                return;
            }

            res.status(200).json(user);
        } catch (error: any) {
            logger.error('Get current user error:', error);
            res.status(500).json({ error: 'Failed to get user information' });
        }
    }

    // POST /api/auth/forgot-password
    static async forgotPassword(req: Request, res: Response): Promise<void> {
        try {
            const { email } = req.body;

            if (!email) {
                res.status(400).json({ error: 'Email is required' });
                return;
            }

            const result = await AuthService.requestPasswordReset(email);

            res.status(200).json(result);
        } catch (error: any) {
            logger.error('Password reset error:', error);
            res.status(500).json({ error: 'Failed to process password reset' });
        }
    }
}

import bcrypt from 'bcrypt';
import prisma from '../config/database';
import { signToken } from '../config/jwt';
import { CreateUserDTO, LoginDTO, UserDTO } from '../models/User';
import { CreatePatientDTO } from '../models/Patient';
import { CreateMedecinDTO } from '../models/Medecin';
import { Role } from '@prisma/client';

const SALT_ROUNDS = 10;

export class AuthService {
    // Register a new user
    static async register(
        userData: CreateUserDTO,
        additionalData?: CreatePatientDTO | CreateMedecinDTO
    ): Promise<{ user: UserDTO; token: string }> {
        // Wrap everything in a transaction to ensure atomicity
        return await prisma.$transaction(async (tx) => {
            // Check if user already exists
            const existingUser = await tx.user.findUnique({
                where: { email: userData.email },
            });

            if (existingUser) {
                throw new Error('User with this email already exists');
            }

            // Hash password
            const hashedPassword = await bcrypt.hash(userData.password, SALT_ROUNDS);

            // Create user
            const user = await tx.user.create({
                data: {
                    email: userData.email,
                    password: hashedPassword,
                    firstName: userData.firstName,
                    lastName: userData.lastName,
                    role: userData.role,
                    phone: userData.phone,
                    address: userData.address,
                },
            });

            // If user is registering as ADMIN, check for the secret key
            if (userData.role === Role.ADMIN) {
                const adminKey = (additionalData as any)?.adminRegistrationKey;
                if (!adminKey || adminKey !== process.env.ADMIN_REGISTRATION_KEY) {
                    throw new Error('Clé d\'enregistrement administrateur invalide');
                }
            }

            // Create role-specific record
            if (userData.role === Role.PATIENT && additionalData) {
                const pData = additionalData as any;
                await tx.patient.create({
                    data: {
                        userId: user.id,
                        dateOfBirth: new Date(pData.dateOfBirth),
                        bloodType: pData.bloodType,
                        chronicDiseases: pData.chronicDiseases,
                        allergies: pData.allergies,
                        emergencyContact: pData.emergencyContact,
                    },
                });
            } else if (userData.role === Role.MEDECIN && additionalData) {
                const mData = additionalData as any;
                await tx.medecin.create({
                    data: {
                        userId: user.id,
                        specialization: mData.specialization,
                        licenseNumber: mData.licenseNumber,
                        yearsOfExperience: mData.yearsOfExperience ? Number(mData.yearsOfExperience) : undefined,
                    },
                });
            }

            // Generate token
            const token = signToken({
                userId: user.id,
                email: user.email,
                role: user.role,
                firstName: user.firstName,
                lastName: user.lastName,
            });

            // Return user without password
            const { password: _, ...userWithoutPassword } = user;

            return {
                user: userWithoutPassword,
                token,
            };
        });
    }

    // Login
    static async login(loginData: LoginDTO): Promise<{ user: UserDTO; token: string }> {
        // Find user
        const user = await prisma.user.findUnique({
            where: { email: loginData.email },
        });

        if (!user) {
            throw new Error('Invalid credentials');
        }

        // Verify password
        const isPasswordValid = await bcrypt.compare(loginData.password, user.password);

        if (!isPasswordValid) {
            throw new Error('Invalid credentials');
        }

        // Generate token
        const token = signToken({
            userId: user.id,
            email: user.email,
            role: user.role,
            firstName: user.firstName,
            lastName: user.lastName,
        });

        // Return user without password
        const { password: _, ...userWithoutPassword } = user;

        return {
            user: userWithoutPassword,
            token,
        };
    }

    // Get user by ID
    static async getUserById(userId: number): Promise<UserDTO | null> {
        const user = await prisma.user.findUnique({
            where: { id: userId },
            select: {
                id: true,
                email: true,
                firstName: true,
                lastName: true,
                role: true,
                phone: true,
                address: true,
                createdAt: true,
            },
        });

        return user;
    }

    // Request password reset (simplified - in production, send email with token)
    static async requestPasswordReset(email: string): Promise<{ message: string }> {
        const user = await prisma.user.findUnique({
            where: { email },
        });

        if (!user) {
            // Don't reveal if user exists
            return { message: 'If the email exists, a reset link has been sent' };
        }

        // In production: generate reset token, save to DB, send email
        // For now, just return success message
        return { message: 'If the email exists, a reset link has been sent' };
    }
}

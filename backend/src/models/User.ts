import { Role } from '@prisma/client';

export interface UserDTO {
    id: number;
    email: string;
    firstName: string;
    lastName: string;
    role: Role;
    phone?: string | null;
    address?: string | null;
    createdAt: Date;
}

export interface CreateUserDTO {
    email: string;
    password: string;
    firstName: string;
    lastName: string;
    role: Role;
    phone?: string;
    address?: string;
}

export interface LoginDTO {
    email: string;
    password: string;
}

export interface UpdateUserDTO {
    email?: string;
    firstName?: string;
    lastName?: string;
    phone?: string;
    address?: string;
}

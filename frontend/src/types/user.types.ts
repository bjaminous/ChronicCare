export enum Role {
    PATIENT = 'PATIENT',
    MEDECIN = 'MEDECIN',
    ADMIN = 'ADMIN',
}

export interface User {
    id: number;
    email: string;
    firstName: string;
    lastName: string;
    role: Role;
    phone?: string;
    address?: string;
    createdAt: string;
}

export interface LoginCredentials {
    email: string;
    password: string;
}

export interface RegisterData {
    email: string;
    password: string;
    firstName: string;
    lastName: string;
    role: Role;
    phone?: string;
    address?: string;
    // Additional fields based on role
    dateOfBirth?: string;
    bloodType?: string;
    chronicDiseases?: string;
    allergies?: string;
    emergencyContact?: string;
    specialization?: string;
    licenseNumber?: string;
    yearsOfExperience?: number;
    adminRegistrationKey?: string;
}

export interface AuthResponse {
    user: User;
    token: string;
}

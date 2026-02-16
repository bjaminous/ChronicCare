import { User } from './user.types';

export interface Patient {
    id: number;
    userId: number;
    dateOfBirth: string;
    bloodType?: string;
    chronicDiseases?: string;
    allergies?: string;
    emergencyContact?: string;
    assignedMedecinId?: number;
    createdAt: string;
    updatedAt: string;
    user?: User;
}

export interface PatientWithDetails extends Patient {
    user: User;
    latestConstantes?: any[];
    unresolvedAlertes?: any[];
}

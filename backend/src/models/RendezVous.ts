import { RendezVousStatus, RendezVousType } from '@prisma/client';

export interface RendezVousDTO {
    id: number;
    patientId: number;
    medecinId: number;
    dateTime: Date;
    duration: number;
    status: RendezVousStatus;
    type: RendezVousType;
    reason?: string | null;
    notes?: string | null;
    createdAt: Date;
    updatedAt: Date;
}

export interface CreateRendezVousDTO {
    patientId: number;
    medecinId: number;
    dateTime: Date;
    duration?: number;
    status?: RendezVousStatus;
    type?: RendezVousType;
    reason?: string;
    notes?: string;
}

export interface UpdateRendezVousDTO {
    dateTime?: Date;
    duration?: number;
    status?: RendezVousStatus;
    type?: RendezVousType;
    reason?: string;
    notes?: string;
}

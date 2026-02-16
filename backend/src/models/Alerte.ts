import { AlerteType, AlerteSeverity } from '@prisma/client';

export interface AlerteDTO {
    id: number;
    patientId: number;
    constanteId?: number | null;
    type: AlerteType;
    severity: AlerteSeverity;
    message: string;
    isResolved: boolean;
    resolvedAt?: Date | null;
    resolvedBy?: string | null;
    createdAt: Date;
}

export interface CreateAlerteDTO {
    patientId: number;
    constanteId?: number;
    type: AlerteType;
    severity: AlerteSeverity;
    message: string;
}

export interface UpdateAlerteDTO {
    isResolved?: boolean;
    resolvedBy?: string;
}

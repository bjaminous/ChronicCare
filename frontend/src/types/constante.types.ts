export interface Constante {
    id: number;
    patientId: number;
    systolicBP?: number;
    diastolicBP?: number;
    heartRate?: number;
    bloodGlucose?: number;
    weight?: number;
    temperature?: number;
    oxygenSaturation?: number;
    notes?: string;
    measuredAt: string;
    createdAt: string;
}

export interface CreateConstanteData {
    systolicBP?: number;
    diastolicBP?: number;
    heartRate?: number;
    bloodGlucose?: number;
    weight?: number;
    temperature?: number;
    oxygenSaturation?: number;
    notes?: string;
    measuredAt?: string;
}

export enum AlerteType {
    HIGH_BLOOD_PRESSURE = 'HIGH_BLOOD_PRESSURE',
    LOW_BLOOD_PRESSURE = 'LOW_BLOOD_PRESSURE',
    HIGH_GLUCOSE = 'HIGH_GLUCOSE',
    LOW_GLUCOSE = 'LOW_GLUCOSE',
    ABNORMAL_HEART_RATE = 'ABNORMAL_HEART_RATE',
    LOW_OXYGEN = 'LOW_OXYGEN',
    CRITICAL_WEIGHT_CHANGE = 'CRITICAL_WEIGHT_CHANGE',
    MISSED_MEASUREMENT = 'MISSED_MEASUREMENT',
    OTHER = 'OTHER',
}

export enum AlerteSeverity {
    LOW = 'LOW',
    MEDIUM = 'MEDIUM',
    HIGH = 'HIGH',
    CRITICAL = 'CRITICAL',
}

export interface Alerte {
    id: number;
    patientId: number;
    constanteId?: number;
    type: AlerteType;
    severity: AlerteSeverity;
    message: string;
    isResolved: boolean;
    resolvedAt?: string;
    resolvedBy?: string;
    createdAt: string;
}

export enum RendezVousStatus {
    SCHEDULED = 'SCHEDULED',
    CONFIRMED = 'CONFIRMED',
    COMPLETED = 'COMPLETED',
    CANCELLED = 'CANCELLED',
    NO_SHOW = 'NO_SHOW',
}

export enum RendezVousType {
    PRESENTIEL = 'PRESENTIEL',
    VISIO = 'VISIO',
}

export interface RendezVous {
    id: number;
    patientId: number;
    medecinId: number;
    dateTime: string;
    duration: number;
    status: RendezVousStatus;
    type: RendezVousType;
    reason?: string;
    notes?: string;
    medecin?: {
        id: number;
        userId: number;
        specialization: string;
        user?: {
            firstName: string;
            lastName: string;
            email: string;
        };
    };
    createdAt: string;
    updatedAt: string;
}

export interface Message {
    id: number;
    senderId: number;
    receiverId: number;
    subject?: string;
    content: string;
    isRead: boolean;
    createdAt: string;
}

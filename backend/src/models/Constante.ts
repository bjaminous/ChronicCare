export interface ConstanteDTO {
    id: number;
    patientId: number;
    systolicBP?: number | null;
    diastolicBP?: number | null;
    heartRate?: number | null;
    bloodGlucose?: number | null;
    weight?: number | null;
    temperature?: number | null;
    oxygenSaturation?: number | null;
    notes?: string | null;
    measuredAt: Date;
    createdAt: Date;
}

export interface CreateConstanteDTO {
    patientId: number;
    systolicBP?: number;
    diastolicBP?: number;
    heartRate?: number;
    bloodGlucose?: number;
    weight?: number;
    temperature?: number;
    oxygenSaturation?: number;
    notes?: string;
    measuredAt?: Date;
}

// Health thresholds for alert generation
export const HEALTH_THRESHOLDS = {
    systolicBP: { low: 90, high: 140, critical: 180 },
    diastolicBP: { low: 60, high: 90, critical: 120 },
    heartRate: { low: 60, high: 100, critical: 120 },
    bloodGlucose: { low: 70, high: 130, critical: 200 },
    oxygenSaturation: { low: 95, critical: 90 },
    temperature: { low: 36.0, high: 37.5, critical: 39.0 },
};

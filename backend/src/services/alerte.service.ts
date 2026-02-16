import prisma from '../config/database';
import { AlerteType, AlerteSeverity } from '@prisma/client';
import { CreateAlerteDTO } from '../models/Alerte';
import { HEALTH_THRESHOLDS } from '../models/Constante';

export class AlerteService {
    // Check health constants and generate alerts if needed
    static async checkConstanteAndGenerateAlerts(
        constanteId: number,
        patientId: number,
        constante: {
            systolicBP?: number | null;
            diastolicBP?: number | null;
            heartRate?: number | null;
            bloodGlucose?: number | null;
            oxygenSaturation?: number | null;
            temperature?: number | null;
        }
    ): Promise<void> {
        const alerts: CreateAlerteDTO[] = [];

        // Check Blood Pressure
        if (constante.systolicBP !== null && constante.systolicBP !== undefined) {
            if (constante.systolicBP >= HEALTH_THRESHOLDS.systolicBP.critical) {
                alerts.push({
                    patientId,
                    constanteId,
                    type: AlerteType.HIGH_BLOOD_PRESSURE,
                    severity: AlerteSeverity.CRITICAL,
                    message: `Critical high systolic BP: ${constante.systolicBP} mmHg`,
                });
            } else if (constante.systolicBP >= HEALTH_THRESHOLDS.systolicBP.high) {
                alerts.push({
                    patientId,
                    constanteId,
                    type: AlerteType.HIGH_BLOOD_PRESSURE,
                    severity: AlerteSeverity.HIGH,
                    message: `High systolic BP: ${constante.systolicBP} mmHg`,
                });
            } else if (constante.systolicBP <= HEALTH_THRESHOLDS.systolicBP.low) {
                alerts.push({
                    patientId,
                    constanteId,
                    type: AlerteType.LOW_BLOOD_PRESSURE,
                    severity: AlerteSeverity.MEDIUM,
                    message: `Low systolic BP: ${constante.systolicBP} mmHg`,
                });
            }
        }

        if (constante.diastolicBP !== null && constante.diastolicBP !== undefined) {
            if (constante.diastolicBP >= HEALTH_THRESHOLDS.diastolicBP.critical) {
                alerts.push({
                    patientId,
                    constanteId,
                    type: AlerteType.HIGH_BLOOD_PRESSURE,
                    severity: AlerteSeverity.CRITICAL,
                    message: `Critical high diastolic BP: ${constante.diastolicBP} mmHg`,
                });
            } else if (constante.diastolicBP >= HEALTH_THRESHOLDS.diastolicBP.high) {
                alerts.push({
                    patientId,
                    constanteId,
                    type: AlerteType.HIGH_BLOOD_PRESSURE,
                    severity: AlerteSeverity.HIGH,
                    message: `High diastolic BP: ${constante.diastolicBP} mmHg`,
                });
            } else if (constante.diastolicBP <= HEALTH_THRESHOLDS.diastolicBP.low) {
                alerts.push({
                    patientId,
                    constanteId,
                    type: AlerteType.LOW_BLOOD_PRESSURE,
                    severity: AlerteSeverity.MEDIUM,
                    message: `Low diastolic BP: ${constante.diastolicBP} mmHg`,
                });
            }
        }

        // Check Heart Rate
        if (constante.heartRate !== null && constante.heartRate !== undefined) {
            if (constante.heartRate >= HEALTH_THRESHOLDS.heartRate.critical) {
                alerts.push({
                    patientId,
                    constanteId,
                    type: AlerteType.ABNORMAL_HEART_RATE,
                    severity: AlerteSeverity.CRITICAL,
                    message: `Critical heart rate: ${constante.heartRate} BPM`,
                });
            } else if (
                constante.heartRate >= HEALTH_THRESHOLDS.heartRate.high ||
                constante.heartRate <= HEALTH_THRESHOLDS.heartRate.low
            ) {
                alerts.push({
                    patientId,
                    constanteId,
                    type: AlerteType.ABNORMAL_HEART_RATE,
                    severity: AlerteSeverity.MEDIUM,
                    message: `Abnormal heart rate: ${constante.heartRate} BPM`,
                });
            }
        }

        // Check Blood Glucose
        if (constante.bloodGlucose !== null && constante.bloodGlucose !== undefined) {
            if (constante.bloodGlucose >= HEALTH_THRESHOLDS.bloodGlucose.critical) {
                alerts.push({
                    patientId,
                    constanteId,
                    type: AlerteType.HIGH_GLUCOSE,
                    severity: AlerteSeverity.CRITICAL,
                    message: `Critical high glucose: ${constante.bloodGlucose} mg/dL`,
                });
            } else if (constante.bloodGlucose >= HEALTH_THRESHOLDS.bloodGlucose.high) {
                alerts.push({
                    patientId,
                    constanteId,
                    type: AlerteType.HIGH_GLUCOSE,
                    severity: AlerteSeverity.HIGH,
                    message: `High glucose: ${constante.bloodGlucose} mg/dL`,
                });
            } else if (constante.bloodGlucose <= HEALTH_THRESHOLDS.bloodGlucose.low) {
                alerts.push({
                    patientId,
                    constanteId,
                    type: AlerteType.LOW_GLUCOSE,
                    severity: AlerteSeverity.HIGH,
                    message: `Low glucose: ${constante.bloodGlucose} mg/dL`,
                });
            }
        }

        // Check Oxygen Saturation
        if (constante.oxygenSaturation !== null && constante.oxygenSaturation !== undefined) {
            if (constante.oxygenSaturation <= HEALTH_THRESHOLDS.oxygenSaturation.critical) {
                alerts.push({
                    patientId,
                    constanteId,
                    type: AlerteType.LOW_OXYGEN,
                    severity: AlerteSeverity.CRITICAL,
                    message: `Critical low oxygen: ${constante.oxygenSaturation}%`,
                });
            } else if (constante.oxygenSaturation <= HEALTH_THRESHOLDS.oxygenSaturation.low) {
                alerts.push({
                    patientId,
                    constanteId,
                    type: AlerteType.LOW_OXYGEN,
                    severity: AlerteSeverity.HIGH,
                    message: `Low oxygen saturation: ${constante.oxygenSaturation}%`,
                });
            }
        }

        // Check Temperature
        if (constante.temperature !== null && constante.temperature !== undefined) {
            if (constante.temperature >= HEALTH_THRESHOLDS.temperature.critical) {
                alerts.push({
                    patientId,
                    constanteId,
                    type: AlerteType.OTHER,
                    severity: AlerteSeverity.CRITICAL,
                    message: `Critical high temperature: ${constante.temperature}°C`,
                });
            } else if (
                constante.temperature >= HEALTH_THRESHOLDS.temperature.high ||
                constante.temperature <= HEALTH_THRESHOLDS.temperature.low
            ) {
                alerts.push({
                    patientId,
                    constanteId,
                    type: AlerteType.OTHER,
                    severity: AlerteSeverity.MEDIUM,
                    message: `Abnormal temperature: ${constante.temperature}°C`,
                });
            }
        }

        // Create all alerts
        if (alerts.length > 0) {
            await prisma.alerte.createMany({
                data: alerts,
            });
        }
    }

    // Get alerts for a patient
    static async getPatientAlertes(patientId: number, unresolvedOnly: boolean = false) {
        return await prisma.alerte.findMany({
            where: {
                patientId,
                ...(unresolvedOnly ? { isResolved: false } : {}),
            },
            orderBy: {
                createdAt: 'desc',
            },
            include: {
                constante: true,
            },
        });
    }

    // Get alerts for a medecin's patients
    static async getMedecinAlertes(medecinId: number, unresolvedOnly: boolean = false) {
        return await prisma.alerte.findMany({
            where: {
                patient: {
                    assignedMedecinId: medecinId,
                },
                ...(unresolvedOnly ? { isResolved: false } : {}),
            },
            orderBy: [{ severity: 'desc' }, { createdAt: 'desc' }],
            include: {
                patient: {
                    include: {
                        user: {
                            select: {
                                firstName: true,
                                lastName: true,
                                email: true,
                            },
                        },
                    },
                },
                constante: true,
            },
        });
    }

    // Resolve an alert
    static async resolveAlerte(alerteId: number, resolvedBy: string) {
        return await prisma.alerte.update({
            where: { id: alerteId },
            data: {
                isResolved: true,
                resolvedAt: new Date(),
                resolvedBy,
            },
        });
    }
}

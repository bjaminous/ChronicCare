export interface PatientDTO {
    id: number;
    userId: number;
    dateOfBirth: Date;
    bloodType?: string | null;
    chronicDiseases?: string | null;
    allergies?: string | null;
    emergencyContact?: string | null;
    assignedMedecinId?: number | null;
}

export interface CreatePatientDTO {
    userId: number;
    dateOfBirth: Date;
    bloodType?: string;
    chronicDiseases?: string;
    allergies?: string;
    emergencyContact?: string;
    assignedMedecinId?: number;
}

export interface UpdatePatientDTO {
    dateOfBirth?: Date;
    bloodType?: string;
    chronicDiseases?: string;
    allergies?: string;
    emergencyContact?: string;
    assignedMedecinId?: number;
}

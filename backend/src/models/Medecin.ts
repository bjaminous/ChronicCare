export interface MedecinDTO {
    id: number;
    userId: number;
    specialization: string;
    licenseNumber: string;
    yearsOfExperience?: number | null;
}

export interface CreateMedecinDTO {
    userId: number;
    specialization: string;
    licenseNumber: string;
    yearsOfExperience?: number;
}

export interface UpdateMedecinDTO {
    specialization?: string;
    licenseNumber?: string;
    yearsOfExperience?: number;
}

import api from './api';
import { Constante, CreateConstanteData } from '../types/constante.types';

export const constanteService = {
    // Get all constants with filters
    async getConstantes(params?: {
        patientId?: number;
        startDate?: string;
        endDate?: string;
        limit?: number;
    }): Promise<Constante[]> {
        const response = await api.get('/constantes', { params });
        return response.data;
    },

    // Get patient's constants
    async getPatientConstantes(params?: {
        startDate?: string;
        endDate?: string;
        limit?: number;
    }): Promise<Constante[]> {
        const response = await api.get('/patients/constantes', { params });
        return response.data;
    },

    // Create new constant
    async createConstante(data: CreateConstanteData): Promise<Constante> {
        const response = await api.post('/patients/constantes', data);
        return response.data;
    },

    // Get single constant by ID
    async getConstanteById(id: number): Promise<Constante> {
        const response = await api.get(`/constantes/${id}`);
        return response.data;
    },

    // Update constant
    async updateConstante(id: number, data: Partial<CreateConstanteData>): Promise<Constante> {
        const response = await api.put(`/constantes/${id}`, data);
        return response.data;
    },

    // Delete constant
    async deleteConstante(id: number): Promise<void> {
        await api.delete(`/constantes/${id}`);
    },
};

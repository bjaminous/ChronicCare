import api from './api';
import { RendezVous } from '../types/constante.types';

export const rendezVousService = {
    // Get patient's appointments
    async getPatientRendezVous(): Promise<RendezVous[]> {
        const response = await api.get('/patients/rendez-vous');
        return response.data;
    },

    // Create a new appointment
    async createRendezVous(data: {
        medecinId: number;
        dateTime: string;
        duration: number;
        reason?: string;
    }): Promise<RendezVous> {
        const response = await api.post('/patients/rendez-vous', data);
        return response.data;
    },

    // Cancel an appointment
    async cancelRendezVous(id: number): Promise<void> {
        await api.delete(`/patients/rendez-vous/${id}`);
    },

    // Get available doctors (for appointment booking)
    async getAvailableDoctors(): Promise<any[]> {
        const response = await api.get('/medecins');
        return response.data;
    },

    // Get available slots for the assigned doctor
    async getAvailableSlots(): Promise<any[]> {
        const response = await api.get('/patients/availabilities');
        return response.data;
    },

    // Book a specific slot
    async bookSlot(slotId: number, reason?: string, type: 'PRESENTIEL' | 'VISIO' = 'PRESENTIEL'): Promise<RendezVous> {
        const response = await api.post(`/patients/rendez-vous/${slotId}/book`, { reason, type });
        return response.data;
    }
};

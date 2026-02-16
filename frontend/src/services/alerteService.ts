import api from './api';
import { Alerte } from '../types/constante.types';

export const alerteService = {
    // Get medecin's alerts
    async getMedecinAlertes(unresolvedOnly: boolean = true): Promise<Alerte[]> {
        const response = await api.get('/medecins/alertes', {
            params: { unresolvedOnly },
        });
        return response.data;
    },

    // Update alert (resolve)
    async updateAlerte(id: number, data: { isResolved: boolean }): Promise<Alerte> {
        const response = await api.put(`/medecins/alertes/${id}`, data);
        return response.data;
    },

    // Resolve alert
    async resolveAlerte(id: number): Promise<Alerte> {
        return this.updateAlerte(id, { isResolved: true });
    },
};

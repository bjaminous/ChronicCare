import api from './api';
import { Ordonnance, Medicament } from '../types/ordonnance.types';

export const ordonnanceService = {
  // Créer une ordonnance (Médecin)
  createOrdonnance: async (data: { patientId: number; medicaments: Medicament[]; instructions?: string }) => {
    const response = await api.post<Ordonnance>('/ordonnances', data);
    return response.data;
  },

  // Obtenir les ordonnances d'un patient
  getOrdonnancesByPatient: async (patientId: number) => {
    const response = await api.get<Ordonnance[]>(`/ordonnances/patient/${patientId}`);
    return response.data;
  },

  // Obtenir ses propres ordonnances (Patient)
  getMyOrdonnances: async () => {
    const response = await api.get<Ordonnance[]>('/ordonnances/mes-ordonnances');
    return response.data;
  },

  // Obtenir les détails d'une ordonnance
  getOrdonnanceById: async (id: number) => {
    const response = await api.get<Ordonnance>(`/ordonnances/${id}`);
    return response.data;
  }
};

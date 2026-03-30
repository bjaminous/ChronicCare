
export interface Medicament {
  nom: string;
  posologie: string;
  duree: string;
}

export interface Ordonnance {
  id: number;
  patientId: number;
  medecinId: number;
  date: string;
  medicaments: Medicament[];
  instructions?: string;
  createdAt: string;
  
  patient?: {
    user: {
      firstName: string;
      lastName: string;
      email: string;
      phone?: string;
      address?: string;
      dateOfBirth?: string;
    };
  };
  medecin?: {
    user: {
      firstName: string;
      lastName: string;
      email: string;
      phone?: string;
    };
  };
}

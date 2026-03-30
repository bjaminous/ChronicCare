import { Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

// Créer une ordonnance (Médecin uniquement)
export const createOrdonnance = async (req: Request, res: Response) => {
  try {
    const { patientId, medicaments, instructions } = req.body;
    
    // Validation basique
    if (!patientId || !medicaments || !Array.isArray(medicaments) || medicaments.length === 0) {
      return res.status(400).json({ message: 'L\'ID du patient et au moins un médicament sont requis' });
    }

    // Vérifier si l'utilisateur est un médecin
    if (req.user?.role !== 'MEDECIN') {
      return res.status(403).json({ message: 'Accès refusé. Seuls les médecins peuvent créer des ordonnances' });
    }

    // Récupérer l'ID du médecin
    const medecin = await prisma.medecin.findUnique({
      where: { userId: (req.user as any).userId }
    });

    if (!medecin) {
      return res.status(404).json({ message: 'Profil médecin non trouvé' });
    }

    const ordonnance = await prisma.ordonnance.create({
      data: {
        patientId: Number(patientId),
        medecinId: medecin.id,
        medicaments,
        instructions
      },
      include: {
        medecin: {
          include: { user: { select: { firstName: true, lastName: true, email: true } } }
        },
        patient: {
          include: { user: { select: { firstName: true, lastName: true, email: true } } }
        }
      }
    });

    return res.status(201).json(ordonnance);
  } catch (error) {
    console.error('Erreur lors de la création de l\'ordonnance:', error);
    return res.status(500).json({ message: 'Erreur lors de la création de l\'ordonnance', error });
  }
};

// Obtenir toutes les ordonnances d'un patient
export const getOrdonnancesByPatient = async (req: Request, res: Response) => {
  try {
    const { patientId } = req.params;

    const ordonnances = await prisma.ordonnance.findMany({
      where: { patientId: Number(patientId) },
      include: {
        medecin: {
          include: {
            user: { select: { firstName: true, lastName: true, email: true, phone: true } }
          }
        },
        patient: {
          include: {
            user: { select: { firstName: true, lastName: true, email: true } }
          }
        }
      },
      orderBy: { date: 'desc' }
    });

    return res.status(200).json(ordonnances);
  } catch (error) {
    console.error('Erreur lors de la récupération des ordonnances:', error);
    return res.status(500).json({ message: 'Erreur lors de la récupération des ordonnances', error });
  }
};

// Obtenir les détails d'une ordonnance
export const getOrdonnanceById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    const ordonnance = await prisma.ordonnance.findUnique({
      where: { id: Number(id) },
      include: {
        medecin: {
          include: {
            user: { select: { firstName: true, lastName: true, email: true, phone: true } }
          }
        },
        patient: {
          include: {
            user: { select: { firstName: true, lastName: true, email: true, phone: true, address: true } }
          }
        }
      }
    });

    if (!ordonnance) {
      return res.status(404).json({ message: 'Ordonnance non trouvée' });
    }
    
    return res.status(200).json(ordonnance);
  } catch (error) {
    console.error('Erreur lors de la récupération de l\'ordonnance:', error);
    return res.status(500).json({ message: 'Erreur lors de la récupération de l\'ordonnance', error });
  }
};

// Obtenir ses propres ordonnances (Patient uniquement)
export const getMyOrdonnances = async (req: Request, res: Response) => {
  try {
    const userId = (req.user as any)?.userId;
    if (!userId) {
      return res.status(401).json({ message: 'Non authentifié' });
    }

    const patient = await prisma.patient.findUnique({
      where: { userId }
    });

    if (!patient) {
      return res.status(404).json({ message: 'Profil patient non trouvé' });
    }

    const ordonnances = await prisma.ordonnance.findMany({
      where: { patientId: patient.id },
      include: {
        medecin: {
          include: {
            user: { select: { firstName: true, lastName: true, email: true, phone: true } }
          }
        },
        patient: {
          include: {
            user: { select: { firstName: true, lastName: true, email: true } }
          }
        }
      },
      orderBy: { date: 'desc' }
    });

    return res.status(200).json(ordonnances);
  } catch (error) {
    console.error('Erreur lors de la récupération de ses ordonnances:', error);
    return res.status(500).json({ message: 'Erreur', error });
  }
};

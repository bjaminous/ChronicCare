import { Router } from 'express';
import { 
  createOrdonnance, 
  getOrdonnancesByPatient, 
  getOrdonnanceById,
  getMyOrdonnances 
} from '../controllers/ordonnance.controller';
import { authMiddleware } from '../middlewares/auth.middleware';
import { requireMedecin, requirePatient } from '../middlewares/role.middleware';

const router = Router();

// Toutes les routes nécessitent d'être authentifié
router.use(authMiddleware);

// Créer une ordonnance (Médecin uniquement)
router.post('/', requireMedecin, createOrdonnance);

// Obtenir ses propres ordonnances (Patient uniquement)
router.get('/mes-ordonnances', requirePatient, getMyOrdonnances);

// Obtenir toutes les ordonnances d'un patient
router.get('/patient/:patientId', getOrdonnancesByPatient);

// Obtenir les détails d'une ordonnance spécifique
router.get('/:id', getOrdonnanceById);

export default router;

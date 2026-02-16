import { Router } from 'express';
import { MedecinController } from '../controllers/medecin.controller';
import { authMiddleware } from '../middlewares/auth.middleware';
import { requireMedecin } from '../middlewares/role.middleware';

const router = Router();

// All medecin routes require authentication and medecin role
router.use(authMiddleware);
router.use(requireMedecin);

router.get('/dashboard', MedecinController.getDashboard);
router.get('/patients', MedecinController.getPatients);
router.get('/patients/:id', MedecinController.getPatientDetail);
router.get('/alertes', MedecinController.getAlertes);
router.put('/alertes/:id', MedecinController.updateAlerte);
router.get('/agenda', MedecinController.getAgenda);
router.put('/rendez-vous/:id', MedecinController.updateRendezVous);
router.get('/disponibilites', MedecinController.getDisponibilites);
router.post('/disponibilites', MedecinController.addDisponibilite);
router.delete('/disponibilites/:id', MedecinController.deleteDisponibilite);

export default router;

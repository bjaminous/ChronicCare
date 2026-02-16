import { Router } from 'express';
import { PatientController } from '../controllers/patient.controller';
import { authMiddleware } from '../middlewares/auth.middleware';
import { requirePatient } from '../middlewares/role.middleware';

const router = Router();

// All patient routes require authentication and patient role
router.use(authMiddleware);
router.use(requirePatient);

router.get('/dashboard', PatientController.getDashboard);
router.get('/constantes', PatientController.getConstantes);
router.post('/constantes', PatientController.addConstante);
router.get('/messages', PatientController.getMessages);
router.post('/messages', PatientController.sendMessage);
router.get('/rendez-vous', PatientController.getRendezVous);
router.get('/availabilities', PatientController.getAvailableSlots);
router.post('/rendez-vous/:slotId/book', PatientController.bookRendezVous);

export default router;

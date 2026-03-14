/**
 * medicalTerms.ts
 * Routes for the medical glossary.
 */
import { Router } from 'express';
import { MedicalTermController } from '../controllers/medicalTermController';
import { authMiddleware } from '../middlewares/auth.middleware';

const router = Router();

// Publicly readable for all authenticated users
router.use(authMiddleware);

router.get('/', MedicalTermController.getAll);
router.get('/:id', MedicalTermController.getById);
router.get('/search/:query', MedicalTermController.search);

// Admin-only protected route would be added here
// router.post('/', requireAdmin, MedicalTermController.create);

export default router;

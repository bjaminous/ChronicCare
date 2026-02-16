import { Router } from 'express';
import { ConstanteController } from '../controllers/constante.controller';
import { authMiddleware } from '../middlewares/auth.middleware';

const router = Router();

// All constante routes require authentication
router.use(authMiddleware);

router.get('/', ConstanteController.getConstantes);
router.get('/:id', ConstanteController.getConstanteById);
router.post('/', ConstanteController.createConstante);
router.put('/:id', ConstanteController.updateConstante);
router.delete('/:id', ConstanteController.deleteConstante);

export default router;

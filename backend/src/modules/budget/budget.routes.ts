import { Router } from 'express';
import { setBudget, getBudgets, removeBudget } from './budget.controller';
import { authenticateToken } from '../../middlewares/auth.middleware';

const router = Router();
router.use(authenticateToken);

router.post('/', setBudget);
router.get('/', getBudgets);
router.delete('/:id', removeBudget);

export default router;

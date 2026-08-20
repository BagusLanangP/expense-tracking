import { Router } from 'express';
import { createTransaction, getTransactions } from './transaction.controller';
import { authenticateToken } from '../../middlewares/auth.middleware';

const router = Router();

router.use(authenticateToken); // Proteksi seluruh route di bawah ini

router.get('/', getTransactions);
router.post('/', createTransaction);

export default router;
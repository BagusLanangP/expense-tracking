import { Router } from 'express';
import { createTransaction, getTransactionById, getTransactions, updateTransaction, deleteTransaction, getTransactionSummary } from './transaction.controller';
import { authenticateToken } from '../../middlewares/auth.middleware';

const router = Router();

router.use(authenticateToken); // Proteksi seluruh route di bawah ini

router.get('/', getTransactions);
router.post('/', createTransaction);
router.get('/summary', getTransactionSummary);
router.get('/:id', getTransactionById);
router.put('/:id', updateTransaction);
router.delete('/:id', deleteTransaction);


export default router;
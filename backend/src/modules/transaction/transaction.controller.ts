import { Request, Response } from 'express';
import { validateTransactionInput } from './transaction.validation';
import * as transactionService from './transaction.service';
import { AuthenticatedRequest } from '../../middlewares/auth.middleware';

export const createTransaction = async (req: Request, res: Response) => {
  try {
    const userId = (req as AuthenticatedRequest).user?.userId;
    if (!userId) {
      return res.status(401).json({ success: false, message: 'Akses ditolak. User ID tidak ditemukan.' });
    }

    // 1. Jalankan Validasi terlebih dahulu
    const errorMsg = validateTransactionInput(req.body);
    if (errorMsg) {
      return res.status(400).json({ success: false, message: errorMsg });
    }

    // 2. Simpan transaksi baru untuk user yang terautentikasi
    const savedTransaction = await transactionService.createNewTransaction(userId, req.body);

    // 3. Kembalikan respons sukses ke client
    return res.status(201).json({
      success: true,
      message: 'Transaksi berhasil disimpan ke database!',
      data: savedTransaction,
    });
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const getTransactions = async (req: Request, res: Response) => {
  try {
    const userId = (req as AuthenticatedRequest).user?.userId;
    if (!userId) {
      return res.status(401).json({ success: false, message: 'Akses ditolak. User ID tidak ditemukan.' });
    }

    const transactions = await transactionService.getAllTransactionsFromDb(userId);
    return res.status(200).json({ success: true, data: transactions });
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
};
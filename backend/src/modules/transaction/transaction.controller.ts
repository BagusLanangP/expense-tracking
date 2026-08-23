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
    if (!userId) return res.status(401).json({ success: false, message: 'Akses ditolak.' });

    const result = await transactionService.getAllTransactionsFromDb(userId, req.query);
    return res.status(200).json({
      success: true,
      data: result.transactions,
      pagination: result.pagination,
    });
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
};


export const getTransactionById = async (req: Request, res: Response) => {
  try {
    const userId = (req as AuthenticatedRequest).user?.userId;
    if (!userId) {
      return res.status(401).json({ success: false, message: 'Akses ditolak. User ID tidak ditemukan.' });
    }

    const id = req.params.id as string;
    const transaction = await transactionService.getTransactionByIdFromDb(userId, id);
    
    if (!transaction) {
      return res.status(404).json({ success: false, message: 'Transaksi tidak ditemukan.' });
    }

    return res.status(200).json({ success: true, data: transaction });
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const updateTransaction = async (req: Request, res: Response) => {
  try {
    const userId = (req as AuthenticatedRequest).user?.userId;
    if (!userId) {
      return res.status(401).json({ success: false, message: 'Akses ditolak. User ID tidak ditemukan.' });
    }

    const id = req.params.id as string;
    const updatedTransaction = await transactionService.updateTransactionInDb(userId, id, req.body);
    
    if (!updatedTransaction) {
      return res.status(404).json({ success: false, message: 'Transaksi tidak ditemukan atau bukan milik Anda.' });
    }

    return res.status(200).json({
      success: true,
      message: 'Transaksi berhasil diperbarui.',
      data: updatedTransaction,
    });
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const deleteTransaction = async (req: Request, res: Response) => {
  try {
    const userId = (req as AuthenticatedRequest).user?.userId;
    if (!userId) {
      return res.status(401).json({ success: false, message: 'Akses ditolak. User ID tidak ditemukan.' });
    }

    const id = req.params.id as string;
    const deletedTransaction = await transactionService.deleteTransactionFromDb(userId, id);
    
    if (!deletedTransaction) {
      return res.status(404).json({ success: false, message: 'Transaksi tidak ditemukan atau bukan milik Anda.' });
    }

    return res.status(200).json({
      success: true,
      message: 'Transaksi berhasil dihapus.',
    });
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const getTransactionSummary = async (req: Request, res: Response) => {
  try {
    const userId = (req as AuthenticatedRequest).user?.userId;
    if (!userId) return res.status(401).json({ success: false, message: 'Akses ditolak.' });

    const summary = await transactionService.getTransactionSummaryFromDb(userId, req.query);
    return res.status(200).json({ success: true, data: summary });
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

import { Request, Response } from 'express';
import { validateSetBudgetInput } from './budget.validation';
import * as budgetService from './budget.service';
import { AuthenticatedRequest } from '../../middlewares/auth.middleware';

export const setBudget = async (req: Request, res: Response) => {
  try {
    const userId = (req as AuthenticatedRequest).user?.userId;
    if (!userId) return res.status(401).json({ success: false, message: 'Akses ditolak.' });
    const errorMsg = validateSetBudgetInput(req.body);
    if (errorMsg) return res.status(400).json({ success: false, message: errorMsg });
    const budget = await budgetService.upsertBudgetInDb(userId, req.body);
    return res.status(201).json({ success: true, message: 'Budget berhasil disimpan.', data: budget });
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const getBudgets = async (req: Request, res: Response) => {
  try {
    const userId = (req as AuthenticatedRequest).user?.userId;
    if (!userId) return res.status(401).json({ success: false, message: 'Akses ditolak.' });
    const month = req.query.month ? Number(req.query.month) : undefined;
    const year = req.query.year ? Number(req.query.year) : undefined;
    const budgets = await budgetService.getUserBudgetsWithStatusFromDb(userId, month, year);
    return res.status(200).json({ success: true, data: budgets });
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const removeBudget = async (req: Request, res: Response) => {
  try {
    const userId = (req as AuthenticatedRequest).user?.userId;
    if (!userId) return res.status(401).json({ success: false, message: 'Akses ditolak.' });
    const id = req.params.id as string;
    const deleted = await budgetService.deleteBudgetFromDb(userId, id);
    if (!deleted) return res.status(404).json({ success: false, message: 'Budget tidak ditemukan.' });
    return res.status(200).json({ success: true, message: 'Budget berhasil dihapus.' });
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
};
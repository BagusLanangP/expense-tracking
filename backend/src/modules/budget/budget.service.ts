import { PrismaClient } from '@prisma/client';
import { SetBudgetDTO } from './budget.validation';

const prisma = new PrismaClient();

export const upsertBudgetInDb = async (userId: string, data: SetBudgetDTO) => {
  const now = new Date();
  const month = Number(data.month) || (now.getMonth() + 1);
  const year = Number(data.year) || now.getFullYear();
  return await prisma.budget.upsert({
    where: {
      userId_category_month_year: {
        userId,
        category: data.category,
        month,
        year,
      },
    },
    update: {
      limitAmount: data.limitAmount,
    },
    create: {
      userId,
      category: data.category,
      limitAmount: data.limitAmount,
      month,
      year,
    },
  });
};

export const getUserBudgetsWithStatusFromDb = async (userId: string, monthParam?: number, yearParam?: number) => {
  const now = new Date();
  const month = Number(monthParam) || (now.getMonth() + 1);
  const year = Number(yearParam) || now.getFullYear();
  const startDate = `${year}-${String(month).padStart(2, '0')}-01`;
  const lastDay = new Date(year, month, 0).getDate();
  const endDate = `${year}-${String(month).padStart(2, '0')}-${String(lastDay).padStart(2, '0')}`;
  const [budgets, transactions] = await Promise.all([
    prisma.budget.findMany({
      where: { userId, month, year },
    }),
    prisma.transaction.findMany({
      where: {
        userId,
        type: 'EXPENSE',
        date: { gte: startDate, lte: endDate },
      },
    }),
  ]);
  const categorySpent: Record<string, number> = {};
  transactions.forEach((tx) => {
    categorySpent[tx.category] = (categorySpent[tx.category] || 0) + tx.amount;
  });
  const result = budgets.map((b) => {
    const currentSpent = categorySpent[b.category] || 0;
    const remaining = b.limitAmount - currentSpent;
    const percentage = Number(((currentSpent / b.limitAmount) * 100).toFixed(2));
    let status: 'NORMAL' | 'WARNING' | 'EXCEEDED' = 'NORMAL';
    if (percentage >= 100) {
      status = 'EXCEEDED';
    } else if (percentage >= 80) {
      status = 'WARNING';
    }
    return {
      id: b.id,
      category: b.category,
      limitAmount: b.limitAmount,
      currentSpent,
      remaining,
      percentage,
      status,
      month: b.month,
      year: b.year,
    };
  });
  return result;
};


export const deleteBudgetFromDb = async (userId: string, id: string) => {
  const existing = await prisma.budget.findFirst({ where: { id, userId } });
  if (!existing) return null;
  return await prisma.budget.delete({ where: { id } });
};
import { PrismaClient } from '@prisma/client';
import { CreateTransactionDTO, UpdateTransactionDTO, TransactionQueryDTO, SummaryQueryDTO } from './transaction.validation';

const prisma = new PrismaClient();

export const createNewTransaction = async (userId: string, data: CreateTransactionDTO) => {
  return await prisma.transaction.create({
    data: {
      title: data.title,
      amount: data.amount,
      type: data.type,
      category: data.category,
      date: data.date || new Date().toISOString().split('T')[0],
      userId: userId,
    },
  });
};

export const getAllTransactionsFromDb = async (userId: string, query: TransactionQueryDTO) => {
  const page = Number(query.page) || 1;
  const limit = Number(query.limit) || 10;
  const skip = (page - 1) * limit;

  const whereClause: any = { userId };

  if (query.search) {
    whereClause.title = { contains: query.search };
  }
  if (query.type) {
    whereClause.type = query.type;
  }
  if (query.category) {
    whereClause.category = query.category;
  }
  if (query.startDate || query.endDate) {
    whereClause.date = {};
    if (query.startDate) whereClause.date.gte = query.startDate;
    if (query.endDate) whereClause.date.lte = query.endDate;
  }

  const [transactions, total] = await Promise.all([
    prisma.transaction.findMany({
      where: whereClause,
      orderBy: { createdAt: 'desc' },
      skip,
      take: limit,
    }),
    prisma.transaction.count({ where: whereClause }),
  ]);

  return {
    transactions,
    pagination: {
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    },
  };
};


export const getTransactionByIdFromDb = async (userId: string, id: string) => {
  return await prisma.transaction.findFirst({
    where: { id, userId },
  });
};

export const updateTransactionInDb = async (userId: string, id: string, data: UpdateTransactionDTO) => {
  const existing = await getTransactionByIdFromDb(userId, id);
  if (!existing) return null;
  return await prisma.transaction.update({
    where: { id },
    data,
  });
};

export const deleteTransactionFromDb = async (userId: string, id: string) => {
  const existing = await getTransactionByIdFromDb(userId, id);
  if (!existing) return null;
  return await prisma.transaction.delete({
    where: { id },
  });
};


export const getTransactionSummaryFromDb = async (userId: string, query: SummaryQueryDTO) => {
  const now = new Date();
  const month = Number(query.month) || (now.getMonth() + 1);
  const year = Number(query.year) || now.getFullYear();

  // Format tanggal awal dan akhir bulan (YYYY-MM-DD)
  const startDate = `${year}-${String(month).padStart(2, '0')}-01`;
  const lastDay = new Date(year, month, 0).getDate();
  const endDate = `${year}-${String(month).padStart(2, '0')}-${String(lastDay).padStart(2, '0')}`;

  const transactions = await prisma.transaction.findMany({
    where: {
      userId,
      date: {
        gte: startDate,
        lte: endDate,
      },
    },
  });

  let totalIncome = 0;
  let totalExpense = 0;
  const categoryTotals: Record<string, number> = {};

  transactions.forEach((tx) => {
    if (tx.type === 'INCOME') {
      totalIncome += tx.amount;
    } else if (tx.type === 'EXPENSE') {
      totalExpense += tx.amount;
      categoryTotals[tx.category] = (categoryTotals[tx.category] || 0) + tx.amount;
    }
  });

  const categoryBreakdown = Object.keys(categoryTotals).map((cat) => {
    const totalAmount = categoryTotals[cat] || 0;
    const percentage = totalExpense > 0 
      ? Number(((totalAmount / totalExpense) * 100).toFixed(2))
      : 0;
    return {
      category: cat,
      totalAmount,
      percentage,
    };
  });

  return {
    period: { month, year },
    overview: {
      totalIncome,
      totalExpense,
      netBalance: totalIncome - totalExpense,
    },
    categoryBreakdown,
  };
};



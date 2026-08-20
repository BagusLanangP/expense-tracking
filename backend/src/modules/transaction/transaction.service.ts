import { PrismaClient } from '@prisma/client';
import { CreateTransactionDTO, UpdateTransactionDTO, TransactionQueryDTO } from './transaction.validation';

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


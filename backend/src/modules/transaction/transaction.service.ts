import { PrismaClient } from '@prisma/client';
import { CreateTransactionDTO } from './transaction.validation';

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


// Fungsi tambahan untuk mengambil data nanti
export const getAllTransactionsFromDb = async (userId: string) => {
  return await prisma.transaction.findMany({
    where: { userId },
    orderBy: { createdAt: 'desc' },
  });
};

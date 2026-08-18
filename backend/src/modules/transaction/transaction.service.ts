import { PrismaClient } from '@prisma/client';
import { CreateTransactionDTO } from './transaction.validation';

const prisma = new PrismaClient();

export const createNewTransaction = async (data: CreateTransactionDTO) => {
  // Menggunakan Prisma untuk menyimpan data ke database SQLite
  const newTransaction = await prisma.transaction.create({
    data: {
      title: data.title,
      amount: data.amount,
      type: data.type,
      category: data.category,
      date: data.date || new Date().toISOString().split('T')[0], // Default tanggal hari ini
    },
  });

  return newTransaction;
};

// Fungsi tambahan untuk mengambil data nanti
export const getAllTransactionsFromDb = async () => {
  return await prisma.transaction.findMany({
    orderBy: { createdAt: 'desc' }, // Urutkan dari yang paling baru dibuat
  });
};
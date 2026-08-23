import { createNewTransaction } from '../transaction.service';
import { PrismaClient } from '@prisma/client';

// Mock PrismaClient
jest.mock('@prisma/client', () => {
  const mPrismaClient = {
    transaction: {
      create: jest.fn(),
    },
  };
  return { PrismaClient: jest.fn(() => mPrismaClient) };
});

describe('Transaction Service Unit Tests', () => {
  it('createNewTransaction harus membuat transaksi dengan data yang sesuai', async () => {
    const prisma = new PrismaClient();
    const mockCreatedTx = {
      id: 'tx-123',
      title: 'Makan Siang',
      amount: 25000,
      type: 'EXPENSE',
      category: 'Makanan',
      date: '2026-08-20',
      userId: 'user-123',
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    // Tentukan return value palsu
    (prisma.transaction.create as jest.Mock).mockResolvedValue(mockCreatedTx);

    const result = await createNewTransaction('user-123', {
      title: 'Makan Siang',
      amount: 25000,
      type: 'EXPENSE',
      category: 'Makanan',
    });

    expect(result).toEqual(mockCreatedTx);
  });
});

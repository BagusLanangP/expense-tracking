// Contoh validasi sederhana menggunakan TypeScript murni
export interface CreateTransactionDTO {
  title: string;
  amount: number;
  type: 'INCOME' | 'EXPENSE';
  category: string;
  date?: string;
}

export interface SummaryQueryDTO {
  month?: number;
  year?: number;
}



export const validateTransactionInput = (data: any) => {
  if (!data.title || typeof data.title !== 'string') {
    return "Judul transaksi wajib diisi dan harus berupa teks.";
  }
  if (!data.amount || typeof data.amount !== 'number' || data.amount <= 0) {
    return "Nominal (amount) wajib diisi dan harus angka di atas 0.";
  }
  if (!data.type || (data.type !== 'INCOME' && data.type !== 'EXPENSE')) {
    return "Tipe transaksi harus 'INCOME' atau 'EXPENSE'.";
  }
  if (!data.category || typeof data.category !== 'string') {
    return "Kategori wajib diisi.";
  }
  return null; // Jika lolos semua, return null (tidak ada error)
};

export interface UpdateTransactionDTO {
  title?: string;
  amount?: number;
  type?: 'INCOME' | 'EXPENSE';
  category?: string;
  date?: string;
}

export interface TransactionQueryDTO {
  page?: number;
  limit?: number;
  search?: string;
  type?: 'INCOME' | 'EXPENSE';
  category?: string;
  startDate?: string;
  endDate?: string;
}

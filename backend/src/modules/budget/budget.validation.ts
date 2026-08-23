export interface SetBudgetDTO {
  category: string;
  limitAmount: number;
  month?: number;
  year?: number;
}

export const validateSetBudgetInput = (data: any): string | null => {
  if (!data.category || typeof data.category !== 'string') {
    return 'Kategori wajib diisi.';
  }
  if (!data.limitAmount || typeof data.limitAmount !== 'number' || data.limitAmount <= 0) {
    return 'Batas limit (limitAmount) harus angka di atas 0.';
  }
  return null;
};
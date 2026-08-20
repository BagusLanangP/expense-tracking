export interface CreateUserDTO {
  name: string;
  email: string;
  password: string;
}

export interface LoginDTO {
  email: string;
  password: string;
}

export const validateRegisterInput = (data: any): string | null => {
  // 1. Validasi Nama
  if (!data.name || typeof data.name !== 'string' || data.name.trim() === '') {
    return "Nama wajib diisi dan harus berupa teks.";
  }

  // 2. Validasi Email
  if (!data.email || typeof data.email !== 'string') {
    return "Email wajib diisi.";
  }
  // Format sederhana pengecekan email menggunakan regex
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(data.email)) {
    return "Format email tidak valid.";
  }

  // 3. Validasi Password (minimal 6 karakter)
  if (!data.password || typeof data.password !== 'string' || data.password.length < 6) {
    return "Password wajib diisi dan minimal harus 6 karakter.";
  }

  return null; // Lolos semua validasi
};

export const validateLoginInput = (data: any): string | null => {
  if (!data.email || typeof data.email !== 'string') {
    return "Email wajib diisi.";
  }
  if (!data.password || typeof data.password !== 'string') {
    return "Password wajib diisi.";
  }
  return null;
};
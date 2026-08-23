import { validateRegisterInput, validateLoginInput } from '../auth.validation';

describe('Auth Validation Unit Tests', () => {
  describe('validateRegisterInput', () => {
    it('harus mengembalikan null jika input valid', () => {
      const input = {
        name: 'Budi Santoso',
        email: 'budi@example.com',
        password: 'password123',
      };
      const result = validateRegisterInput(input);
      expect(result).toBeNull();
    });

    it('harus mengembalikan pesan error jika nama kosong', () => {
      const input = { name: '', email: 'budi@example.com', password: 'password123' };
      const result = validateRegisterInput(input);
      expect(result).toBe('Nama wajib diisi dan harus berupa teks.');
    });

    it('harus mengembalikan pesan error jika format email tidak valid', () => {
      const input = { name: 'Budi', email: 'budi-tanpa-atsign', password: 'password123' };
      const result = validateRegisterInput(input);
      expect(result).toBe('Format email tidak valid.');
    });

    it('harus mengembalikan pesan error jika password kurang dari 6 karakter', () => {
      const input = { name: 'Budi', email: 'budi@example.com', password: '123' };
      const result = validateRegisterInput(input);
      expect(result).toBe('Password wajib diisi dan minimal harus 6 karakter.');
    });
  });

  describe('validateLoginInput', () => {
    it('harus mengembalikan null jika input login valid', () => {
      const input = { email: 'budi@example.com', password: 'password123' };
      const result = validateLoginInput(input);
      expect(result).toBeNull();
    });
  });
});

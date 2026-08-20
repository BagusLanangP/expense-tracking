import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { CreateUserDTO, LoginDTO } from './auth.validation';

const prisma = new PrismaClient();
const JWT_SECRET = process.env.JWT_SECRET || 'rahasia-super-aman'; 

export const RegisterUser = async (data: CreateUserDTO) => {
  // 1. Cek apakah email sudah terdaftar
  const existingUser = await prisma.user.findUnique({
    where: { email: data.email },
  });

  if (existingUser) {
    throw new Error("Email sudah terdaftar.");
  }

  // 2. Hash password sebelum disimpan demi keamanan
  const hashedPassword = await bcrypt.hash(data.password, 10);

  // 3. Simpan user ke database
  const newUser = await prisma.user.create({
    data: {
      name: data.name,
      email: data.email,
      password: hashedPassword,
    },
  });

  // 4. Kembalikan data user tanpa menyertakan password
  const { password, ...userWithoutPassword } = newUser;
  return userWithoutPassword;
};

export const LoginUser = async (data: LoginDTO) => {
  // 1. Cari user berdasarkan email
  const user = await prisma.user.findUnique({
    where: { email: data.email },
  });

  if (!user) {
    throw new Error("Email atau password salah.");
  }

  // 2. Cocokkan password yang dikirim dengan password ter-hash di database
  const isPasswordValid = await bcrypt.compare(data.password, user.password);
  if (!isPasswordValid) {
    throw new Error("Email atau password salah.");
  }

  // 3. Buat token JWT (berlaku 1 hari)
  const token = jwt.sign(
    { userId: user.id, email: user.email },
    JWT_SECRET,
    { expiresIn: '1d' }
  );

  return {
    token,
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
    }
  };
};

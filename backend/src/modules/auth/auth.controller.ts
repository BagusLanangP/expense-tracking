import { Request, Response } from 'express';
import { validateRegisterInput, validateLoginInput } from './auth.validation';
import * as authService from './auth.service'; 

export const register = async (req: Request, res: Response) => {
  try {
    const errorMsg = validateRegisterInput(req.body);
    if (errorMsg) {
      return res.status(400).json({ success: false, message: errorMsg });
    }

    const savedUser = await authService.RegisterUser(req.body);

    return res.status(201).json({
      success: true,
      message: 'User berhasil mendaftar!',
      data: savedUser,
    });
  } catch (error: any) {
    const statusCode = error.message === 'Email sudah terdaftar.' ? 400 : 500;
    return res.status(statusCode).json({ success: false, message: error.message });
  }
};

export const login = async (req: Request, res: Response) => {
  try {
    const errorMsg = validateLoginInput(req.body);
    if (errorMsg) {
      return res.status(400).json({ success: false, message: errorMsg });
    }

    const loginData = await authService.LoginUser(req.body);

    return res.status(200).json({
      success: true,
      message: 'User berhasil login!',
      data: loginData,
    });
  } catch (error: any) {
    const statusCode = error.message === 'Email atau password salah.' ? 401 : 500;
    return res.status(statusCode).json({ success: false, message: error.message });
  }
};
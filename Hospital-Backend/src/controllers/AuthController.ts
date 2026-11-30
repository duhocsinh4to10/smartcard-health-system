// src/controllers/AuthController.ts
import { Request, Response } from 'express';
import { AuthService } from '../services/AuthService';
import { asyncHandler } from '../helpers/asyncHandler';

export class AuthController {
  private authService: AuthService;

  constructor() {
    this.authService = new AuthService();
  }

  public register = asyncHandler(async (req: Request, res: Response): Promise<void> => {
    const { username, email, password } = req.body;
    const newStaff = await this.authService.register(username, email, password);
    if (newStaff) {
      res.status(201).json({ message: 'Đã đăng ký tài khoản.', staff: newStaff });
    } else {
      res.status(400).json({ message: 'Đăng ký chưa thành công.' });
    }
  });

  public login = asyncHandler(async (req: Request, res: Response): Promise<void> => {
    const { email, password } = req.body;
    const result = await this.authService.login(email, password);
    if (result) {
      res.status(200).json(result);
    } else {
      res.status(401).json({ message: 'Email hoặc mật khẩu không đúng.' });
    }
  });
}

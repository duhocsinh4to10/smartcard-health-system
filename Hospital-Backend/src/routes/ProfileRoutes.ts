// src/routes/ProfileRoutes.ts
import { Router } from 'express';
import { verifyToken } from '../middlewares/verifyToken';

const router = Router();

router.get('/profile', verifyToken, (req, res) => {
  res.status(200).json({ message: 'Đã xác thực phiên đăng nhập.' });
});

export default router;

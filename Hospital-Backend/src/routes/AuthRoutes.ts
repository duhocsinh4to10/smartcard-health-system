// src/routes/AuthRoutes.ts
import { Router } from 'express';
import { AuthController } from '../controllers/AuthController';
import { body } from 'express-validator';
import { validateRequest } from '../middlewares/validateRequest';

const router = Router();
const attempts = new Map<string, { count: number; until: number }>();
const windowMs = 60_000;
setInterval(() => {
  for (const [ip, entry] of attempts) if (entry.until <= Date.now()) attempts.delete(ip);
}, windowMs).unref();
router.post('/login', (req, res, next) => {
  const ip = req.ip || 'local';
  let entry = attempts.get(ip);
  if (!entry || entry.until <= Date.now()) {
    entry = { count: 0, until: Date.now() + windowMs };
    attempts.set(ip, entry);
  }
  if (++entry.count > 20) {
    res.set('Retry-After', String(Math.ceil((entry.until - Date.now()) / 1000)));
    res.status(429).json({ message: 'Đã có nhiều lần đăng nhập. Vui lòng thử lại sau một phút.' });
    return;
  }
  next();
});
const authController = new AuthController();

router.post(
  '/register',
  [
    body('username').isString().withMessage('Tên người dùng phải ở dạng văn bản.'),
    body('email').isEmail().withMessage('Vui lòng nhập địa chỉ email hợp lệ.'),
    body('password').isLength({ min: 6 }).withMessage('Mật khẩu cần ít nhất 6 ký tự.'),
  ],
  validateRequest, // Middleware to check validation results
  authController.register
);

router.post(
  '/login',
  [
    body('email').isEmail().withMessage('Vui lòng nhập địa chỉ email hợp lệ.'),
    body('password').not().isEmpty().withMessage('Vui lòng nhập mật khẩu.'),
  ],
  validateRequest, // Middleware to check validation results
  authController.login
);

export default router;

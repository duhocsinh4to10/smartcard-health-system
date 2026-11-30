import { RequestHandler } from 'express';
import jwt from 'jsonwebtoken';
import prisma from '../config/prisma';

export function jwtSecret() {
  const secret = process.env.JWT_SECRET;
  if (!secret || secret === 'replace-with-a-long-random-secret') throw new Error('Hãy cấu hình JWT_SECRET.');
  return secret;
}

export const authenticate: RequestHandler = async (req, res, next) => {
  try {
    const match = /^Bearer (\S+)$/.exec(req.get('Authorization') || '');
    if (!match) throw new Error();
    const claims = jwt.verify(match[1], jwtSecret(), { algorithms: ['HS256'] });
    if (typeof claims === 'string' || typeof claims.staffId !== 'string') throw new Error();
    const actor = await prisma.staff.findUnique({ where: { id: claims.staffId }, select: { id: true, role: true } });
    if (!actor) throw new Error();
    res.locals.actor = actor;
    next();
  } catch {
    res.status(401).json({ message: 'Vui lòng đăng nhập lại.' });
  }
};

export function allow(...roles: string[]): RequestHandler {
  return (_req, res, next) => {
    if (roles.includes(res.locals.actor.role)) next();
    else res.status(403).json({ message: 'Bạn không có quyền thực hiện thao tác này.' });
  };
}

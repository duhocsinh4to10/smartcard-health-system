import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import prisma from '../config/prisma';
import { jwtSecret } from '../middlewares/access';

export class AuthService {
  async register(name: string, email: string, password: string) {
    const hash = await bcrypt.hash(password, 10);
    return prisma.$transaction(async tx => {
      await tx.user.create({ data: { username: name, email, password: hash } });
      return tx.staff.create({ data: { name, email, role: 'PATIENT', password: hash } });
    });
  }

  async login(email: string, password: string) {
    const account = await prisma.staff.findUnique({ where: { email }, select: {
      id: true, email: true, name: true, role: true, password: true
    } });
    if (!account || !(await bcrypt.compare(password, account.password))) return null;
    const { password: _hash, ...staff } = account;
    const token = jwt.sign({ staffId: staff.id, role: staff.role }, jwtSecret(), { expiresIn: '24h' });
    return { token, staffDetails: staff, role: staff.role, user: { username: staff.name, email } };
  }
}

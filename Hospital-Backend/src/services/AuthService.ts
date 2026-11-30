import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import prisma from '../config/prisma';
const db = prisma as any;

export class AuthService {
  private readonly jwtSecret = process.env.JWT_SECRET || 'development-only-secret';

  public async register(username: string, email: string, password: string, role = 'PATIENT'): Promise<any> {
    const hashedPassword = await bcrypt.hash(password, 10);
    return db.$transaction(async (tx: any) => {
      const user = await tx.user.create({ data: { username, email, password: hashedPassword } });
      const staff = await tx.staff.create({ data: { name: username, email, role, password: hashedPassword } });
      return { user, staff };
    });
  }

  public async login(email: string, password: string): Promise<any> {
    const user = await db.user.findUnique({ where: { email } });
    if (!user || !(await bcrypt.compare(password, user.password))) throw new Error('Username & Password Incorrect');
    const staff = await db.staff.findUnique({ where: { email } });
    if (!staff) throw new Error('Staff member not found for the user');
    const token = jwt.sign({ userId: user.id, staffId: staff.id, role: staff.role }, this.jwtSecret, { expiresIn: '24h' });
    return { token, staffDetails: staff, user: { ...user, password: undefined }, role: staff.role };
  }
}

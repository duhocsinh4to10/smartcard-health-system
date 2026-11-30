import prisma from '../config/prisma';
const db = prisma as any;
class PaymentRepository {
  async create(data: any): Promise<any> { return db.payment.create({ data: { ...data, status: 'completed' } }); }
  async findAll(): Promise<any[]> { return db.payment.findMany(); }
  async findById(id: string): Promise<any | null> { return db.payment.findUnique({ where: { id } }); }
  async delete(id: string): Promise<any | null> { return db.payment.delete({ where: { id } }).catch(() => null); }
  async updateStatus(id: string, status: 'pending' | 'completed' | 'failed'): Promise<any | null> { return db.payment.update({ where: { id }, data: { status } }).catch(() => null); }
}
export default PaymentRepository;

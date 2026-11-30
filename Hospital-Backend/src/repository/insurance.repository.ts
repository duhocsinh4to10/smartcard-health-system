import prisma from '../config/prisma';
const db = prisma as any;
class InsuranceRepository {
  async create(data: any): Promise<any> { return db.insurance.create({ data }); }
  async findAll(): Promise<any[]> { return db.insurance.findMany(); }
  async findById(id: string): Promise<any | null> { return db.insurance.findUnique({ where: { id } }); }
  async delete(id: string): Promise<any | null> { return db.insurance.delete({ where: { id } }).catch(() => null); }
  async update(id: string, data: any): Promise<any | null> { return db.insurance.update({ where: { id }, data }).catch(() => null); }
}
export default InsuranceRepository;

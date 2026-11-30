import prisma from '../config/prisma';
const db = prisma as any;
class StaffRepository {
  async create(data: any): Promise<any> { return db.staff.create({ data }); }
  async findAll(): Promise<any[]> { return db.staff.findMany(); }
  async findAllPaginatedWithFilter(filter: any): Promise<any[]> { return db.staff.findMany({ where: filter, include: { details: true } }); }
  async findByEmail(email: string): Promise<any | null> { return db.staff.findUnique({ where: { email } }); }
  async findByName(name: string): Promise<any | null> { return db.staff.findFirst({ where: { name } }); }
  async findById(id: string): Promise<any | null> { return db.staff.findUnique({ where: { id } }); }
  async update(id: string, data: any): Promise<any | null> { return db.staff.update({ where: { id }, data }).catch(() => null); }
  async delete(id: string): Promise<any | null> { return db.staff.delete({ where: { id } }).catch(() => null); }
}
export default StaffRepository;

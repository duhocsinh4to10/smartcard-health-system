import prisma from '../config/prisma';
const db = prisma as any;
class ProfileRepository {
  async create(data: any): Promise<any> { return db.profile.create({ data }); }
  async findAll(): Promise<any[]> { return db.profile.findMany(); }
  async findById(id: string): Promise<any | null> { return db.profile.findUnique({ where: { id } }); }
  async update(id: string, data: any): Promise<any | null> { return db.profile.update({ where: { id }, data }).catch(() => null); }
  async delete(id: string): Promise<any | null> { return db.profile.delete({ where: { id } }).catch(() => null); }
}
export default ProfileRepository;

import prisma from '../config/prisma';
const db = prisma as any;
class StaffDetailsRepository {
  async create(data: any): Promise<any> { return db.staffDetails.create({ data }); }
  async findByStaffId(staffId: string): Promise<any | null> { return db.staffDetails.findUnique({ where: { staffId } }); }
  async updateByStaffId(staffId: string, data: any): Promise<any> { return db.staffDetails.upsert({ where: { staffId }, create: { staffId, ...data }, update: data }); }
  async deleteByStaffId(staffId: string): Promise<any | null> { return db.staffDetails.delete({ where: { staffId } }).catch(() => null); }
}
export default StaffDetailsRepository;

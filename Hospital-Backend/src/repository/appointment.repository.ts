import prisma from '../config/prisma';
const db = prisma as any;
class AppointmentRepository {
  async create(data: any): Promise<any> { return db.appointment.create({ data: { ...data, staffId: String(data.staffId) } }); }
  async findAll(): Promise<any[]> { return db.appointment.findMany({ include: { staff: true } }); }
  async findByDoctor(staffId: string): Promise<any[]> { return db.appointment.findMany({ where: { staffId }, include: { staff: true } }); }
  async findById(id: string): Promise<any | null> { return db.appointment.findUnique({ where: { id }, include: { staff: true } }); }
  async delete(id: string): Promise<any | null> { return db.appointment.delete({ where: { id } }).catch(() => null); }
  async update(id: string, data: any): Promise<any | null> { return db.appointment.update({ where: { id }, data }).catch(() => null); }
}
export default AppointmentRepository;

import prisma from '../config/prisma';
const db = prisma as any;
class ScheduleService {
  createSchedule(staffId: string, schedule: any) { return db.staff.update({ where: { id: staffId }, data: { schedule } }); }
  async getScheduleByStaffId(staffId: string) { const staff = await db.staff.findUnique({ where: { id: staffId }, select: { schedule: true } }); return staff?.schedule ?? null; }
  updateSchedule(staffId: string, schedule: any) { return db.staff.update({ where: { id: staffId }, data: { schedule } }); }
  deleteSchedule(staffId: string) { return db.staff.update({ where: { id: staffId }, data: { schedule: null } }); }
}
export default ScheduleService;

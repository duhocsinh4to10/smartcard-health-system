import StaffRepository from '../repository/staff.repository';
class StaffService {
  private readonly repository = new StaffRepository();
  create(data: any) { return this.repository.create(data); }
  findAll() { return this.repository.findAll(); }
  findByRole(role: string) { return this.repository.findAllPaginatedWithFilter({ role }); }
  findById(id: string) { return this.repository.findById(id); }
  update(id: string, data: any) { return this.repository.update(id, data); }
  delete(id: string) { return this.repository.delete(id); }
  findByEmail(email: string) { return this.repository.findByEmail(email); }
  findByName(name: string) { return this.repository.findByName(name); }
  updateSchedule(staffId: string, schedule: any) { return this.repository.update(staffId, { schedule }); }
}
export default StaffService;

import AppointmentRepository from '../repository/appointment.repository';
class AppointmentService {
  private readonly repository = new AppointmentRepository();
  create(data: any) { return this.repository.create(data); }
  findAll() { return this.repository.findAll(); }
  findByDoctor(staffId: string) { return this.repository.findByDoctor(staffId); }
  findById(id: string) { return this.repository.findById(id); }
  delete(id: string) { return this.repository.delete(id); }
  update(id: string, data: any) { return this.repository.update(id, data); }
}
export default AppointmentService;

import ProfileRepository from '../repository/profile.repository';
class ProfileService {
  private readonly repository = new ProfileRepository();
  create(data: any) { return this.repository.create(data); }
  findAll() { return this.repository.findAll(); }
  findById(id: string) { return this.repository.findById(id); }
  update(id: string, data: any) { return this.repository.update(id, data); }
  delete(id: string) { return this.repository.delete(id); }
}
export default ProfileService;

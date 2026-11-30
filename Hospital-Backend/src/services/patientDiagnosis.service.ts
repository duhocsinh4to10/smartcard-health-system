import PatientDiagnosisRepository from '../repository/patientDiagnosis.repository';
class PatientDiagnosisService {
  private readonly repository = new PatientDiagnosisRepository();
  create(data: any) { return this.repository.create(data); }
  findByPatientId(patientId: string) { return this.repository.findByPatientId(patientId); }
  findById(id: string) { return this.repository.findById(id); }
  update(id: string, data: any) { return this.repository.update(id, data); }
  delete(id: string) { return this.repository.delete(id); }
}
export default PatientDiagnosisService;

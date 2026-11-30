import prisma from '../config/prisma';
const db = prisma as any;
class PatientDiagnosisRepository {
  async create(data: any): Promise<any> { return db.patientDiagnosis.create({ data }); }
  async findByPatientId(patientId: string): Promise<any[]> { return db.patientDiagnosis.findMany({ where: { patientId } }); }
  async findById(id: string): Promise<any | null> { return db.patientDiagnosis.findUnique({ where: { id } }); }
  async update(id: string, data: any): Promise<any | null> { return db.patientDiagnosis.update({ where: { id }, data }).catch(() => null); }
  async delete(id: string): Promise<any | null> { return db.patientDiagnosis.delete({ where: { id } }).catch(() => null); }
}
export default PatientDiagnosisRepository;

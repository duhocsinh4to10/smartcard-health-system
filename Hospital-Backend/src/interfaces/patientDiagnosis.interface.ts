export default interface IPatientDiagnosis {
  patientId: string;
  prescriptionId: string;
  prescriptionDate: Date;
  symptoms: string;
  diagnosis: string;
  drugs: { drugName: string; dosage: string; frequency: string }[];
  duration: string;
  additionalNotes?: string;
}

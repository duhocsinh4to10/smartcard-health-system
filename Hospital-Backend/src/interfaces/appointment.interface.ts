export default interface IAppointment {
  staffId: string;
  date: Date;
  time: string;
  reason: string;
  patientName: string;
  status: 'Active' | 'Canceled' | 'Completed';
}

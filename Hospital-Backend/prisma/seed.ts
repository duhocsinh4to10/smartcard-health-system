import bcrypt from 'bcrypt';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  const password = await bcrypt.hash('Password123!', 10);

  const accounts = [
    { username: 'Local Admin', email: 'admin@local.test', role: 'ADMIN', department: 'Administration' },
    { username: 'Dr. Nguyen An', email: 'doctor@local.test', role: 'DOCTOR', department: 'Cardiology' },
    { username: 'Nurse Tran Binh', email: 'nurse@local.test', role: 'NURSE', department: 'General Care' },
    { username: 'Patient Le Minh', email: 'patient@local.test', role: 'PATIENT', department: undefined },
  ];

  const staffByEmail: Record<string, any> = {};
  for (const account of accounts) {
    await prisma.user.upsert({
      where: { email: account.email },
      update: { username: account.username, password },
      create: { username: account.username, email: account.email, password },
    });
    staffByEmail[account.email] = await prisma.staff.upsert({
      where: { email: account.email },
      update: { name: account.username, role: account.role, department: account.department, password },
      create: { name: account.username, email: account.email, role: account.role, department: account.department, password },
    });
  }

  const doctor = staffByEmail['doctor@local.test'];
  const patient = staffByEmail['patient@local.test'];

  await prisma.staffDetails.upsert({
    where: { staffId: doctor.id },
    update: { workExperience: '8 years', about: 'Experienced cardiology specialist.', degree: 'MD', specialization: 'Cardiology' },
    create: { staffId: doctor.id, workExperience: '8 years', about: 'Experienced cardiology specialist.', degree: 'MD', specialization: 'Cardiology' },
  });

  await prisma.staff.update({
    where: { id: doctor.id },
    data: { schedule: { Monday: [{ time: '09:00 AM - 12:00 PM', available: true }], Wednesday: [{ time: '01:00 PM - 04:00 PM', available: true }] } },
  });

  const appointment = await prisma.appointment.findFirst({ where: { staffId: doctor.id, patientName: patient.name } });
  if (!appointment) {
    await prisma.appointment.create({ data: { staffId: doctor.id, date: new Date('2026-12-05T00:00:00.000Z'), time: '09:30 AM', reason: 'Routine check-up', patientName: patient.name, status: 'Active' } });
  }

  await prisma.patientDiagnosis.upsert({
    where: { prescriptionId: 'RX-LOCAL-0001' },
    update: {},
    create: { patientId: patient.id, prescriptionId: 'RX-LOCAL-0001', symptoms: 'Headache and mild fever', diagnosis: 'Viral infection', drugs: [{ drugName: 'Paracetamol', dosage: '500mg', frequency: 'Twice daily' }], duration: '3 days', additionalNotes: 'Rest and drink enough water.' },
  });

  await prisma.profile.upsert({
    where: { id: 'local-patient-profile' },
    update: {},
    create: { id: 'local-patient-profile', username: patient.name, phoneNumber: '0900000000', dateOfBirth: new Date('2000-05-15T00:00:00.000Z'), gender: 'Other', address: 'Local development address' },
  });

  console.log('Local seed data created successfully.');
}

main().catch((error) => { console.error(error); process.exitCode = 1; }).finally(() => prisma.$disconnect());

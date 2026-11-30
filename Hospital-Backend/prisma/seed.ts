import bcrypt from 'bcrypt';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  const password = await bcrypt.hash('Password123!', 10);
  const accounts = [
    { name: 'Quản trị viên mẫu', oldName: 'Local Admin', email: 'admin@local.test', role: 'ADMIN', department: 'Administration' },
    { name: 'Nguyễn An', oldName: 'Dr. Nguyen An', email: 'doctor@local.test', role: 'DOCTOR', department: 'Cardiology' },
    { name: 'Trần Bình', oldName: 'Nurse Tran Binh', email: 'nurse@local.test', role: 'NURSE', department: 'General Care' },
    { name: 'Lê Minh', oldName: 'Patient Le Minh', email: 'patient@local.test', role: 'PATIENT', department: null },
  ];
  await prisma.$transaction(async tx => {
    for (const { email, name, oldName, role, department } of accounts) {
      await tx.user.upsert({ where: { email }, update: {}, create: { username: name, email, password } });
      await tx.user.updateMany({ where: { email, username: oldName }, data: { username: name } });
      await tx.staff.upsert({ where: { email }, update: {}, create: { name, email, role, department, password } });
      await tx.staff.updateMany({ where: { email, name: oldName }, data: { name } });
    }
    const doctor = await tx.staff.findUniqueOrThrow({ where: { email: 'doctor@local.test' } });
    const patient = await tx.staff.findUniqueOrThrow({ where: { email: 'patient@local.test' } });
    const details = { workExperience: '8', about: 'Bác sĩ chuyên khoa tim mạch.', degree: 'Bác sĩ', specialization: 'Tim mạch' };
    await tx.staffDetails.upsert({ where: { staffId: doctor.id }, update: {}, create: { staffId: doctor.id, ...details } });
    await tx.staffDetails.updateMany({
      where: { staffId: doctor.id, workExperience: '8 years', about: 'Experienced cardiology specialist.', degree: 'MD', specialization: 'Cardiology' },
      data: details,
    });
    if (doctor.schedule == null) {
      await tx.staff.update({ where: { id: doctor.id }, data: { schedule: {
        Monday: [{ time: '09:00 AM - 12:00 PM', available: true }],
        Wednesday: [{ time: '01:00 PM - 04:00 PM', available: true }]
      } } });
    }
    const appointment = { date: new Date('2026-12-05T00:00:00.000Z'), time: '09:30 AM', staffId: doctor.id };
    await tx.appointment.updateMany({
      where: { ...appointment, patientName: 'Patient Le Minh', reason: 'Routine check-up', OR: [{ patientId: null }, { patientId: patient.id }] },
      data: { patientId: patient.id, patientName: patient.name, reason: 'Khám định kỳ' },
    });
    const existing = await tx.appointment.findFirst({ where: { staffId: doctor.id, patientId: patient.id } });
    if (!existing) {
      await tx.appointment.create({ data: { ...appointment, patientId: patient.id, patientName: patient.name, reason: 'Khám định kỳ' } });
    }
    const prescriptionId = 'RX-LOCAL-0001';
    const diagnosis = { symptoms: 'Đau đầu và sốt nhẹ', diagnosis: 'Nhiễm vi-rút', drugs: [{ drugName: 'Paracetamol', dosage: '500 mg', frequency: 'Hai lần mỗi ngày' }], duration: '3 ngày', additionalNotes: 'Nghỉ ngơi và uống đủ nước.' };
    await tx.patientDiagnosis.upsert({ where: { prescriptionId }, update: {}, create: { patientId: patient.id, prescriptionId, ...diagnosis } });
    await tx.patientDiagnosis.updateMany({
      where: { patientId: patient.id, prescriptionId, symptoms: 'Headache and mild fever', diagnosis: 'Viral infection', duration: '3 days', additionalNotes: 'Rest and drink enough water.', drugs: { equals: [{ drugName: 'Paracetamol', dosage: '500mg', frequency: 'Twice daily' }] } },
      data: diagnosis,
    });
    const profile = { username: patient.name, phoneNumber: '0900000000', dateOfBirth: new Date('2000-05-15T00:00:00.000Z'), gender: 'Khác', address: 'Địa chỉ minh họa' };
    await tx.profile.upsert({ where: { id: 'local-patient-profile' }, update: {}, create: { id: 'local-patient-profile', ...profile } });
    await tx.profile.updateMany({ where: { id: 'local-patient-profile', username: 'Patient Le Minh', address: 'Local development address', gender: 'Other' }, data: { username: patient.name, address: profile.address, gender: profile.gender } });
  });
  console.log('Đã chuẩn bị dữ liệu mẫu.');
}

main().catch(error => { console.error(error); process.exitCode = 1; }).finally(() => prisma.$disconnect());

const labels: Record<string, string> = {
  ADMIN: 'Quản trị viên', DOCTOR: 'Bác sĩ', NURSE: 'Điều dưỡng', PATIENT: 'Bệnh nhân',
  Admin: 'Hành chính', Administration: 'Hành chính', Cardiology: 'Tim mạch', Neurology: 'Thần kinh',
  Orthopedics: 'Chấn thương chỉnh hình', Pediatrics: 'Nhi', Radiology: 'Chẩn đoán hình ảnh',
  Oncology: 'Ung bướu', Gynecology: 'Phụ khoa', Emergency: 'Cấp cứu', Dermatology: 'Da liễu',
  Anesthesiology: 'Gây mê hồi sức', 'General Care': 'Chăm sóc tổng quát',
  Monday: 'Thứ hai', Tuesday: 'Thứ ba', Wednesday: 'Thứ tư', Thursday: 'Thứ năm',
  Friday: 'Thứ sáu', Saturday: 'Thứ bảy', Sunday: 'Chủ nhật',
};

export function displayLabel(value?: string | null) {
  return value ? labels[value] ?? value : '';
}

export function displayTime(value: string) {
  return value.replace(/\b(\d{1,2}):(\d{2})\s*(AM|PM)\b/gi, (_, hour, minute, period) => {
    const hours = Number(hour) % 12 + (period.toUpperCase() === 'PM' ? 12 : 0);
    return String(hours).padStart(2, '0') + ':' + minute;
  });
}

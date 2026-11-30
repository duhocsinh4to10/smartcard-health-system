import { ReactNode } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';

const labels: Record<string, string> = {
  'doctor-list': 'Danh sách bác sĩ', 'book-appointment': 'Đặt lịch khám', appointments: 'Lịch hẹn',
  'staff-list': 'Nhân viên', 'admin-patients': 'Bệnh nhân', 'patient-list': 'Bệnh nhân', profile: 'Hồ sơ',
  'payment-list': 'Lịch sử thanh toán', insurance: 'Bảo hiểm', 'patient-diagnoses': 'Lịch sử khám',
  'doctor-appointments': 'Lịch hẹn', 'diagnosis-details': 'Chi tiết chẩn đoán', 'update-appointment': 'Cập nhật lịch hẹn'
};
export default function Layout({ children }: { children: ReactNode }) {
  const section = labels[useLocation().pathname.split('/')[1]];
  return <><Navbar /><main className="container py-4" style={{ minHeight: '65vh' }}>
    {section && <nav aria-label="Vị trí hiện tại" className="small mb-3"><Link to="/">Trang chủ</Link> / <span aria-current="page">{section}</span></nav>}
    {children}</main><Footer /></>;
}

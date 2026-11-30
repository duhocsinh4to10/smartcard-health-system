import { Link } from 'react-router-dom';
import banner from '../assets/header_img.png';
export default function PatientDashboard() {
  return <section className="container py-4"><div className="row align-items-center g-4">
    <div className="col-md-7"><h1>Khám bệnh</h1><p>Chọn bác sĩ và khung giờ phù hợp với bạn.</p>
      <Link className="btn btn-primary" to="/doctor-list">Đặt lịch khám</Link></div>
    <div className="col-md-5"><img className="img-fluid" src={banner} alt="Đội ngũ bác sĩ" /></div>
    </div><nav aria-label="Thông tin của tôi" className="d-flex flex-wrap gap-3 py-4">
      <Link to="/appointments">Lịch hẹn của tôi</Link><Link to="/profile">Hồ sơ cá nhân</Link>
      <Link to="/patient-diagnoses/me">Lịch sử khám</Link></nav></section>;
}

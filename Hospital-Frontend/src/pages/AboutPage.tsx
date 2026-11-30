import aboutImage from '../assets/about_image.png';
export default function AboutPage() {
  return <section className="row align-items-center g-4"><div className="col-md-6">
    <h1>Hệ thống Y tế Thẻ Thông Minh</h1><p>Bệnh nhân có thể đặt lịch khám, xem đơn thuốc và theo dõi thanh toán.
    Bác sĩ tra cứu lịch hẹn và cập nhật chẩn đoán sau mỗi lần khám.</p></div>
    <div className="col-md-6"><img className="img-fluid rounded" src={aboutImage} alt="Đội ngũ y tế" /></div></section>;
}

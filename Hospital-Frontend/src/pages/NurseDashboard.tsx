import { Link } from 'react-router-dom';
export default function NurseDashboard() {
  return <section><h1>Tiếp nhận bệnh nhân</h1><Link className="btn btn-primary" to="/patient-list">Tra cứu hồ sơ bệnh nhân</Link></section>;
}

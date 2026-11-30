import { displayLabel } from '../services/display';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ListStatus } from '../components/ListStatus';
import { useList } from '../services/useList';
interface Doctor { id: string; name: string; department: string | null; details?: { specialization: string; about: string; degree: string; workExperience: string } | null }
export default function DoctorListPage() {
  const doctors = useList<Doctor>('/api/v1/staff?role=DOCTOR');
  const [query, setQuery] = useState('');
  const rows = doctors.rows.filter(d => [d.name, displayLabel(d.department), displayLabel(d.details?.specialization)].join(' ').toLowerCase().includes(query.trim().toLowerCase()));
  return <section className="container py-4"><h1>Danh sách bác sĩ</h1>
    <label className="w-100 mb-3">Tìm theo tên hoặc chuyên khoa<input className="form-control" value={query} onChange={e => setQuery(e.target.value)} /></label>
    <ListStatus {...doctors} rows={rows} empty="Không tìm thấy bác sĩ." />
    <div className="row g-3">{rows.map(d => <div className="col-12 col-md-6" key={d.id}><article className="card p-3 h-100">
      <h2 className="h5">{d.name}</h2><p>{displayLabel(d.details?.specialization || d.department)}</p><p>{d.details?.about}</p>
      <Link className="btn btn-primary mt-auto" to={'/book-appointment/' + d.id}>Đặt lịch khám</Link>
    </article></div>)}</div></section>;
}

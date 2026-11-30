import { displayTime } from '../services/display';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useList } from '../services/useList';
import { apiFetch } from '../services/api';
import { ListStatus } from './ListStatus';

interface Appointment {
  id: string; patientName: string; date: string; time: string; reason: string;
  staff: { name: string }; status: string;
}
export function AppointmentAgenda({ today = false }: { today?: boolean }) {
  const list = useList<Appointment>('/api/v1/appointments');
  const [query, setQuery] = useState('');
  const [notice, setNotice] = useState('');
  const [pending, setPending] = useState('');
  const dateKey = (date: Date) => date.toLocaleDateString('vi-VN', { timeZone: 'Asia/Ho_Chi_Minh' });
  const matches = list.rows.filter(row =>
    (!today || dateKey(new Date(row.date)) === dateKey(new Date())) &&
    [row.patientName, row.staff.name, displayTime(row.time)].join(' ').toLocaleLowerCase('vi').includes(query.trim().toLocaleLowerCase('vi')));
  async function cancel(row: Appointment) {
    if (!window.confirm('Hủy lịch khám của ' + row.patientName + ' lúc ' + displayTime(row.time) + '?')) return;
    setPending(row.id);
    try {
      const res = await apiFetch('/api/v1/appointments/' + row.id, { method: 'DELETE' });
      if (!res.ok) throw new Error();
      setNotice('Đã hủy lịch khám.');
      list.retry();
    } catch { setNotice('Hủy lịch chưa thành công. Vui lòng thử lại.'); }
    finally { setPending(''); }
  }
  return <section className="container py-4"><h1>{today ? 'Lịch khám hôm nay' : 'Lịch hẹn của tôi'}</h1>
    <label className="w-100 mb-3">Tìm theo bác sĩ, bệnh nhân hoặc giờ khám
      <input className="form-control" value={query} onChange={e => setQuery(e.target.value)} /></label>
    {notice && <p role="status">{notice}</p>}
    <ListStatus {...list} rows={matches} empty={query ? 'Không tìm thấy lịch phù hợp.' : 'Chưa có lịch khám trong mục này.'} />
    <div className="row g-3">{matches.map(row => <div key={row.id} className="col-12 col-md-6"><article className="card p-3">
      <h2 className="h5">{dateKey(new Date(row.date))} · {displayTime(row.time)}</h2>
      <p>Bác sĩ {row.staff.name}<br/>Bệnh nhân {row.patientName}</p><p>{row.reason}</p>
      <div><Link to={'/update-appointment/' + row.id}>Chỉnh sửa</Link>
        <button className="btn btn-outline-danger ms-3" disabled={!!pending} onClick={() => cancel(row)}>Hủy lịch</button></div>
    </article></div>)}</div>
    {today && <Link className="btn btn-primary mt-3" to="/doctor-appointments">Xem tất cả lịch hẹn</Link>}
  </section>;
}

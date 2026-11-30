import { useState } from 'react';
import { apiFetch } from '../services/api';

export default function PaymentForm() {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  async function pay() {
    setBusy(true);
    setError('');
    try {
      const res = await apiFetch('/api/v1/payment', { method: 'POST' });
      if (!res.ok) throw new Error(res.status === 503 ? 'Cổng thanh toán chưa được cấu hình.' : 'Chưa thể mở trang thanh toán.');
      const { url } = await res.json();
      window.location.assign(url);
    } catch (err) {
      setError(err instanceof TypeError ? 'Không thể kết nối máy chủ.' : err instanceof Error ? err.message : 'Vui lòng thử lại.');
      setBusy(false);
    }
  }
  return <section><h1>Thanh toán phí khám</h1><p>Bạn sẽ xem số tiền và xác nhận trên trang của Stripe.</p>
    <button className="btn btn-primary" disabled={busy} onClick={pay}>{busy ? 'Đang kết nối…' : 'Tiếp tục đến Stripe'}</button>
    {error && <p role="alert">{error}</p>}</section>;
}

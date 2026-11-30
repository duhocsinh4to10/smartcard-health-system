import { useList } from '../services/useList';
import { ListStatus } from '../components/ListStatus';

interface Receipt { id: string; total: number; currency: string; status: string; createdAt: string }
export default function PaymentList() {
  const list = useList<Receipt>('/api/v1/payment');
  return <section><h1>Lịch sử thanh toán</h1><ListStatus {...list} empty="Bạn chưa có giao dịch." />
    {list.rows.map(row => {
      const format = new Intl.NumberFormat('vi-VN', { style: 'currency', currency: row.currency });
      const digits = format.resolvedOptions().maximumFractionDigits ?? 2;
      return <article className="card p-3 mb-2" key={row.id}><strong>{format.format(row.total / 10 ** digits)}</strong>
        {new Date(row.createdAt).toLocaleDateString('vi-VN')} · {row.status === 'paid' ? 'Đã thanh toán' : 'Chưa thanh toán'}</article>;
    })}</section>;
}

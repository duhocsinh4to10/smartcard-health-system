import { useCallback, useEffect, useState } from 'react';
import { apiFetch } from './api';

export function useList<T>(path: string) {
  const [rows, setRows] = useState<T[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [version, setVersion] = useState(0);
  const retry = useCallback(() => setVersion(v => v + 1), []);
  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setError('');
    setRows([]);
    apiFetch(path, { signal: controller.signal }).then(async res => {
      if (!res.ok) throw new Error(res.status === 401 ? 'Phiên đăng nhập đã hết hạn.' : 'Không tải được dữ liệu.');
      const data = await res.json();
      if (!Array.isArray(data)) throw new Error('Dữ liệu không hợp lệ.');
      if (!controller.signal.aborted) setRows(data);
    }).catch(err => {
      if (!controller.signal.aborted) setError(err instanceof TypeError ? 'Không thể kết nối máy chủ.' : err.message || 'Không tải được dữ liệu.');
    }).finally(() => { if (!controller.signal.aborted) setLoading(false); });
    return () => controller.abort();
  }, [path, version]);
  return { rows, loading, error, retry };
}

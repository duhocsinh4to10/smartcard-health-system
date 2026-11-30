interface Props { rows: unknown[]; loading: boolean; error: string; retry: () => void; empty: string }
export function ListStatus({ rows, loading, error, retry, empty }: Props) {
  if (loading) return <p role="status">Đang tải dữ liệu…</p>;
  if (error) return <div role="alert">{error} <button onClick={retry}>Thử lại</button></div>;
  if (!rows.length) return <p role="status">{empty}</p>;
  return null;
}

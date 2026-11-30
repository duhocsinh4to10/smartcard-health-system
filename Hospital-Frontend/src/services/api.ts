export const apiBase = (import.meta.env.VITE_API_URL || '').replace(/\/+$/, '');

export function apiFetch(path: string, options: RequestInit = {}) {
  const headers = new Headers(options.headers);
  const token = localStorage.getItem('token');
  if (token) headers.set('Authorization', 'Bearer ' + token);
  return fetch(apiBase + path, { ...options, headers });
}

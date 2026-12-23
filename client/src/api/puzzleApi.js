const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
const TOKEN_KEY = 'seating_token';

export const getToken = () => localStorage.getItem(TOKEN_KEY);
export const setToken = (token) => localStorage.setItem(TOKEN_KEY, token);
export const clearToken = () => localStorage.removeItem(TOKEN_KEY);

async function request(path, options = {}) {
  const token = getToken();
  const headers = { ...(options.headers || {}) };
  if (token) headers.Authorization = `Bearer ${token}`;

  let res;
  try {
    res = await fetch(`${API_URL}${path}`, { ...options, headers });
  } catch {
    throw new Error('Cannot reach the server. Is the backend running?');
  }
  const data = await res.json().catch(() => ({}));

  // A rejected token means the session is over: forget it and tell the app
  if (res.status === 401 && token) {
    clearToken();
    window.dispatchEvent(new Event('auth-expired'));
  }
  if (!res.ok) throw new Error(data.message || 'Request failed');
  return data;
}

const post = (path, body) =>
  request(path, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });

export const getPuzzles = () => request('/puzzles');
export const getPuzzle = (id) => request(`/puzzles/${id}`);
export const checkArrangement = (id, arrangement) => post(`/puzzles/${id}/check`, { arrangement });

export const register = (name, email, password) => post('/auth/register', { name, email, password });
export const login = (email, password) => post('/auth/login', { email, password });
export const getMe = () => request('/auth/me');
export const getDashboard = () => request('/dashboard');
import api from '../api/axios';

export async function login(username, password) {
  const { data } = await api.post('/login', { username, password });
  localStorage.setItem('token', data.token);
  localStorage.setItem('username', data.username);
  return data;
}

export async function register(username, password) {
  const { data } = await api.post('/register', { username, password });
  return data;
}

export function logout() {
  localStorage.removeItem('token');
  localStorage.removeItem('username');
}

export const getUsername = () => localStorage.getItem('username');
export const isAuthenticated = () => !!localStorage.getItem('token');
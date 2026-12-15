import axios from 'axios';

// Debe coincidir con el puerto del backend de Persona 1
const api = axios.create({
  baseURL: 'http://localhost:8080',
  headers: { 'Content-Type': 'application/json' },
});

// Antes de cada petición: agrega el token JWT guardado en LocalStorage
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Si el token venció o es inválido, cerrar sesión
api.interceptors.response.use(
  (response) => response,
  (error) => {
    const url = error.config?.url || '';
    if (error.response?.status === 401 && !url.includes('/login')) {
      localStorage.removeItem('token');
      localStorage.removeItem('username');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Lee el mensaje { error: "..." } que envía el backend
export const mensajeError = (error) =>
  error.response?.data?.error || 'No se pudo conectar con el servidor';

export default api;
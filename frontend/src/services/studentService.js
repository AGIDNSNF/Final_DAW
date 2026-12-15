import api from '../api/axios';

export const listarEstudiantes = () =>
  api.get('/students').then((res) => res.data);

export const crearEstudiante = (estudiante) =>
  api.post('/students', estudiante).then((res) => res.data);

export const actualizarEstudiante = (id, estudiante) =>
  api.put(`/students/${id}`, estudiante).then((res) => res.data);

export const eliminarEstudiante = (id) =>
  api.delete(`/students/${id}`);
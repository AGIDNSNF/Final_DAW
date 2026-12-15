import { useEffect, useState } from 'react';

const VACIO = { codigo: '', dni: '', nombres: '', apellidos: '', correo: '', carrera: '' };

const CARRERAS = [
  'Ingeniería de Sistemas',
  'Ingeniería Civil',
  'Ingeniería Industrial',
  'Ingeniería Eléctrica',
  'Ingeniería Mecánica',
  'Administración',
  'Contabilidad',
  'Economía',
];

export default function StudentForm({ estudianteEditar, onGuardar, onCancelar }) {
  const [form, setForm] = useState(VACIO);
  const [errores, setErrores] = useState({});
  const [guardando, setGuardando] = useState(false);

  // Cuando se elige "Editar" en la tabla, se llenan los campos
  useEffect(() => {
    setForm(estudianteEditar ? { ...VACIO, ...estudianteEditar } : VACIO);
    setErrores({});
  }, [estudianteEditar]);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const validar = () => {
    const err = {};
    if (!form.codigo.trim()) err.codigo = 'El código es obligatorio';
    if (!/^\d{8}$/.test(form.dni)) err.dni = 'El DNI debe tener 8 dígitos';
    if (!form.nombres.trim()) err.nombres = 'Los nombres son obligatorios';
    if (!form.apellidos.trim()) err.apellidos = 'Los apellidos son obligatorios';
    if (!/^\S+@\S+\.\S+$/.test(form.correo)) err.correo = 'El correo no es válido';
    if (!form.carrera) err.carrera = 'Selecciona una carrera';
    setErrores(err);
    return Object.keys(err).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validar()) return;
    setGuardando(true);
    const { id, ...datos } = form; // el id va en la URL, no en el cuerpo
    const ok = await onGuardar(datos);
    setGuardando(false);
    if (ok && !estudianteEditar) setForm(VACIO);
  };

  const campo = (name, label, props = {}) => (
    <label>
      {label}
      <input name={name} value={form[name]} onChange={handleChange}
             className={errores[name] ? 'input-error' : ''} {...props} />
      {errores[name] && <small className="error-text">{errores[name]}</small>}
    </label>
  );

  return (
    <form className="student-form" onSubmit={handleSubmit} noValidate>
      <div className="form-grid">
        {campo('codigo', 'Código', { placeholder: '2021100123' })}
        {campo('dni', 'DNI', { placeholder: '71234567', maxLength: 8, inputMode: 'numeric' })}
        {campo('nombres', 'Nombres')}
        {campo('apellidos', 'Apellidos')}
        {campo('correo', 'Correo electrónico', { type: 'email', placeholder: 'alumno@uncp.edu.pe' })}
        <label>
          Carrera profesional
          <select name="carrera" value={form.carrera} onChange={handleChange}
                  className={errores.carrera ? 'input-error' : ''}>
            <option value="">Selecciona...</option>
            {form.carrera && !CARRERAS.includes(form.carrera) && (
              <option value={form.carrera}>{form.carrera}</option>
            )}
            {CARRERAS.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
          {errores.carrera && <small className="error-text">{errores.carrera}</small>}
        </label>
      </div>

      <div className="form-actions">
        <button type="submit" className="btn btn-primary" disabled={guardando}>
          {guardando ? 'Guardando...' : estudianteEditar ? 'Actualizar' : 'Registrar'}
        </button>
        {estudianteEditar && (
          <button type="button" className="btn btn-secondary" onClick={onCancelar}>
            Cancelar
          </button>
        )}
      </div>
    </form>
  );
}
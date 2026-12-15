import { useEffect, useState } from 'react';
import Navbar from '../components/Navbar';
import StudentForm from '../components/StudentForm';
import StudentTable from '../components/StudentTable';
import {
  listarEstudiantes,
  crearEstudiante,
  actualizarEstudiante,
  eliminarEstudiante,
} from '../services/studentService';
import { mensajeError } from '../api/axios';

export default function Students() {
  const [estudiantes, setEstudiantes] = useState([]);
  const [editando, setEditando] = useState(null);
  const [cargando, setCargando] = useState(true);
  const [mensaje, setMensaje] = useState(null);
  const [busqueda, setBusqueda] = useState('');

  const mostrar = (tipo, texto) => {
    setMensaje({ tipo, texto });
    setTimeout(() => setMensaje(null), 3500);
  };

  const cargar = async () => {
    try {
      setEstudiantes(await listarEstudiantes());
    } catch (err) {
      mostrar('error', mensajeError(err));
    } finally {
      setCargando(false);
    }
  };

  useEffect(() => {
    cargar();
  }, []);

  const guardar = async (datos) => {
    try {
      if (editando) {
        await actualizarEstudiante(editando.id, datos);
        mostrar('success', 'Estudiante actualizado');
        setEditando(null);
      } else {
        await crearEstudiante(datos);
        mostrar('success', 'Estudiante registrado');
      }
      await cargar();
      return true;
    } catch (err) {
      mostrar('error', mensajeError(err));
      return false;
    }
  };

  const eliminar = async (est) => {
    if (!window.confirm(`¿Eliminar a ${est.nombres} ${est.apellidos}?`)) return;
    try {
      await eliminarEstudiante(est.id);
      mostrar('success', 'Estudiante eliminado');
      if (editando?.id === est.id) setEditando(null);
      await cargar();
    } catch (err) {
      mostrar('error', mensajeError(err));
    }
  };

  const editar = (est) => {
    setEditando(est);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const filtrados = estudiantes.filter((e) =>
    `${e.codigo} ${e.dni} ${e.nombres} ${e.apellidos} ${e.carrera}`
      .toLowerCase()
      .includes(busqueda.toLowerCase())
  );

  return (
    <>
      <Navbar />
      <main className="container">
        {mensaje && <div className={`alert alert-${mensaje.tipo} toast`}>{mensaje.texto}</div>}

        <section className="card">
          <h2>{editando ? 'Editar estudiante' : 'Registrar estudiante'}</h2>
          <StudentForm
            estudianteEditar={editando}
            onGuardar={guardar}
            onCancelar={() => setEditando(null)}
          />
        </section>

        <section className="card">
          <div className="table-header">
            <h2>Lista de estudiantes ({filtrados.length})</h2>
            <input className="search" placeholder="Buscar por nombre, DNI, código..."
                   value={busqueda} onChange={(e) => setBusqueda(e.target.value)} />
          </div>
          <StudentTable
            estudiantes={filtrados}
            cargando={cargando}
            onEditar={editar}
            onEliminar={eliminar}
            editandoId={editando?.id}
          />
        </section>
      </main>
    </>
  );
}
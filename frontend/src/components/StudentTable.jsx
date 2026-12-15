export default function StudentTable({ estudiantes, cargando, onEditar, onEliminar, editandoId }) {
  if (cargando) return <p className="empty">Cargando estudiantes...</p>;
  if (estudiantes.length === 0) return <p className="empty">No hay estudiantes registrados.</p>;

  return (
    <div className="table-wrapper">
      <table className="table">
        <thead>
          <tr>
            <th>Código</th>
            <th>DNI</th>
            <th>Nombres</th>
            <th>Apellidos</th>
            <th>Correo</th>
            <th>Carrera</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {estudiantes.map((e) => (
            <tr key={e.id} className={e.id === editandoId ? 'row-editing' : ''}>
              <td data-label="Código">{e.codigo}</td>
              <td data-label="DNI">{e.dni}</td>
              <td data-label="Nombres">{e.nombres}</td>
              <td data-label="Apellidos">{e.apellidos}</td>
              <td data-label="Correo">{e.correo}</td>
              <td data-label="Carrera">{e.carrera}</td>
              <td data-label="Acciones" className="actions">
                <button className="btn btn-edit" onClick={() => onEditar(e)}>Editar</button>
                <button className="btn btn-danger" onClick={() => onEliminar(e)}>Eliminar</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
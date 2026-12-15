package com.daw.backend.service;

import com.daw.backend.model.Estudiante;
import com.daw.backend.repository.EstudianteRepository;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@Service
public class EstudianteService {

    private final EstudianteRepository repo;

    public EstudianteService(EstudianteRepository repo) {
        this.repo = repo;
    }

    public List<Estudiante> listar() {
        return repo.findAll();
    }

    public Estudiante crear(Estudiante e) {
        if (repo.existsByCodigo(e.getCodigo())) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "Ya existe un estudiante con ese código");
        }
        if (repo.existsByDni(e.getDni())) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "Ya existe un estudiante con ese DNI");
        }
        e.setId(null);
        return repo.save(e);
    }

    public Estudiante actualizar(Long id, Estudiante datos) {
        Estudiante actual = repo.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Estudiante no encontrado"));

        if (repo.existsByCodigoAndIdNot(datos.getCodigo(), id)) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "Ya existe un estudiante con ese código");
        }
        if (repo.existsByDniAndIdNot(datos.getDni(), id)) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "Ya existe un estudiante con ese DNI");
        }

        actual.setCodigo(datos.getCodigo());
        actual.setDni(datos.getDni());
        actual.setNombres(datos.getNombres());
        actual.setApellidos(datos.getApellidos());
        actual.setCorreo(datos.getCorreo());
        actual.setCarrera(datos.getCarrera());
        return repo.save(actual);
    }

    public void eliminar(Long id) {
        if (!repo.existsById(id)) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Estudiante no encontrado");
        }
        repo.deleteById(id);
    }
}

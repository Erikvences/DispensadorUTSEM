package com.utsem.app.service;

import java.time.LocalDateTime;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.utsem.app.dto.DispensadorRequest;
import com.utsem.app.dto.DispensadorResponse;
import com.utsem.app.model.Dispensador;
import com.utsem.app.repository.DispensadorRepository;

@Service
public class DispensadorService {

    private final DispensadorRepository repository;
    private final NotificacionService notificacionService;

    public DispensadorService(DispensadorRepository repository, NotificacionService notificacionService) {
        this.repository = repository;
        this.notificacionService = notificacionService;
    }

    public Dispensador obtenerDispensador() {

        return repository.findById("DIS001").orElse(null);

    }
    
    public void actualizarNivel(Double volumenActual) {

        Dispensador dispensador = repository
                .findById("DIS001")
                .orElseThrow(() ->
                        new RuntimeException("Dispensador no encontrado."));

        // Evitar valores inválidos
        if (volumenActual == null) {

            throw new RuntimeException("El volumen es obligatorio.");

        }

        if (volumenActual < 0) {

            volumenActual = 0.0;

        }

        if (volumenActual > dispensador.getCapacidadLitros()) {

            volumenActual = dispensador.getCapacidadLitros();

        }

        String estadoAnterior = dispensador.getEstado();
        dispensador.setVolumenActual(volumenActual);

        // ============================
        // Calcular porcentaje
        // ============================

        double porcentaje =

                (volumenActual * 100.0)

                / dispensador.getCapacidadLitros();

        // ============================
        // Cambiar estado automáticamente
        // ============================

        if (porcentaje <= 0) {

            dispensador.setEstado("SIN_AGUA");

        }

        else if (porcentaje <= 20) {

            dispensador.setEstado("NIVEL_BAJO");

        }

        else {

            dispensador.setEstado("DISPONIBLE");

        }

        dispensador.setFechaActualizacion(LocalDateTime.now());

        repository.save(dispensador);
        notificacionService.crearAlCambiarEstado(estadoAnterior, dispensador.getEstado());

    }

    @Transactional
    public DispensadorResponse actualizarInformacion(DispensadorRequest request) {
        Dispensador dispensador = repository.findByIdForUpdate("DIS001").orElse(null);
        if (dispensador == null) return null;

        String estadoAnterior = dispensador.getEstado();
        dispensador.setNombre(request.getNombre());
        dispensador.setUbicacion(request.getUbicacion());
        dispensador.setCapacidadLitros(request.getCapacidadLitros());
        dispensador.setEstado(request.getEstado());
        // No modificar volumenActual ni fechaActualizacion

        repository.save(dispensador);
        notificacionService.crearAlCambiarEstado(estadoAnterior, dispensador.getEstado());

        DispensadorResponse resp = new DispensadorResponse();
        resp.setNombre(dispensador.getNombre());
        resp.setUbicacion(dispensador.getUbicacion());
        resp.setCapacidadLitros(dispensador.getCapacidadLitros());
        resp.setVolumenActual(dispensador.getVolumenActual());
        resp.setEstado(dispensador.getEstado());
        resp.setFechaActualizacion(dispensador.getFechaActualizacion());

        return resp;
    }

}
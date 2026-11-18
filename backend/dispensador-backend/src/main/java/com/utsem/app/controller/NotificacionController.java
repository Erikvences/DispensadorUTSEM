package com.utsem.app.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.utsem.app.dto.NotificacionesResponse;
import com.utsem.app.service.NotificacionService;

@RestController
@RequestMapping("/api/notificaciones")
public class NotificacionController {

    private final NotificacionService service;

    public NotificacionController(NotificacionService service) {
        this.service = service;
    }

    @GetMapping
    public ResponseEntity<NotificacionesResponse> obtenerNotificaciones() {
        return ResponseEntity.ok(service.obtenerNotificaciones());
    }

    @PutMapping("/{id}/leer")
    public ResponseEntity<Void> marcarComoLeida(@PathVariable Long id) {
        service.marcarComoLeida(id);
        return ResponseEntity.noContent().build();
    }
}

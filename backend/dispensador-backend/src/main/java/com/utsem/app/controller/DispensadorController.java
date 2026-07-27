package com.utsem.app.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.utsem.app.model.Dispensador;
import com.utsem.app.service.DispensadorService;

@RestController
@RequestMapping("/api/dispensador")
public class DispensadorController {

    private final DispensadorService service;

    public DispensadorController(DispensadorService service) {
        this.service = service;
    }

    @GetMapping
    public ResponseEntity<Dispensador> obtenerDispensador() {

        Dispensador dispensador = service.obtenerDispensador();

        if (dispensador == null) {
            return ResponseEntity.notFound().build();
        }

        return ResponseEntity.ok(dispensador);

    }

}

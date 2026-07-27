package com.utsem.app.controller;

import java.util.Map;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.utsem.app.dto.FinalizarSesionRequest;
import com.utsem.app.dto.FinalizarSesionResponse;
import com.utsem.app.dto.GenerarSesionRequest;
import com.utsem.app.dto.SesionResponse;
import com.utsem.app.dto.ValidarQRResponse;
import com.utsem.app.service.SesionQRService;

@RestController
@RequestMapping("/api/sesionqr")
public class SesionQRController {

    private final SesionQRService service;

    public SesionQRController(SesionQRService service) {
        this.service = service;
    }

    @PostMapping("/generar")
    public ResponseEntity<SesionResponse> generarSesion(
            @RequestBody GenerarSesionRequest request) {

        return ResponseEntity.ok(
                service.generarSesion(request)
        );

    }
    
    @GetMapping("/activa/{clvUsuario}")
    public ResponseEntity<SesionResponse> obtenerSesionActiva(
            @PathVariable String clvUsuario){

        SesionResponse response =
                service.obtenerSesionActiva(clvUsuario);

        if(response == null){

            return ResponseEntity.noContent().build();

        }

        return ResponseEntity.ok(response);

    }
    
    @PostMapping("/validar")
    public ResponseEntity<ValidarQRResponse> validarQR(
            @RequestBody Map<String, String> body) {

        String token = body.get("tokenQR");

        ValidarQRResponse response = service.validarQR(token);

        if (!response.isSuccess()) {
            return ResponseEntity.badRequest().body(response);
        }

        return ResponseEntity.ok(response);
    }
    
    @PostMapping("/finalizar")
    public ResponseEntity<FinalizarSesionResponse> finalizarSesion(
            @RequestBody FinalizarSesionRequest request) {

        FinalizarSesionResponse response = service.finalizarSesion(request);

        if (!response.isSuccess()) {
            return ResponseEntity.badRequest().body(response);
        }

        return ResponseEntity.ok(response);
    }

}

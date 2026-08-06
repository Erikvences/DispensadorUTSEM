package com.utsem.app.controller;

import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.utsem.app.dto.DashboardAdminResponse;
import com.utsem.app.dto.HistorialConsumoDTO;
import com.utsem.app.service.AdminService;

@RestController
@RequestMapping("/api/admin")
public class AdminController {

    private final AdminService service;

    public AdminController(AdminService service){

        this.service = service;

    }

    @GetMapping("/dashboard")
    public DashboardAdminResponse dashboard(){

        return service.obtenerDashboard();

    }

    @GetMapping("/historial")
    public ResponseEntity<List<HistorialConsumoDTO>> obtenerHistorial(){

        return ResponseEntity.ok(

            service.obtenerHistorial()

        );

    }
}
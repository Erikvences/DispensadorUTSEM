package com.utsem.app.controller;

import org.springframework.web.bind.annotation.*;

import com.utsem.app.dto.LoginRequest;
import com.utsem.app.dto.LoginResponse;
import com.utsem.app.service.AuthService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

	private final AuthService service;

    public AuthController(AuthService service) {
        this.service = service;
    }

    @PostMapping("/login")
    public LoginResponse login(
            @Valid @RequestBody LoginRequest request){

        return service.login(request);

    }

}

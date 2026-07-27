package com.utsem.app.service;

import org.springframework.stereotype.Service;

import com.utsem.app.model.Dispensador;
import com.utsem.app.repository.DispensadorRepository;

@Service
public class DispensadorService {

    private final DispensadorRepository repository;

    public DispensadorService(DispensadorRepository repository) {
        this.repository = repository;
    }

    public Dispensador obtenerDispensador() {

        return repository.findById("DIS001").orElse(null);

    }

}
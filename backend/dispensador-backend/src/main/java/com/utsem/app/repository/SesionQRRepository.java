package com.utsem.app.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.utsem.app.model.SesionQR;

public interface SesionQRRepository extends JpaRepository<SesionQR, String> {

    Optional<SesionQR> findByClvUsuarioAndEstado(String clvUsuario, String estado);

    Optional<SesionQR> findByTokenQR(String tokenQR);
    
    List<SesionQR> findAllByOrderByClvSesionDesc();

    
}
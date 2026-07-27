package com.utsem.app.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.utsem.app.model.Usuario;

public interface UsuarioRepository extends JpaRepository<Usuario, String> {

    Optional<Usuario> findByMatriculausu(String matriculausu);
    
    Optional<Usuario> findByClvUsuario(String clvUsuario);
    
    boolean existsByMatriculausu(String matriculausu);
    
    long count();
    
    List<Usuario> findAll();
    
    

}
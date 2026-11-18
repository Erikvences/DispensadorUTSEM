package com.utsem.app.service;

import java.util.Optional;

import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;

import com.utsem.app.dto.LoginRequest;
import com.utsem.app.dto.LoginResponse;
import com.utsem.app.model.Usuario;
import com.utsem.app.repository.UsuarioRepository;

@Service
public class AuthService {

    private final UsuarioRepository usuarioRepository;
    private final BCryptPasswordEncoder passwordEncoder;

    public AuthService(
            UsuarioRepository repository,
            BCryptPasswordEncoder passwordEncoder) {

        this.usuarioRepository = repository;
        this.passwordEncoder = passwordEncoder;

    }

    public LoginResponse login(LoginRequest request){

        LoginResponse response = new LoginResponse();

        Optional<Usuario> usuarioOpt =
                usuarioRepository.findByMatriculausu(
                        request.getMatricula()
                );

        if(usuarioOpt.isEmpty()){

            response.setSuccess(false);
            response.setMensaje("Usuario no encontrado.");

            return response;

        }

        Usuario usuario = usuarioOpt.get();

        if (!passwordEncoder.matches(
                request.getPassword(),
                usuario.getContrasenausu())) {

            response.setSuccess(false);
            response.setMensaje("Contraseña incorrecta.");

            return response;

        }

        if(!usuario.getEstadousu()
                .equalsIgnoreCase("ACTIVO")){

            response.setSuccess(false);
            response.setMensaje("Usuario inactivo.");

            return response;

        }

        response.setSuccess(true);
        response.setNombre(
                usuario.getNombreusu() + " " +
                usuario.getApepatusu()
        );
        response.setRol(usuario.getClvRol());
        response.setClvUsuario(usuario.getClvUsuario());
        response.setMensaje("Bienvenido");

        return response;

    }

}
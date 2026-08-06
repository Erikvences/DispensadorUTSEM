package com.utsem.app.service;

import org.springframework.stereotype.Service;

import com.utsem.app.dto.CambiarPasswordRequest;
import com.utsem.app.dto.CambiarPasswordResponse;
import com.utsem.app.dto.RegistroUsuarioRequest;
import com.utsem.app.dto.RegistroUsuarioResponse;
import com.utsem.app.model.Usuario;

import java.util.List;
import java.util.Optional;

import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import com.utsem.app.repository.UsuarioRepository;


@Service
public class UsuarioService {

	
    private final UsuarioRepository repository;
    private final BCryptPasswordEncoder passwordEncoder;

    public UsuarioService(
            UsuarioRepository repository,
            BCryptPasswordEncoder passwordEncoder) {

        this.repository = repository;
        this.passwordEncoder = passwordEncoder;

    }

    public List<Usuario> obtenerUsuarios() {

        return repository.findAll();

    }
    
    public Usuario obtenerUsuario(String clvUsuario) {

        return repository.findById(clvUsuario).orElse(null);

    }
    
    public Usuario actualizarUsuario(Usuario usuario){

        Usuario actual = repository.findById(usuario.getClvUsuario())
                .orElse(null);

        if(actual == null){

            return null;

        }

        actual.setNombreusu(usuario.getNombreusu());
        actual.setApepatusu(usuario.getApepatusu());
        actual.setApematusu(usuario.getApematusu());

        return repository.save(actual);

    }
    
    public RegistroUsuarioResponse registrarUsuario(RegistroUsuarioRequest request) {

        if (repository.existsByMatriculausu(request.getMatriculausu())) {

            return new RegistroUsuarioResponse(
                    false,
                    "La matrícula ya está registrada."
            );

        }

        Usuario usuario = new Usuario();

        long totalUsuarios = repository.count() + 1;

        String clvUsuario = String.format("USR%03d", totalUsuarios);

        usuario.setClvUsuario(clvUsuario);
        usuario.setNombreusu(request.getNombreusu());
        usuario.setApepatusu(request.getApepatusu());
        usuario.setApematusu(request.getApematusu());
        usuario.setMatriculausu(request.getMatriculausu());
        usuario.setContrasenausu(
                passwordEncoder.encode(request.getContrasenausu())
        );
        usuario.setClvRol("ROL002");
        usuario.setEstadousu("ACTIVO");

        repository.save(usuario);

        return new RegistroUsuarioResponse(
                true,
                "Usuario registrado correctamente."
        );

    }
    
    
    public void desactivarUsuario(String clvUsuario){

        Usuario usuario =
                repository.findById(clvUsuario)
                .orElse(null);

        if(usuario != null){

            usuario.setEstadousu("INACTIVO");

            repository.save(usuario);

        }

    }
    
    public CambiarPasswordResponse cambiarPassword(CambiarPasswordRequest request){

        CambiarPasswordResponse response = new CambiarPasswordResponse();

        Optional<Usuario> usuarioOpt =
                repository.findById(request.getClvUsuario());

        if(usuarioOpt.isEmpty()){

            response.setSuccess(false);
            response.setMensaje("Usuario no encontrado.");

            return response;

        }

        Usuario usuario = usuarioOpt.get();

        if(!passwordEncoder.matches(
                request.getPasswordActual(),
                usuario.getContrasenausu())){

            response.setSuccess(false);
            response.setMensaje("La contraseña actual es incorrecta.");

            return response;

        }

        if(!request.getPasswordNueva()
                .equals(request.getConfirmarPassword())){

            response.setSuccess(false);
            response.setMensaje("Las contraseñas no coinciden.");

            return response;

        }

        if(passwordEncoder.matches(
                request.getPasswordNueva(),
                usuario.getContrasenausu())){

            response.setSuccess(false);
            response.setMensaje("La nueva contraseña debe ser diferente.");

            return response;

        }

        usuario.setContrasenausu(
                passwordEncoder.encode(request.getPasswordNueva())
        );

        repository.save(usuario);

        response.setSuccess(true);
        response.setMensaje("Contraseña actualizada correctamente.");

        return response;

    }

}
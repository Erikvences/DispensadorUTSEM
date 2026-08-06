package com.utsem.app.controller;

import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.utsem.app.dto.CambiarPasswordRequest;
import com.utsem.app.dto.CambiarPasswordResponse;
import com.utsem.app.dto.RegistroUsuarioRequest;
import com.utsem.app.dto.RegistroUsuarioResponse;
import com.utsem.app.model.Usuario;
import com.utsem.app.service.UsuarioService;

@RestController
@RequestMapping("/api/usuarios")
public class UsuarioController {

    private final UsuarioService service;

    public UsuarioController(UsuarioService service) {
        this.service = service;
    }
    
    @GetMapping
    public ResponseEntity<List<Usuario>> obtenerUsuarios() {

        return ResponseEntity.ok(
                service.obtenerUsuarios()
        );

    }

    @GetMapping("/{clvUsuario}")
    public ResponseEntity<Usuario> obtenerUsuario(
            @PathVariable String clvUsuario) {

        Usuario usuario = service.obtenerUsuario(clvUsuario);

        if (usuario == null) {
            return ResponseEntity.notFound().build();
        }

        return ResponseEntity.ok(usuario);

    }
    
    @PutMapping
    public ResponseEntity<Usuario> actualizarUsuario(
            @RequestBody Usuario usuario){

        Usuario actualizado =
                service.actualizarUsuario(usuario);

        if(actualizado == null){

            return ResponseEntity.notFound().build();

        }

        return ResponseEntity.ok(actualizado);

    }
    
    @PostMapping("/registro")
    public ResponseEntity<RegistroUsuarioResponse> registrarUsuario(
            @RequestBody RegistroUsuarioRequest request){

        RegistroUsuarioResponse response =
                service.registrarUsuario(request);

        return ResponseEntity.ok(response);

    }
    
    @DeleteMapping("/{clvUsuario}")
    public ResponseEntity<Void> eliminarUsuario(
            @PathVariable String clvUsuario){

        service.desactivarUsuario(clvUsuario);

        return ResponseEntity.noContent().build();

    }
    
    @PostMapping("/cambiar-password")
    public ResponseEntity<CambiarPasswordResponse> cambiarPassword(
            @RequestBody CambiarPasswordRequest request){

        CambiarPasswordResponse response =
                service.cambiarPassword(request);

        if(!response.isSuccess()){

            return ResponseEntity.badRequest().body(response);

        }

        return ResponseEntity.ok(response);

    }

}

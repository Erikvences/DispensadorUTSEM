package com.utsem.app.service;

import java.util.List;
import java.util.Optional;
import java.util.regex.Pattern;

import org.springframework.dao.DataIntegrityViolationException;

import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;

import com.utsem.app.dto.CambiarPasswordRequest;
import com.utsem.app.dto.CambiarPasswordResponse;
import com.utsem.app.dto.RegistroUsuarioRequest;
import com.utsem.app.dto.RegistroUsuarioResponse;
import com.utsem.app.model.Usuario;
import com.utsem.app.repository.UsuarioRepository;

@Service
public class UsuarioService {

    private static final Pattern NOMBRE_VALIDO = Pattern.compile("^[\\p{L} ]{2,50}$");
    private static final Pattern MATRICULA_VALIDA = Pattern.compile("^[A-Za-z0-9]{1,20}$");

    private final UsuarioRepository repository;
    private final BCryptPasswordEncoder passwordEncoder;

    public UsuarioService(UsuarioRepository repository, BCryptPasswordEncoder passwordEncoder) {
        this.repository = repository;
        this.passwordEncoder = passwordEncoder;
    }

    public List<Usuario> obtenerUsuarios() {
        return repository.findAll();
    }

    public Usuario obtenerUsuario(String clvUsuario) {
        return repository.findById(clvUsuario).orElse(null);
    }

    public Usuario actualizarUsuario(Usuario usuario) {
        if (usuario == null || usuario.getClvUsuario() == null || usuario.getClvUsuario().isBlank()) {
            throw new IllegalArgumentException("Usuario requerido.");
        }

        String validacion = validarDatosUsuario(
                usuario.getNombreusu(),
                usuario.getApepatusu(),
                usuario.getApematusu(),
                usuario.getMatriculausu());

        if (validacion != null) {
            throw new IllegalArgumentException(validacion);
        }

        Usuario actual = repository.findById(usuario.getClvUsuario()).orElse(null);

        if (actual == null) {
            throw new IllegalArgumentException("El usuario no existe.");
        }

        actual.setNombreusu(usuario.getNombreusu().trim());
        actual.setApepatusu(usuario.getApepatusu().trim());
        actual.setApematusu(usuario.getApematusu().trim());

        return repository.save(actual);
    }

    public RegistroUsuarioResponse registrarUsuario(RegistroUsuarioRequest request) {
        if (request == null) {
            return new RegistroUsuarioResponse(false, "Datos de usuario requeridos.");
        }

        String validacion = validarDatosUsuario(
                request.getNombreusu(),
                request.getApepatusu(),
                request.getApematusu(),
                request.getMatriculausu());

        if (validacion != null) {
            return new RegistroUsuarioResponse(false, validacion);
        }

        if (request.getContrasenausu() == null || request.getContrasenausu().isBlank()) {
            return new RegistroUsuarioResponse(false, "La contraseña es obligatoria.");
        }

        String matricula = request.getMatriculausu().trim();

        if (repository.existsByMatriculausu(matricula)) {
            return new RegistroUsuarioResponse(false, "La matrícula ya está registrada.");
        }

        if (!passwordValida(request.getContrasenausu())) {
            return new RegistroUsuarioResponse(false, "La contraseña debe incluir mayúscula, minúscula y número.");
        }

        Usuario usuario = new Usuario();

        usuario.setClvUsuario(generarClvUsuarioUnica());
        usuario.setNombreusu(request.getNombreusu().trim());
        usuario.setApepatusu(request.getApepatusu().trim());
        usuario.setApematusu(request.getApematusu().trim());
        usuario.setMatriculausu(matricula);
        usuario.setContrasenausu(passwordEncoder.encode(request.getContrasenausu().trim()));
        usuario.setClvRol("ROL002");
        usuario.setEstadousu("ACTIVO");

        try {
            repository.save(usuario);
        } catch (DataIntegrityViolationException ex) {
            throw new IllegalArgumentException("No se pudo registrar el usuario por conflicto de datos.");
        }

        return new RegistroUsuarioResponse(true, "Usuario registrado correctamente.");
    }

    public boolean desactivarUsuario(String clvUsuario) {
        if (clvUsuario == null || clvUsuario.isBlank()) {
            throw new IllegalArgumentException("El identificador del usuario es obligatorio.");
        }

        List<Usuario> usuariosActivos = repository.findAll().stream()
                .filter(usuario -> "ACTIVO".equalsIgnoreCase(usuario.getEstadousu()))
                .toList();

        if (usuariosActivos.size() <= 1 && "ACTIVO".equalsIgnoreCase(usuariosActivos.stream().findFirst().map(Usuario::getClvUsuario).orElse(null))) {
            throw new IllegalArgumentException("No se puede eliminar el único administrador activo.");
        }

        Usuario usuario = repository.findById(clvUsuario).orElse(null);

        if (usuario == null) {
            throw new IllegalArgumentException("El usuario no existe.");
        }

        if (!"ACTIVO".equalsIgnoreCase(usuario.getEstadousu())) {
            throw new IllegalArgumentException("El usuario ya está inactivo o no existe.");
        }

        usuario.setEstadousu("INACTIVO");
        repository.save(usuario);
        return true;
    }

    public CambiarPasswordResponse cambiarPassword(CambiarPasswordRequest request) {
        CambiarPasswordResponse response = new CambiarPasswordResponse();

        if (request == null) {
            response.setSuccess(false);
            response.setMensaje("Datos de solicitud requeridos.");
            return response;
        }

        Optional<Usuario> usuarioOpt = repository.findById(request.getClvUsuario());

        if (usuarioOpt.isEmpty()) {
            response.setSuccess(false);
            response.setMensaje("Usuario no encontrado.");
            return response;
        }

        Usuario usuario = usuarioOpt.get();

        if (!passwordEncoder.matches(request.getPasswordActual(), usuario.getContrasenausu())) {
            response.setSuccess(false);
            response.setMensaje("La contraseña actual es incorrecta.");
            return response;
        }

        if (!request.getPasswordNueva().equals(request.getConfirmarPassword())) {
            response.setSuccess(false);
            response.setMensaje("Las contraseñas no coinciden.");
            return response;
        }

        if (!passwordValida(request.getPasswordNueva())) {
            response.setSuccess(false);
            response.setMensaje("La nueva contraseña debe incluir mayúscula, minúscula y número.");
            return response;
        }

        if (passwordEncoder.matches(request.getPasswordNueva(), usuario.getContrasenausu())) {
            response.setSuccess(false);
            response.setMensaje("La nueva contraseña debe ser diferente.");
            return response;
        }

        usuario.setContrasenausu(passwordEncoder.encode(request.getPasswordNueva().trim()));
        repository.save(usuario);

        response.setSuccess(true);
        response.setMensaje("Contrasena actualizada correctamente.");

        return response;
    }

    private String validarDatosUsuario(String nombre, String apePat, String apeMat, String matricula) {
        if (!nombreValido(nombre) || !nombreValido(apePat)) {
            return "El nombre y el apellido paterno deben tener mínimo 2 caracteres y solo letras.";
        }

        if (apeMat != null && !apeMat.isBlank() && !nombreValido(apeMat)) {
            return "El apellido materno solo debe contener letras y espacios.";
        }

        if (matricula == null || !MATRICULA_VALIDA.matcher(matricula.trim()).matches()) {
            return "La matrícula debe contener exactamente 10 dígitos.";
        }

        return null;
    }

    private boolean passwordValida(String valor) {
        return valor != null && valor.trim().length() >= 8 && valor.matches("^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d).+$") ;
    }

    private boolean nombreValido(String valor) {
        return valor != null
                && NOMBRE_VALIDO.matcher(valor.trim()).matches()
                && !contienePatronPeligroso(valor);
    }

    private boolean contienePatronPeligroso(String valor) {
        String normalizado = valor.toLowerCase();
        return normalizado.contains("<")
                || normalizado.contains(">")
                || normalizado.contains("drop table")
                || normalizado.contains(" or ")
                || normalizado.contains("--")
                || normalizado.contains(";");
    }

    private String generarClvUsuarioUnica() {
        String clvUsuario;
        do {
            clvUsuario = "USR" + java.util.UUID.randomUUID().toString().replace("-", "").substring(0, 7).toUpperCase();
        } while (repository.existsById(clvUsuario));
        return clvUsuario;
    }
}

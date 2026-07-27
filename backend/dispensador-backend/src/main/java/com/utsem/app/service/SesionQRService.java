package com.utsem.app.service;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.LocalTime;
import java.util.Optional;
import java.util.UUID;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.utsem.app.dto.FinalizarSesionRequest;
import com.utsem.app.dto.FinalizarSesionResponse;
import com.utsem.app.dto.GenerarSesionRequest;
import com.utsem.app.dto.SesionResponse;
import com.utsem.app.dto.ValidarQRResponse;
import com.utsem.app.model.Dispensador;
import com.utsem.app.model.RegistroConsumo;
import com.utsem.app.model.SesionQR;
import com.utsem.app.repository.DispensadorRepository;
import com.utsem.app.repository.RegistroConsumoRepository;
import com.utsem.app.repository.SesionQRRepository;
import com.utsem.app.util.GeneradorClaves;

@Service
public class SesionQRService {

    private final SesionQRRepository repository;
    private final DispensadorRepository dispensadorRepository;
    private final RegistroConsumoRepository registroConsumoRepository;

    public SesionQRService(
            SesionQRRepository repository,
            DispensadorRepository dispensadorRepository,
            RegistroConsumoRepository registroConsumoRepository) {

        this.repository = repository;
        this.dispensadorRepository = dispensadorRepository;
        this.registroConsumoRepository = registroConsumoRepository;

    }

    public SesionResponse generarSesion(GenerarSesionRequest request) {

        Optional<SesionQR> existente =
                repository.findByClvUsuarioAndEstado(
                        request.getClvUsuario(),
                        "ACTIVA"
                );

        if (existente.isPresent()) {

            SesionQR sesion = existente.get();

            if (sesion.getFechaExpiracion().isAfter(LocalDateTime.now())) {

                SesionResponse response = new SesionResponse();

                response.setTokenQR(sesion.getTokenQR());
                response.setLitros(sesion.getLitros());
                response.setFechaExpiracion(sesion.getFechaExpiracion());
                response.setEstado(sesion.getEstado());

                return response;

            }

            sesion.setEstado("EXPIRADA");
            repository.save(sesion);

        }

        SesionQR nueva = new SesionQR();

        nueva.setClvSesion(UUID.randomUUID().toString().substring(0, 10));

        nueva.setTokenQR(GeneradorClaves.generarTokenQR());

        nueva.setLitros(request.getLitros());

        nueva.setFechaCreacion(LocalDateTime.now());

        nueva.setFechaExpiracion(LocalDateTime.now().plusMinutes(3));

        nueva.setEstado("ACTIVA");

        nueva.setClvUsuario(request.getClvUsuario());

        nueva.setClvDispensador("DIS001");

        repository.save(nueva);

        SesionResponse response = new SesionResponse();

        response.setTokenQR(nueva.getTokenQR());

        response.setLitros(nueva.getLitros());

        response.setFechaExpiracion(nueva.getFechaExpiracion());

        response.setEstado(nueva.getEstado());

        return response;

    }
    
    public SesionResponse obtenerSesionActiva(String clvUsuario){

        Optional<SesionQR> sesion =
                repository.findByClvUsuarioAndEstado(
                        clvUsuario,
                        "ACTIVA"
                );

        if(sesion.isEmpty()){

            return null;

        }

        SesionQR actual = sesion.get();

        if(actual.getFechaExpiracion().isBefore(LocalDateTime.now())){

            actual.setEstado("EXPIRADA");

            repository.save(actual);

            return null;

        }

        SesionResponse response = new SesionResponse();

        response.setTokenQR(actual.getTokenQR());
        response.setLitros(actual.getLitros());
        response.setFechaExpiracion(actual.getFechaExpiracion());
        response.setEstado(actual.getEstado());

        return response;

    }
    
    public ValidarQRResponse validarQR(String tokenQR) {

        ValidarQRResponse response = new ValidarQRResponse();

        Optional<SesionQR> sesion = repository.findByTokenQR(tokenQR);

        if (sesion.isEmpty()) {
            response.setSuccess(false);
            response.setMensaje("QR no encontrado.");
            return response;
        }

        SesionQR actual = sesion.get();

        if ("UTILIZADA".equals(actual.getEstado())) {
            response.setSuccess(false);
            response.setMensaje("Este QR ya fue utilizado.");
            return response;
        }

        if (!"ACTIVA".equals(actual.getEstado())) {
            response.setSuccess(false);
            response.setMensaje("La sesión no está activa.");
            return response;
        }

        if (actual.getFechaExpiracion().isBefore(LocalDateTime.now())) {

            actual.setEstado("EXPIRADA");
            repository.save(actual);

            response.setSuccess(false);
            response.setMensaje("El QR ha expirado.");
            return response;
        }

        response.setSuccess(true);
        response.setMensaje("QR válido. Coloque su botella.");
        response.setTokenQR(actual.getTokenQR());
        response.setLitros(actual.getLitros());
        response.setEstado(actual.getEstado());
        response.setFechaExpiracion(actual.getFechaExpiracion());

        return response;
    }
    @Transactional
    public FinalizarSesionResponse finalizarSesion(FinalizarSesionRequest request) {

        FinalizarSesionResponse response = new FinalizarSesionResponse();

        if (request == null ||
                request.getTokenQR() == null ||
                request.getTokenQR().isBlank()) {

            response.setSuccess(false);
            response.setMensaje("Token QR requerido.");

            return response;

        }

        if (request.getLitrosReales() == null ||
                request.getLitrosReales() < 0 ||
                request.getTiempoDispensacion() == null ||
                request.getTiempoDispensacion() < 0 ||
                request.getPulsosSensor() == null ||
                request.getPulsosSensor() < 0) {

            response.setSuccess(false);
            response.setMensaje("Datos de dispensacion invalidos.");

            return response;

        }

        Optional<SesionQR> sesion =
                repository.findByTokenQR(request.getTokenQR());

        if (sesion.isEmpty()) {

            response.setSuccess(false);
            response.setMensaje("Sesion QR no encontrada.");

            return response;

        }

        SesionQR actual = sesion.get();

        if (!actual.getEstado().equals("ACTIVA")) {

            response.setSuccess(false);
            response.setMensaje("La sesion QR no esta activa.");
            response.setEstadoSesion(actual.getEstado());

            return response;

        }

        if (actual.getFechaExpiracion().isBefore(LocalDateTime.now())) {

            actual.setEstado("EXPIRADA");
            repository.save(actual);

            response.setSuccess(false);
            response.setMensaje("La sesion QR esta expirada.");
            response.setEstadoSesion(actual.getEstado());

            return response;

        }

        Optional<Dispensador> dispensadorOpt =
                dispensadorRepository.findById(actual.getClvDispensador());

        if (dispensadorOpt.isEmpty()) {

            response.setSuccess(false);
            response.setMensaje("Dispensador no encontrado.");

            return response;

        }

        Dispensador dispensador = dispensadorOpt.get();

        double nuevoVolumen = Math.max(
                0,
                dispensador.getVolumenActual() - request.getLitrosReales()
        );

        String estadoProceso = request.getEstadoProceso();

        if (estadoProceso == null || estadoProceso.isBlank()) {

            estadoProceso = "COMPLETADA";

        }

        RegistroConsumo registro = new RegistroConsumo();

        registro.setClvRegistro(UUID.randomUUID().toString().substring(0, 10));
        registro.setClvUsuario(actual.getClvUsuario());
        registro.setClvDispensador(actual.getClvDispensador());
        registro.setClvSesion(actual.getClvSesion());
        registro.setLitrosSolicitados(actual.getLitros());
        registro.setLitrosReales(request.getLitrosReales());
        registro.setTiempoDispensacion(request.getTiempoDispensacion());
        registro.setPulsosSensor(request.getPulsosSensor());
        registro.setFecha(LocalDate.now());
        registro.setHora(LocalTime.now());
        registro.setEstado(estadoProceso);

        registroConsumoRepository.save(registro);

        dispensador.setVolumenActual(nuevoVolumen);
        dispensador.setFechaActualizacion(LocalDateTime.now());

        dispensadorRepository.save(dispensador);

        actual.setEstado("UTILIZADA");
        repository.save(actual);

        response.setSuccess(true);
        response.setMensaje("Dispensacion finalizada correctamente.");
        response.setEstadoSesion(actual.getEstado());
        response.setClvRegistro(registro.getClvRegistro());
        response.setVolumenActual(dispensador.getVolumenActual());

        return response;

    }
    
    

}

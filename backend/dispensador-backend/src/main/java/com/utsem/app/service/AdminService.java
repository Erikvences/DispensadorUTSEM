package com.utsem.app.service;

import java.time.LocalDate;
import java.util.List;

import org.springframework.stereotype.Service;

import com.utsem.app.dto.DashboardAdminResponse;
import com.utsem.app.dto.HistorialConsumoDTO;
import com.utsem.app.model.Dispensador;
import com.utsem.app.repository.DispensadorRepository;
import com.utsem.app.repository.RegistroConsumoRepository;
import com.utsem.app.repository.UsuarioRepository;

@Service
public class AdminService {

    private final UsuarioRepository usuarioRepository;
    private final DispensadorRepository dispensadorRepository;
    private final RegistroConsumoRepository registroRepository;

    public AdminService(
            UsuarioRepository usuarioRepository,
            DispensadorRepository dispensadorRepository,
            RegistroConsumoRepository registroRepository) {

        this.usuarioRepository = usuarioRepository;
        this.dispensadorRepository = dispensadorRepository;
        this.registroRepository = registroRepository;

    }

    public DashboardAdminResponse obtenerDashboard(){

        DashboardAdminResponse response =
                new DashboardAdminResponse();

        Dispensador dispensador =
                dispensadorRepository.findById("DIS001").orElse(null);

        if(dispensador != null){

            response.setVolumenActual(
                    dispensador.getVolumenActual());

            response.setCapacidadTanque(
                    dispensador.getCapacidadLitros());
            
            int porcentaje = (int) (

            	    (dispensador.getVolumenActual() * 100)

            	    / dispensador.getCapacidadLitros()

            	);

            	response.setPorcentajeTanque(porcentaje);

            response.setEstadoDispensador(
                    dispensador.getEstado());

        }

        response.setTotalUsuarios(
                usuarioRepository.count());

        LocalDate hoy = LocalDate.now();

        Double litros =
                registroRepository.obtenerLitros(hoy, hoy);

        Long llenados =
                registroRepository.obtenerLlenados(hoy, hoy);

        response.setLlenadosHoy(

            llenados == null ? 0 : llenados

        );

        response.setLitrosHoy(
                litros == null ? 0 : litros);

        response.setAlertas(0L);

        return response;

    }

    
    public List<HistorialConsumoDTO> obtenerHistorial(){

        return registroRepository.obtenerHistorial();

    }
}
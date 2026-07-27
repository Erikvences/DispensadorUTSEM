package com.utsem.app.service;

import java.util.ArrayList;

import org.springframework.stereotype.Service;

import com.utsem.app.dto.*;

@Service
public class DashboardService {

    public DashboardResponse obtenerDashboard() {

        DashboardResponse dashboard = new DashboardResponse();

        dashboard.setNivelActual(16);

        dashboard.setCapacidad(20);

        dashboard.setEstado("Disponible");

        dashboard.setUsuarios(35);

        dashboard.setAlertas(2);

        dashboard.setConsumoHoy(48);

        dashboard.setGrafica(new ArrayList<>());

        dashboard.getGrafica().add(
                new ConsumoSemanalResponse("Lun", 35));

        dashboard.getGrafica().add(
                new ConsumoSemanalResponse("Mar", 28));

        dashboard.getGrafica().add(
                new ConsumoSemanalResponse("Mié", 42));

        dashboard.getGrafica().add(
                new ConsumoSemanalResponse("Jue", 39));

        dashboard.getGrafica().add(
                new ConsumoSemanalResponse("Vie", 52));

        dashboard.setActividad(new ArrayList<>());

        dashboard.getActividad().add(

                new ActividadResponse(

                        "Usuario USR005 realizó una recarga",

                        "Hace 8 minutos",

                        "RECARGA")

        );

        dashboard.getActividad().add(

                new ActividadResponse(

                        "Tanque actualizado",

                        "Hace 20 minutos",

                        "TANQUE")

        );

        return dashboard;

    }

}
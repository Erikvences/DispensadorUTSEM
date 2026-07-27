package com.utsem.app.dto;

import com.fasterxml.jackson.annotation.JsonAlias;

public class FinalizarSesionRequest {

    private String tokenQR;
    private Double litrosReales;
    private Integer tiempoDispensacion;
    private Integer pulsosSensor;

    @JsonAlias("estado")
    private String estadoProceso;

    public FinalizarSesionRequest() {
    }

    public String getTokenQR() {
        return tokenQR;
    }

    public void setTokenQR(String tokenQR) {
        this.tokenQR = tokenQR;
    }

    public Double getLitrosReales() {
        return litrosReales;
    }

    public void setLitrosReales(Double litrosReales) {
        this.litrosReales = litrosReales;
    }

    public Integer getTiempoDispensacion() {
        return tiempoDispensacion;
    }

    public void setTiempoDispensacion(Integer tiempoDispensacion) {
        this.tiempoDispensacion = tiempoDispensacion;
    }

    public Integer getPulsosSensor() {
        return pulsosSensor;
    }

    public void setPulsosSensor(Integer pulsosSensor) {
        this.pulsosSensor = pulsosSensor;
    }

    public String getEstadoProceso() {
        return estadoProceso;
    }

    public void setEstadoProceso(String estadoProceso) {
        this.estadoProceso = estadoProceso;
    }

}

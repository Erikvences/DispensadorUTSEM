package com.utsem.app.dto;

public class FinalizarSesionResponse {

    private boolean success;
    private String mensaje;
    private String estadoSesion;
    private String clvRegistro;
    private Double volumenActual;

    public FinalizarSesionResponse() {
    }

    public boolean isSuccess() {
        return success;
    }

    public void setSuccess(boolean success) {
        this.success = success;
    }

    public String getMensaje() {
        return mensaje;
    }

    public void setMensaje(String mensaje) {
        this.mensaje = mensaje;
    }

    public String getEstadoSesion() {
        return estadoSesion;
    }

    public void setEstadoSesion(String estadoSesion) {
        this.estadoSesion = estadoSesion;
    }

    public String getClvRegistro() {
        return clvRegistro;
    }

    public void setClvRegistro(String clvRegistro) {
        this.clvRegistro = clvRegistro;
    }

    public Double getVolumenActual() {
        return volumenActual;
    }

    public void setVolumenActual(Double volumenActual) {
        this.volumenActual = volumenActual;
    }

}

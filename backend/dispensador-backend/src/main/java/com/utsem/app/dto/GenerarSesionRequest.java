package com.utsem.app.dto;

public class GenerarSesionRequest {

    private String clvUsuario;
    private Double litros;

    public GenerarSesionRequest() {
    }

    public String getClvUsuario() {
        return clvUsuario;
    }

    public void setClvUsuario(String clvUsuario) {
        this.clvUsuario = clvUsuario;
    }

    public Double getLitros() {
        return litros;
    }

    public void setLitros(Double litros) {
        this.litros = litros;
    }
}
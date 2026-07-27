package com.utsem.app.dto;

public class RegistroUsuarioRequest {

    private String nombreusu;
    private String apepatusu;
    private String apematusu;
    private String matriculausu;
    private String contrasenausu;

    public RegistroUsuarioRequest() {
    }

    public String getNombreusu() {
        return nombreusu;
    }

    public void setNombreusu(String nombreusu) {
        this.nombreusu = nombreusu;
    }

    public String getApepatusu() {
        return apepatusu;
    }

    public void setApepatusu(String apepatusu) {
        this.apepatusu = apepatusu;
    }

    public String getApematusu() {
        return apematusu;
    }

    public void setApematusu(String apematusu) {
        this.apematusu = apematusu;
    }

    public String getMatriculausu() {
        return matriculausu;
    }

    public void setMatriculausu(String matriculausu) {
        this.matriculausu = matriculausu;
    }

    public String getContrasenausu() {
        return contrasenausu;
    }

    public void setContrasenausu(String contrasenausu) {
        this.contrasenausu = contrasenausu;
    }

}
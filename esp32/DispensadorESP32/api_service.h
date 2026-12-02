#ifndef API_SERVICE_H
#define API_SERVICE_H

#include "models.h"

bool probarConexion();

ValidacionQR validarQR(String tokenQR);

bool finalizarSesionQR(
    String tokenQR,
    float litrosReales,
    int tiempoDispensacion,
    int pulsosSensor
);

bool pausarSesionQR(String tokenQR);

bool reanudarSesionQR(String tokenQR);

enum ResultadoCancelacion {
    CANCELACION_CONFIRMADA,
    CANCELACION_REINTENTAR,
    CANCELACION_ERROR
};

ResultadoCancelacion cancelarSesionQR(String tokenQR, String motivo);

bool actualizarNivelTanque(
    float volumenActual
);

DispensadorStatus obtenerDispensador();

#endif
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

#endif
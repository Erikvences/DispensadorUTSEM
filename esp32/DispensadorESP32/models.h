#ifndef MODELS_H
#define MODELS_H

#include <Arduino.h>

struct ValidacionQR {

    bool success;
    String mensaje;
    String tokenQR;
    double litros;
    String estado;

};

struct DispensadorStatus {

    float volumenActual;
    float capacidadLitros;
    String estado;
    String nombre;

};

#endif
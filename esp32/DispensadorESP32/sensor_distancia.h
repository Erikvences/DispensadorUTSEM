#ifndef SENSOR_DISTANCIA_H
#define SENSOR_DISTANCIA_H

#include <Arduino.h>

void iniciarSensorDistancia();

float obtenerDistancia();

bool botellaDetectada(float distancia);

#endif

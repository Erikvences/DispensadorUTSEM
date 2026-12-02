#ifndef SENSOR_DISTANCIA_H
#define SENSOR_DISTANCIA_H

#include <Arduino.h>

constexpr float DISTANCIA_DETECCION_CM = 15.0;
constexpr int LECTURAS_ESTABLES_BOTELLA = 7;

void iniciarSensorDistancia();

float obtenerDistancia();

bool botellaDetectada(float distancia);

#endif

#include <Arduino.h>
#include "sensor_nivel.h"
#include <math.h>
#define TRIG_PIN 27
#define ECHO_PIN 35

const float ALTURA_TANQUE = 45.0;      // cm
const float CAPACIDAD_TANQUE = 15.0;   // litros

float litrosActuales = 0;
float porcentajeActual = 0;

float ultimoLitroEnviado = -1;

unsigned long ultimaMedicion = 0;


float medirDistancia() {

    digitalWrite(TRIG_PIN, LOW);
    delayMicroseconds(2);

    digitalWrite(TRIG_PIN, HIGH);
    delayMicroseconds(10);

    digitalWrite(TRIG_PIN, LOW);

    long duracion = pulseIn(ECHO_PIN, HIGH, 30000);

    if (duracion == 0) {

        return -1;

    }

    return duracion * 0.0343 / 2.0;

}

void iniciarSensorNivel() {

    pinMode(TRIG_PIN, OUTPUT);

    pinMode(ECHO_PIN, INPUT);

}

void actualizarSensorNivel() {

    if (millis() - ultimaMedicion < 2000) {

        return;

    }

    ultimaMedicion = millis();

    float distancia = medirDistancia();

    if (distancia < 0) {

        return;

    }

    float nivel = ALTURA_TANQUE - distancia;

    if (nivel < 0)
        nivel = 0;

    if (nivel > ALTURA_TANQUE)
        nivel = ALTURA_TANQUE;

    litrosActuales =

        (nivel * CAPACIDAD_TANQUE)

        / ALTURA_TANQUE;

    porcentajeActual =

        (litrosActuales * 100.0)

        / CAPACIDAD_TANQUE;

}

float obtenerLitrosTanque() {

    return litrosActuales;

}

float obtenerPorcentajeTanque() {

    return porcentajeActual;

}

bool nivelCambio() {

    if (fabs(litrosActuales - ultimoLitroEnviado) >= 0.2) {

        ultimoLitroEnviado = litrosActuales;

        return true;

    }

    return false;

}
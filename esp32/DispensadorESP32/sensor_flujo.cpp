#include "sensor_flujo.h"

#define FLOW_PIN 26

volatile unsigned long pulsos = 0;

void IRAM_ATTR contarPulsos() {

    pulsos++;

}

void iniciarSensorFlujo() {

    pinMode(FLOW_PIN, INPUT_PULLUP);

    attachInterrupt(
        digitalPinToInterrupt(FLOW_PIN),
        contarPulsos,
        FALLING
    );

}

unsigned long obtenerPulsos() {

    return pulsos;

}

void reiniciarPulsos() {

    noInterrupts();

    pulsos = 0;

    interrupts();

}
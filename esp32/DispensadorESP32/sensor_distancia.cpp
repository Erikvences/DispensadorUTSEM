#include "sensor_distancia.h"

#define TRIG_PIN 33
#define ECHO_PIN 32

void iniciarSensorDistancia() {

    pinMode(TRIG_PIN, OUTPUT);
    pinMode(ECHO_PIN, INPUT);

}

float obtenerDistancia() {

    float suma = 0;
    int lecturasValidas = 0;

    for (int i = 0; i < 3; i++) {

        digitalWrite(TRIG_PIN, LOW);
        delayMicroseconds(2);

        digitalWrite(TRIG_PIN, HIGH);
        delayMicroseconds(10);

        digitalWrite(TRIG_PIN, LOW);

        long duracion = pulseIn(ECHO_PIN, HIGH, 30000);

        if (duracion == 0) {
            continue;
        }

        float distancia = duracion * 0.0343 / 2;

        if (distancia >= 2 && distancia <= 400) {

            suma += distancia;
            lecturasValidas++;

        }

        delay(10);

    }

    if (lecturasValidas == 0) {
        return 999.0;
    }

    return suma / lecturasValidas;
}

bool botellaDetectada(float distancia) {

    static bool detectada = false;
    static int contadorDeteccion = 0;
    static int contadorRetiro = 0;

    if (!detectada) {

        if (distancia < 15.0) {

            contadorDeteccion++;

            if (contadorDeteccion >= 7) {
                detectada = true;
                contadorDeteccion = 0;
            }

        } else {

            contadorDeteccion = 0;

        }

    } else {

        if (distancia > 18.0) {

            contadorRetiro++;

            if (contadorRetiro >= 7) {
                detectada = false;
                contadorRetiro = 0;
            }

        } else {

            contadorRetiro = 0;

        }

    }

    return detectada;
}
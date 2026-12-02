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
        return -1.0;
    }

    return suma / lecturasValidas;
}

bool botellaDetectada(float distancia) {

    static bool detectada = false;
    static int contadorDeteccion = 0;
    static int contadorRetiro = 0;

    if (!(distancia >= 2.0 && distancia <= 400.0)) {
        contadorDeteccion = 0;
        contadorRetiro = 0;
        return detectada;
    }

    if (!detectada) {

        if (distancia < DISTANCIA_DETECCION_CM) {

            contadorDeteccion++;

            if (contadorDeteccion >= LECTURAS_ESTABLES_BOTELLA) {
                detectada = true;
                contadorDeteccion = 0;
            }

        } else {

            contadorDeteccion = 0;

        }

    } else {

        if (distancia > 18.0) {

            contadorRetiro++;

            if (contadorRetiro >= LECTURAS_ESTABLES_BOTELLA) {
                detectada = false;
                contadorRetiro = 0;
            }

        } else {

            contadorRetiro = 0;

        }

    }

    return detectada;
}
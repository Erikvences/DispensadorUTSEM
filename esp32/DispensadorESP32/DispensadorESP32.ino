#include "display.h"
#include "wifi_manager.h"
#include "api_service.h"
#include "qr_reader.h"
#include "sensor_distancia.h"
#include "relay.h"
#include "sensor_flujo.h"

//========================
// CONFIGURACIÓN
//========================
enum Estado {

    ESPERANDO_QR,
    ESPERANDO_BOTELLA,
    DISPENSANDO,
    ESPERANDO_RETIRO

};

Estado estado = ESPERANDO_QR;

const unsigned long PULSOS_1L = 5300;
const unsigned long PULSOS_15L = 7500;

unsigned long tiempoInicio = 0;
unsigned long tiempoFin = 0;

unsigned long pulsosObjetivo = 0;

ValidacionQR sesionActual;

//========================
// SETUP
//========================
void setup() {

    Serial.begin(115200);

    iniciarPantalla();
    iniciarQR();
    iniciarSensorDistancia();
    iniciarRelay();
    iniciarSensorFlujo();

    pantallaInicio();

    delay(2000);

    conectarWifi();

    if (probarConexion()) {

        pantallaMensaje("Servidor OK");

    } else {

        pantallaMensaje("Sin servidor");

    }

    delay(3000);

    pantallaEsperandoQR();

}

//========================
// LOOP
//========================
void loop() {

    // El sensor SIEMPRE está activo
    float distancia = obtenerDistancia();
    bool detectada = botellaDetectada(distancia);

    switch (estado) {

        //========================
        // ESPERANDO QR
        //========================
        case ESPERANDO_QR: {

            String codigo = leerQR();

            if (codigo != "") {

                pantallaMensaje("Validando...");

                sesionActual = validarQR(codigo);

                if (sesionActual.success) {

                    if (sesionActual.litros == 1.0)
                        pulsosObjetivo = PULSOS_1L;
                    else
                        pulsosObjetivo = PULSOS_15L;

                    pantallaMensaje("Coloque botella");

                    estado = ESPERANDO_BOTELLA;

                } else {

                    pantallaMensaje("QR invalido");

                    delay(2000);

                    pantallaEsperandoQR();

                }

            }

            break;
        }

        //========================
        // ESPERANDO BOTELLA
        //========================
        case ESPERANDO_BOTELLA: {

            if (detectada) {
                pantallaMensaje("Botella detectada");

                Serial.println("Botella detectada");

                reiniciarPulsos();

                tiempoInicio = millis();

                encenderBomba();

                estado = DISPENSANDO;

            }

            break;
        }

        //========================
        // DISPENSANDO
        //========================
        case DISPENSANDO: {

            if (obtenerPulsos() >= pulsosObjetivo) {

                tiempoFin = millis();

                apagarBomba();

                Serial.println("Llenado terminado");

                // Tiempo en segundos
                int tiempo = (int)((tiempoFin - tiempoInicio) / 1000);

                // Registrar el consumo en el backend
                bool enviado = finalizarSesionQR(
                    sesionActual.tokenQR,
                    sesionActual.litros,
                    tiempo,
                    obtenerPulsos()
                );

                if (enviado) {

                    Serial.println("Consumo registrado correctamente.");

                } else {

                    Serial.println("No se pudo registrar el consumo.");

                }

                pantallaMensaje("Retire botella");

                estado = ESPERANDO_RETIRO;

            }

            break;
        }

        //========================
        // ESPERANDO RETIRO
        //========================
        case ESPERANDO_RETIRO: {

            if (!detectada) {

                limpiarQR();

                Serial.println("Botella retirada");

                pantallaEsperandoQR();

                estado = ESPERANDO_QR;

            }

            break;
        }

    }

    delay(50);

}
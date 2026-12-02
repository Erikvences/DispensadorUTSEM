#include "display.h"
#include "wifi_manager.h"
#include "api_service.h"
#include "qr_reader.h"
#include "sensor_distancia.h"
#include "relay.h"
#include "sensor_flujo.h"
#include "sensor_nivel.h"

//========================
// CONFIGURACIÓN
//========================
enum Estado {

    ESPERANDO_QR,
    ESPERANDO_BOTELLA,
    DISPENSANDO,
    VERIFICANDO_SENSOR,
    EN_PAUSA,
    CANCELACION_PENDIENTE,
    ERROR_CANCELACION,
    ESPERANDO_RETIRO

};

Estado estado = ESPERANDO_QR;

const unsigned long PULSOS_1L = 5700;
const unsigned long PULSOS_15L = 7900;
const unsigned long TIEMPO_MAXIMO_ESPERA_BOTELLA = 30000; // 30 segundos en ms
const unsigned long TIEMPO_MAXIMO_PAUSA = 300000; // 5 minutos en ms
const unsigned long INTERVALO_REINTENTO_CANCELACION = 10000;
const unsigned long TIEMPO_MAXIMO_VERIFICACION_SENSOR = 5000;

unsigned long tiempoInicio = 0;
unsigned long tiempoFin = 0;
unsigned long tiempoInicioEsperaBotella = 0;
unsigned long tiempoInicioPausa = 0;
unsigned long tiempoInicioVerificacionSensor = 0;

unsigned long pulsosObjetivo = 0;
unsigned long pulsosAntesDepausa = 0;
unsigned int pausasSesion = 0;
int lecturasBotellaVerificacion = 0;
unsigned long ultimoIntentoCancelacion = 0;
String motivoCancelacion;

ValidacionQR sesionActual;
unsigned long ultimoEnvioNivel = 0;

// Pantalla alternante QR / nivel
bool mostrandoNivel = false;
unsigned long ultimoCambioPantalla = 0;
unsigned long ultimoStatusFetch = 0;
const unsigned long TIEMPO_PANTALLA = 5000;
const unsigned long TIEMPO_FETCH_STATUS = 10000;
DispensadorStatus dispensadorStatus;

void iniciarCancelacion(String motivo) {
    motivoCancelacion = motivo;
    ultimoIntentoCancelacion = millis() - INTERVALO_REINTENTO_CANCELACION;
    pantallaMensaje("Cancelacion pendiente");
    estado = CANCELACION_PENDIENTE;
}

void manejarRetiroBotella() {
    Serial.println("Botella retirada durante el dispensado. Pausando...");
    apagarBomba();
    pausasSesion++;
    pulsosAntesDepausa = obtenerPulsos();

    if (pausasSesion >= 2) {
        Serial.println("Segunda retirada. Cancelando la sesión...");
        iniciarCancelacion("RETIRO_REPETIDO_BOTELLA");
        return;
    }

    tiempoInicioPausa = millis();
    if (!pausarSesionQR(sesionActual.tokenQR)) {
        Serial.println("No se pudo pausar la sesión en el servidor.");
        pantallaMensaje("Error del servidor.");
        delay(2000);
        estado = ESPERANDO_QR;
        return;
    }
    pantallaMensaje("Pausa");
    estado = EN_PAUSA;
}

//========================
// SETUP
//========================
void setup() {

    Serial.begin(115200);

    iniciarPantalla();
    iniciarQR();
    iniciarSensorDistancia();
    iniciarSensorNivel();
    iniciarRelay();
    iniciarSensorFlujo();

    pantallaInicio();

    delay(2000);

    conectarWifi();

    if (probarConexion()) {

        pantallaMensaje("Servidor OK");
        dispensadorStatus = obtenerDispensador();

    } else {

        pantallaMensaje("Sin servidor");

    }

    delay(3000);

    ultimoCambioPantalla = millis();
    pantallaEsperandoQR();

}

//========================
// LOOP
//========================
void loop() {

    // Mantener actualizado el nivel del tanque
actualizarSensorNivel();

    // El sensor SIEMPRE está activo
    float distancia = obtenerDistancia();
    bool lecturaValida = distancia >= 2.0 && distancia <= 400.0;
    bool detectada = botellaDetectada(distancia);

    if (estado == DISPENSANDO && (!lecturaValida || !detectada)) {
        apagarBomba();
    }

    if (millis() - ultimoEnvioNivel >= 3000) {

        ultimoEnvioNivel = millis();

        if (nivelCambio()) {
            actualizarNivelTanque(
                obtenerLitrosTanque()
            );
        }
    }

    if (estado == ESPERANDO_QR) {
        if (millis() - ultimoStatusFetch >= TIEMPO_FETCH_STATUS) {
            ultimoStatusFetch = millis();
            DispensadorStatus nuevoStatus = obtenerDispensador();
            if (nuevoStatus.volumenActual >= 0) {
                dispensadorStatus = nuevoStatus;
            }
        }

        if (millis() - ultimoCambioPantalla >= TIEMPO_PANTALLA) {
            ultimoCambioPantalla = millis();
            mostrandoNivel = !mostrandoNivel;
            if (mostrandoNivel) {
                pantallaNivelTanque(
                    dispensadorStatus.volumenActual,
                    dispensadorStatus.capacidadLitros,
                    dispensadorStatus.estado
                );
            } else {
                pantallaEsperandoQR();
            }
        }
    }

switch (estado) {

        //========================
        // ESPERANDO QR
        //========================
        case ESPERANDO_QR: {

            String codigo = leerQR();
            


            if (codigo != "") {
                Serial.println("Iniciando la validación del código QR...");



                pantallaMensaje("Validando...");
delay(2000);
                sesionActual = validarQR(codigo);

                if (sesionActual.success) {

                    pausasSesion = 0;

                    if (sesionActual.litros == 1.0)
                        pulsosObjetivo = PULSOS_1L;
                    else
                        pulsosObjetivo = PULSOS_15L;

                    pantallaMensaje("QR válido");

                    delay(2000);

                    pantallaMensaje("Coloque botella");

                    tiempoInicioEsperaBotella = millis();
                    estado = ESPERANDO_BOTELLA;

                } else {

                    pantallaMensaje("QR inválido");

                    delay(2000);

                    mostrandoNivel = false;
                    ultimoCambioPantalla = millis();
                    pantallaEsperandoQR();

                }

            }

            break;
        }

        //========================
        // ESPERANDO BOTELLA
        //========================
        case ESPERANDO_BOTELLA: {

            if (millis() - tiempoInicioEsperaBotella >= TIEMPO_MAXIMO_ESPERA_BOTELLA) {
                Serial.println("Tiempo de espera agotado. Cancelando la sesión...");

                iniciarCancelacion("");
                break;
            }

            if (lecturaValida && detectada) {
                pantallaMensaje("Botella detectada.");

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

            if (!lecturaValida) {
                Serial.println("Lectura inválida; verificando sensor con la bomba apagada.");
                tiempoInicioVerificacionSensor = millis();
                lecturasBotellaVerificacion = 0;
                pantallaMensaje("Verificando sensor");
                estado = VERIFICANDO_SENSOR;
                break;
            }

            // Si se quita la botella, pausar
            if (!detectada) {
                manejarRetiroBotella();
                break;
            }

            if (obtenerPulsos() >= pulsosObjetivo) {

                tiempoFin = millis();

                apagarBomba();

                Serial.println("Llenado terminado.");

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

                    actualizarSensorNivel();

actualizarNivelTanque(

    obtenerLitrosTanque()

);

                } else {

                    Serial.println("No se pudo registrar el consumo.");

                }

                

                pantallaMensaje("Retire botella");

                estado = ESPERANDO_RETIRO;

            }

            break;
        }

        //========================
        // VERIFICANDO SENSOR
        //========================
        case VERIFICANDO_SENSOR: {
            if (millis() - tiempoInicioVerificacionSensor >= TIEMPO_MAXIMO_VERIFICACION_SENSOR) {
                Serial.println("Sensor sin confirmación. Cancelación sin incidencia.");
                iniciarCancelacion("");
                break;
            }

            if (lecturaValida && !detectada) {
                manejarRetiroBotella();
                break;
            }

            if (lecturaValida && distancia < DISTANCIA_DETECCION_CM) {
                lecturasBotellaVerificacion++;
            } else {
                lecturasBotellaVerificacion = 0;
            }

            if (lecturasBotellaVerificacion >= LECTURAS_ESTABLES_BOTELLA) {
                Serial.println("Sensor recuperado; botella confirmada.");
                pantallaMensaje("Continuando...");
                if (obtenerPulsos() < pulsosObjetivo) {
                    encenderBomba();
                }
                estado = DISPENSANDO;
            }
            break;
        }

        //========================
        // EN PAUSA
        //========================
        case EN_PAUSA: {

            unsigned long tiempoTranscurrido = millis() - tiempoInicioPausa;

            // Si se detecta botella de nuevo, reanudar
            if (lecturaValida && detectada) {
                Serial.println("Botella detectada. Reanudando el dispensado...");
                if (!reanudarSesionQR(sesionActual.tokenQR)) {
                    Serial.println("No se pudo reanudar la sesión en el servidor.");
                    pantallaMensaje("Error del servidor.");
                    delay(2000);
                    break;
                }
                // NO reiniciar pulsos, mantener el contador desde donde se pausó
                encenderBomba();
                pantallaMensaje("Continuando...");
                estado = DISPENSANDO;
                break;
            }

            // Si expira el timeout, cancelar
            if (tiempoTranscurrido >= TIEMPO_MAXIMO_PAUSA) {
                Serial.println("Tiempo de pausa agotado. Cancelando la sesión...");
                iniciarCancelacion("");
                break;
            }

            break;
        }

        //========================
        // CANCELACION PENDIENTE
        //========================
        case CANCELACION_PENDIENTE: {
            if (millis() - ultimoIntentoCancelacion < INTERVALO_REINTENTO_CANCELACION) break;
            ultimoIntentoCancelacion = millis();
            ResultadoCancelacion resultado = cancelarSesionQR(sesionActual.tokenQR, motivoCancelacion);
            if (resultado == CANCELACION_CONFIRMADA) {
                pantallaMensaje("Sesion cancelada");
                delay(2000);
                limpiarQR();
                mostrandoNivel = false;
                ultimoCambioPantalla = millis();
                pantallaEsperandoQR();
                estado = ESPERANDO_QR;
            } else if (resultado == CANCELACION_ERROR) {
                pantallaMensaje("Error: avise al administrador");
                estado = ERROR_CANCELACION;
            }
            break;
        }

        case ERROR_CANCELACION:
            break;

        //========================
        // ESPERANDO RETIRO
        //========================
        case ESPERANDO_RETIRO: {

            if (lecturaValida && !detectada) {

                limpiarQR();

                Serial.println("Botella retirada.");

                mostrandoNivel = false;
                ultimoCambioPantalla = millis();
                pantallaEsperandoQR();

                estado = ESPERANDO_QR;

            }

            break;
        }

    }

    delay(50);
    
    

    

}
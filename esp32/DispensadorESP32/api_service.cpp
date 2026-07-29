#include "api_service.h"
#include "config.h"
#include "models.h"

#include <HTTPClient.h>
#include <WiFi.h>
#include <ArduinoJson.h>

bool probarConexion() {

    HTTPClient http;

    String url = String(SERVER_URL) + "/api/health";

    Serial.println("Conectando a:");
    Serial.println(url);

    http.begin(url);

    int codigo = http.GET();

    Serial.print("Codigo HTTP: ");
    Serial.println(codigo);

    if(codigo > 0){

        String respuesta = http.getString();

        Serial.print("Respuesta: ");
        Serial.println(respuesta);

        http.end();

        return true;

    }

    http.end();

    return false;
}

ValidacionQR validarQR(String tokenQR){

    ValidacionQR resultado;

    HTTPClient http;

    String url = String(SERVER_URL) + "/api/sesionqr/validar";

    http.begin(url);

    http.addHeader("Content-Type", "application/json");

    String body = "{\"tokenQR\":\"" + tokenQR + "\"}";

Serial.print("JSON enviado: ");
Serial.println(body);

int codigo = http.POST(body);

    Serial.print("Codigo HTTP: ");
    Serial.println(codigo);

    if(codigo > 0){

        String respuesta = http.getString();

        Serial.println(respuesta);

        DynamicJsonDocument doc(512);

        deserializeJson(doc, respuesta);

        resultado.success = doc["success"];
        resultado.mensaje = doc["mensaje"].as<String>();
        resultado.tokenQR = doc["tokenQR"].as<String>();
        resultado.litros = doc["litros"];
        resultado.estado = doc["estado"].as<String>();

    }else{

        resultado.success = false;
        resultado.mensaje = "Sin conexion";
        resultado.litros = 0;

    }

    http.end();

    return resultado;

}


bool finalizarSesionQR(
    String tokenQR,
    float litrosReales,
    int tiempoDispensacion,
    int pulsosSensor) {

    HTTPClient http;

    String url = String(SERVER_URL) + "/api/sesionqr/finalizar";

    http.begin(url);

    http.addHeader("Content-Type", "application/json");

    String body =
        "{"
        "\"tokenQR\":\"" + tokenQR + "\","
        "\"litrosReales\":" + String(litrosReales, 2) + ","
        "\"tiempoDispensacion\":" + String(tiempoDispensacion) + ","
        "\"pulsosSensor\":" + String(pulsosSensor) + ","
        "\"estado\":\"COMPLETADA\""
        "}";

    Serial.print("JSON finalizar: ");
Serial.println(body);

    int codigo = http.POST(body);

    Serial.print("Codigo HTTP: ");
Serial.println(codigo);

String respuesta = http.getString();

Serial.println(respuesta);

    if (codigo == 200) {

        Serial.println("Sesion finalizada correctamente");

        http.end();

        return true;

    }

    Serial.print("Error al finalizar: ");
    Serial.println(codigo);

    Serial.println(http.getString());

    http.end();

    return false;

}

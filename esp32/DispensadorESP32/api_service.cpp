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

  if (codigo > 0) {

    String respuesta = http.getString();

    Serial.print("Respuesta: ");
    Serial.println(respuesta);

    http.end();

    return true;
  }

  http.end();

  return false;
}

ValidacionQR validarQR(String tokenQR) {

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

  if (codigo > 0) {

    String respuesta = http.getString();

    Serial.println(respuesta);

    DynamicJsonDocument doc(512);

    deserializeJson(doc, respuesta);

    resultado.success = doc["success"];
    resultado.mensaje = doc["mensaje"].as<String>();
    resultado.tokenQR = doc["tokenQR"].as<String>();
    resultado.litros = doc["litros"];
    resultado.estado = doc["estado"].as<String>();

  } else {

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
    "\"tokenQR\":\""
    + tokenQR + "\","
                "\"litrosReales\":"
    + String(litrosReales, 2) + ","
                                "\"tiempoDispensacion\":"
    + String(tiempoDispensacion) + ","
                                   "\"pulsosSensor\":"
    + String(pulsosSensor) + ","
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

bool actualizarNivelTanque(float volumenActual) {

    HTTPClient http;

    String url = String(SERVER_URL) + "/api/dispensador/nivel";

    http.begin(url);

    http.addHeader("Content-Type", "application/json");

    String body =
        "{"
        "\"volumenActual\":" + String(volumenActual, 2) +
        "}";

    Serial.print("JSON nivel: ");
    Serial.println(body);

    int codigo = http.PUT(body);

    Serial.print("Codigo HTTP: ");
    Serial.println(codigo);

    if (codigo == 200) {

        Serial.println("Nivel actualizado.");

        http.end();

        return true;

    }

    Serial.println("Error al actualizar nivel.");

    if (codigo > 0) {

        Serial.println(http.getString());

    }

    http.end();

    return false;

}

DispensadorStatus obtenerDispensador() {

    DispensadorStatus status;
    status.volumenActual = -1;
    status.capacidadLitros = 0;
    status.estado = "Sin datos";
    status.nombre = "Dispensador";

    HTTPClient http;
    String url = String(SERVER_URL) + "/api/dispensador";

    http.begin(url);
    int codigo = http.GET();

    Serial.print("Codigo HTTP dispensador: ");
    Serial.println(codigo);

    if (codigo == 200) {
        String respuesta = http.getString();
        Serial.println(respuesta);

        DynamicJsonDocument doc(256);
        DeserializationError error = deserializeJson(doc, respuesta);

        if (!error) {
            status.volumenActual = doc["volumenActual"].as<float>();
            status.capacidadLitros = doc["capacidadLitros"].as<float>();
            status.estado = doc["estado"].as<String>();
            status.nombre = doc["nombre"].as<String>();
        } else {
            Serial.print("JSON parse error: ");
            Serial.println(error.c_str());
        }
    }

    http.end();
    return status;

}

bool pausarSesionQR(String tokenQR) {
  HTTPClient http;
  String url = String(SERVER_URL) + "/api/sesionqr/pausar";
  http.begin(url);
  http.addHeader("Content-Type", "application/json");
  String body = "{\"tokenQR\":\"" + tokenQR + "\"}";
  Serial.print("Pausando sesion: ");
  Serial.println(body);
  int codigo = http.POST(body);
  String respuesta = http.getString();
  Serial.println(respuesta);
  if (codigo == 200) {
    Serial.println("Sesion pausada.");
    http.end();
    return true;
  }
  Serial.print("Error al pausar: ");
  Serial.println(codigo);
  http.end();
  return false;
}

bool reanudarSesionQR(String tokenQR) {
  HTTPClient http;
  String url = String(SERVER_URL) + "/api/sesionqr/reanudar";
  http.begin(url);
  http.addHeader("Content-Type", "application/json");
  String body = "{\"tokenQR\":\"" + tokenQR + "\"}";
  Serial.print("Reanudando sesion: ");
  Serial.println(body);
  int codigo = http.POST(body);
  String respuesta = http.getString();
  Serial.println(respuesta);
  if (codigo == 200) {
    Serial.println("Sesion reanudada.");
    http.end();
    return true;
  }
  Serial.print("Error al reanudar: ");
  Serial.println(codigo);
  http.end();
  return false;
}

bool cancelarSesionQR(String tokenQR) {
  HTTPClient http;
  String url = String(SERVER_URL) + "/api/sesionqr/finalizar";
  http.begin(url);
  http.addHeader("Content-Type", "application/json");
  String body =
    "{"
    "\"tokenQR\":\"" + tokenQR + "\","
    "\"litrosReales\":0,"
    "\"tiempoDispensacion\":0,"
    "\"pulsosSensor\":0,"
    "\"estado\":\"CANCELADA\""
    "}";
  Serial.print("Cancelando sesion: ");
  Serial.println(body);
  int codigo = http.POST(body);
  String respuesta = http.getString();
  Serial.println(respuesta);
  if (codigo == 200) {
    Serial.println("Sesion cancelada.");
    http.end();
    return true;
  }
  Serial.print("Error al cancelar: ");
  Serial.println(codigo);
  http.end();
  return false;
}

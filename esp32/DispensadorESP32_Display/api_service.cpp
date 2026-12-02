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

  Serial.print("Código HTTP: ");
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

  Serial.print("Código HTTP: ");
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
    resultado.mensaje = "Sin conexión";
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

  Serial.print("Código HTTP: ");
  Serial.println(codigo);

  String respuesta = http.getString();

  Serial.println(respuesta);

  if (codigo == 200) {

    Serial.println("Sesión finalizada correctamente.");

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

    Serial.print("Código HTTP: ");
    Serial.println(codigo);

    if (codigo == 200) {

        Serial.println("Nivel actualizado correctamente.");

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

    Serial.print("Código HTTP del dispensador: ");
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
            Serial.print("Error al analizar el JSON: ");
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
  Serial.print("Pausando sesión: ");
  Serial.println(body);
  int codigo = http.POST(body);
  String respuesta = http.getString();
  Serial.println(respuesta);
  if (codigo == 200) {
    Serial.println("Sesión pausada.");
    http.end();
    return true;
  }
  Serial.print("Error al pausar la sesión: ");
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
  Serial.print("Reanudando sesión: ");
  Serial.println(body);
  int codigo = http.POST(body);
  String respuesta = http.getString();
  Serial.println(respuesta);
  if (codigo == 200) {
    Serial.println("Sesión reanudada.");
    http.end();
    return true;
  }
  Serial.print("Error al reanudar la sesión: ");
  Serial.println(codigo);
  http.end();
  return false;
}

ResultadoCancelacion cancelarSesionQR(String tokenQR, String motivo) {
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
    "\"estado\":\"CANCELADA\"" +
    (motivo.length() > 0 ? ",\"motivo\":\"" + motivo + "\"" : "") +
    "}";
  int codigo = http.POST(body);
  Serial.print("Código HTTP de cancelación: ");
  Serial.println(codigo);
  String respuesta = codigo > 0 ? http.getString() : "";
  http.end();
  if (codigo == 200) {
    DynamicJsonDocument doc(512);
    DeserializationError error = deserializeJson(doc, respuesta);
    if (error || !doc["success"].is<bool>()) {
      Serial.println("Respuesta de cancelación inválida; se reintentará.");
      return CANCELACION_REINTENTAR;
    }
    if (doc["success"].as<bool>()) {
      Serial.println("Cancelación confirmada por el servidor.");
      return CANCELACION_CONFIRMADA;
    }
    Serial.println("El servidor rechazó la cancelación.");
    return CANCELACION_ERROR;
  }
  if (codigo <= 0 || codigo == 408 || codigo == 429 || codigo >= 500) {
    Serial.println("Cancelación pendiente; se reintentará.");
    return CANCELACION_REINTENTAR;
  }
  Serial.println("Cancelación rechazada; requiere revisión.");
  if (respuesta.length() > 0) Serial.println(respuesta);
  return CANCELACION_ERROR;
}

#include "config.h"
#include "wifi_manager.h"
#include "display.h"
#include "api_service.h"
#include "models.h"

unsigned long lastDisplayUpdate = 0;
const unsigned long DISPLAY_UPDATE_INTERVAL = 5000; // 5 segundos

void setup() {
  Serial.begin(115200);
  delay(1000);

  Serial.println("\n\nInitializando ESP32 Display...");

  // Inicializar pantalla
  initDisplay();
  mostrarPantallaCargando();

  // Conectar WiFi
  conectarWiFi();

  // Probar conexión con backend
  if (probarConexion()) {
    Serial.println("✓ Conexión con backend exitosa");
    mostrarMensaje("Conectado");
  } else {
    Serial.println("✗ Error de conexión con backend");
    mostrarMensaje("Sin conexión");
  }
}

void loop() {
  unsigned long now = millis();

  // Actualizar pantalla cada 5 segundos
  if (now - lastDisplayUpdate >= DISPLAY_UPDATE_INTERVAL) {
    lastDisplayUpdate = now;
    actualizarPantalla();
  }

  delay(100);
}

void actualizarPantalla() {
  // Obtener información del dispensador
  DispensadorStatus status = obtenerDispensador();

  if (status.volumenActual >= 0) {
    mostrarDispensadorInfo(status.nombre, status.volumenActual, status.capacidadLitros, status.estado);
    Serial.print("Volumen: ");
    Serial.print(status.volumenActual);
    Serial.print(" / ");
    Serial.println(status.capacidadLitros);
  } else {
    mostrarMensaje("Error obteniendo datos");
  }
}

void mostrarPantallaCargando() {
  limpiarPantalla();
  Serial.println("Mostrando pantalla de cargando...");
  // Implementar en display.cpp si es necesario
}

void mostrarMensaje(String mensaje) {
  limpiarPantalla();
  Serial.println(mensaje);
  // Implementar en display.cpp si es necesario
}

void mostrarDispensadorInfo(String nombre, float volumenActual, float capacidad, String estado) {
  limpiarPantalla();
  Serial.print("Dispensador: ");
  Serial.println(nombre);
  Serial.print("Volumen: ");
  Serial.print(volumenActual);
  Serial.print(" / ");
  Serial.println(capacidad);
  Serial.print("Estado: ");
  Serial.println(estado);
  // Implementar en display.cpp si es necesario
}

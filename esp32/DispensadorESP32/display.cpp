#include "display.h"
#include "config.h"
#include <Fonts/FreeSans9pt7b.h>
#include <Fonts/FreeSans12pt7b.h>

Adafruit_ILI9341 tft(TFT_CS, TFT_DC, TFT_RST);

void iniciarPantalla() {

  tft.begin();
  tft.setRotation(1);
  tft.fillScreen(THEME_BG);
  tft.setTextWrap(true);

}

void pantallaInicio() {
  tft.fillScreen(THEME_BG);

  pantallaHeader("DISPENSADOR UTSEM");

  tft.setFont(&FreeSans12pt7b);
  tft.setTextColor(THEME_TEXT);
  tft.setCursor(40, 100);
  tft.println("Bienvenido");

  tft.setFont(&FreeSans9pt7b);
  tft.setCursor(40, 140);
  tft.println("Iniciando...");
  tft.setFont();

}

void pantallaConectandoWifi(){
  tft.fillScreen(THEME_BG);
  pantallaHeader("WiFi");

  tft.setTextColor(THEME_ACC);
  tft.setFont(&FreeSans9pt7b);
  tft.setCursor(20, 120);
  tft.println("Conectando WiFi...");
  tft.setFont();

}

void pantallaWifiOK(String ip){
  tft.fillScreen(THEME_BG);
  pantallaHeader("WiFi conectado");

  tft.setFont(&FreeSans9pt7b);
  tft.setTextColor(THEME_TEXT);
  tft.setCursor(20, 110);
  tft.println(ip);
  tft.setFont();

}

void pantallaEsperandoQR(){
  tft.fillScreen(THEME_BG);
  pantallaHeader("Escanear QR");

  tft.setFont(&FreeSans12pt7b);
  tft.setTextColor(THEME_TEXT);
  tft.setCursor(20, 90);
  tft.println("Escanee su QR para iniciar");
  tft.setTextColor(THEME_ACC);
  tft.setCursor(20, 140);
  tft.println("Mantenga el código frente al lector");
  tft.setFont();

}

void pantallaNivelTanque(float volumenActual, float capacidad, String estado){
  tft.fillScreen(THEME_BG);
  pantallaHeader("Nivel del tanque");

  tft.setFont(&FreeSans9pt7b);
  tft.setTextColor(THEME_TEXT);

  if (volumenActual < 0 || capacidad <= 0) {
    tft.setCursor(20, 100);
    tft.println("No hay datos de nivel disponibles.");
    tft.setCursor(20, 130);
    tft.println("Verifique la conexión al servidor.");
    tft.setFont();
    return;
  }

  tft.setCursor(20, 80);
  tft.print("Volumen: ");
  tft.print(volumenActual, 2);
  tft.println(" L");

  tft.setCursor(20, 110);
  tft.print("Capacidad: ");
  tft.print(capacidad, 2);
  tft.println(" L");

  tft.setTextColor(THEME_ACC);
  tft.setCursor(20, 140);
  tft.print("Estado: ");
  tft.println(estado);

  float porcentaje = (volumenActual * 100.0) / capacidad;
  if (porcentaje < 0) porcentaje = 0;
  if (porcentaje > 100) porcentaje = 100;

  int barX = 20;
  int barY = 170;
  int barW = 260;
  int barH = 18;

  tft.drawRect(barX, barY, barW, barH, THEME_TEXT);
  int fillW = (int)((barW - 2) * porcentaje / 100.0);
  if (fillW > 0) {
    tft.fillRect(barX + 1, barY + 1, fillW, barH - 2, THEME_ACC);
  }

  tft.setTextColor(THEME_TEXT);
  tft.setCursor(110, 210);
  tft.print(porcentaje, 1);
  tft.println(" %");
  tft.setFont();

}

void pantallaMensaje(String mensaje){
  tft.fillScreen(THEME_BG);
  pantallaHeader("Mensaje");
  tft.setFont(&FreeSans9pt7b);
  tft.setTextColor(THEME_TEXT);
  tft.setCursor(20, 120);
  tft.println(mensaje);
  tft.setFont();

}

void pantallaQRValido(String mensaje, double litros){
    tft.fillScreen(THEME_BG);
    pantallaHeader("Confirmado");

    tft.setFont(&FreeSans12pt7b);
    tft.setTextColor(THEME_ACC);
    tft.setCursor(10, 80);
    tft.println(mensaje);

    tft.setFont(&FreeSans9pt7b);
    tft.setTextColor(THEME_TEXT);
    tft.setCursor(10, 130);
    tft.print("Cantidad: ");
    tft.print(litros);
    tft.println(" L");
    tft.setFont();
}

void pantallaHeader(const char* titulo){
  tft.fillRect(0,0, tft.width(), 36, THEME_ACC);
  tft.setTextColor(THEME_BG);
  tft.setFont(&FreeSans9pt7b);
  tft.setCursor(8,24);
  tft.println(titulo);
  tft.setFont();
}

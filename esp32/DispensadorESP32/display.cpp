#include "display.h"
#include "config.h"

Adafruit_ILI9341 tft(TFT_CS, TFT_DC, TFT_RST);

void iniciarPantalla() {

  tft.begin();
  tft.setRotation(1);

}

void pantallaInicio() {

  tft.fillScreen(ILI9341_BLUE);

  tft.setTextColor(ILI9341_WHITE);
  tft.setTextSize(3);

  tft.setCursor(30,40);
  tft.println("DISPENSADOR");

  tft.setCursor(80,80);
  tft.println("UTSEM");

  tft.setTextSize(2);

  tft.setCursor(70,150);
  tft.println("Iniciando...");

}

void pantallaConectandoWifi(){

  tft.fillScreen(ILI9341_BLACK);

  tft.setTextColor(ILI9341_YELLOW);
  tft.setTextSize(2);

  tft.setCursor(20,100);
  tft.println("Conectando WiFi...");

}

void pantallaWifiOK(String ip){

  tft.fillScreen(ILI9341_DARKGREEN);

  tft.setTextColor(ILI9341_WHITE);
  tft.setTextSize(2);

  tft.setCursor(20,60);
  tft.println("WiFi conectado");

  tft.setCursor(20,100);
  tft.println(ip);

}

void pantallaEsperandoQR(){

  tft.fillScreen(ILI9341_NAVY);

  tft.setTextColor(ILI9341_WHITE);
  tft.setTextSize(3);

  tft.setCursor(40,60);
  tft.println("UTSEM");

  tft.setTextSize(2);

  tft.setCursor(25,140);
  tft.println("Escanee su QR");

}

void pantallaMensaje(String mensaje){

  tft.fillScreen(ILI9341_BLACK);

  tft.setTextColor(ILI9341_WHITE);

  tft.setTextSize(2);

  tft.setCursor(20,120);

  tft.println(mensaje);

}

void pantallaQRValido(String mensaje, double litros){

    tft.fillScreen(ILI9341_DARKGREEN);

    tft.setTextColor(ILI9341_WHITE);

    tft.setTextSize(2);

    tft.setCursor(10,40);
    tft.println(mensaje);

    tft.setCursor(10,110);
    tft.print("Cantidad:");

    tft.setCursor(10,140);
    tft.print(litros);

    tft.println(" L");

}
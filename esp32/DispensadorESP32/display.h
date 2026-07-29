#ifndef DISPLAY_H
#define DISPLAY_H

#include <Adafruit_GFX.h>
#include <Adafruit_ILI9341.h>

extern Adafruit_ILI9341 tft;

void iniciarPantalla();

void pantallaInicio();

void pantallaConectandoWifi();

void pantallaWifiOK(String ip);

void pantallaEsperandoQR();

void pantallaMensaje(String mensaje);

void pantallaQRValido(String mensaje, double litros);

#endif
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

void pantallaNivelTanque(float volumenActual, float capacidad, String estado);

void pantallaMensaje(String mensaje);

void pantallaQRValido(String mensaje, double litros);

// Theme colors: white background, black text, green accent (approx. #4CAF50)
#define THEME_BG ILI9341_WHITE
#define THEME_TEXT ILI9341_BLACK
#define THEME_ACC 0x4D6A

// Helper to draw a header bar with accent color
void pantallaHeader(const char* titulo);

#endif
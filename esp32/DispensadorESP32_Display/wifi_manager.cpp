#include "wifi_manager.h"
#include "config.h"
#include "display.h"

#include <WiFi.h>

void conectarWifi() {

    pantallaConectandoWifi();

    WiFi.begin(WIFI_SSID, WIFI_PASSWORD);

    while (WiFi.status() != WL_CONNECTED) {

        delay(500);

    }

    pantallaWifiOK(WiFi.localIP().toString());

    delay(3000);

}
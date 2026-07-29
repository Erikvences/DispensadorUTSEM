#include <Arduino.h>
#include "qr_reader.h"

HardwareSerial QRSerial(2);

void iniciarQR() {

    QRSerial.begin(9600, SERIAL_8N1, 16, 17);

}

String leerQR() {

    if (QRSerial.available()) {

        String codigo = QRSerial.readStringUntil('\n');

        codigo.replace("\r", "");
        codigo.replace("\n", "");
        codigo.trim();
        if (codigo.length() == 0) {
    return "";
}

        Serial.print("QR recibido: [");
        Serial.print(codigo);
        Serial.println("]");


        return codigo;
    }

    return "";
}

void limpiarQR() {

    while (QRSerial.available()) {
        QRSerial.read();
    }

}
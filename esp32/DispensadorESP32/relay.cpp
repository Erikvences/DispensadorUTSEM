#include "relay.h"
#include <Arduino.h>

#define RELAY_PIN 25

void iniciarRelay() {

    pinMode(RELAY_PIN, OUTPUT);

    apagarBomba();

}

void encenderBomba() {

    digitalWrite(RELAY_PIN, LOW);

}

void apagarBomba() {

    digitalWrite(RELAY_PIN, HIGH);

}
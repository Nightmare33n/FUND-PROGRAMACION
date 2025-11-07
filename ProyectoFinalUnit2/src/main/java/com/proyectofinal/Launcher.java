/*
 * Launcher - Clase especial para ejecutar JavaFX desde un JAR
 * Esta clase no extiende Application, lo que evita problemas con JavaFX en JARs
 */

package com.proyectofinal;

public class Launcher {
    public static void main(String[] args) {
        Main.main(args);
    }
}

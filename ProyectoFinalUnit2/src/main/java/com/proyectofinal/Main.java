/*
 * Proyecto Final - Fundamentos de Programación
 * Nombre: [TU NOMBRE COMPLETO]
 * No. Control: [TU NÚMERO DE CONTROL]
 * Carrera: Ingeniería en Sistemas Computacionales
 * No. Lista: [TU NÚMERO DE LISTA]
 * Fecha: 24 de Octubre de 2025
 */

package com.proyectofinal;

import com.proyectofinal.controller.AppController;

import javafx.application.Application;
import javafx.concurrent.Worker;
import javafx.scene.Scene;
import javafx.scene.web.WebEngine;
import javafx.scene.web.WebView;
import javafx.stage.Stage;
import netscape.javascript.JSObject;

public class Main extends Application {

    private AppController appController;
    private SimpleHttpServer httpServer;
    private Stage primaryStage;

    @Override
    public void start(Stage primaryStage) {
        this.primaryStage = primaryStage;

        // Inicializar el servidor HTTP interno
        try {
            httpServer = new SimpleHttpServer(8765);
            httpServer.start();
        } catch (Exception e) {
            System.err.println("Error iniciando servidor HTTP: " + e.getMessage());
            e.printStackTrace();
        }

        // Inicializar el controlador y pasarle referencia a esta aplicación
        appController = new AppController(this);

        // Crear WebView
        WebView webView = new WebView();
        WebEngine webEngine = webView.getEngine();

        // Habilitar JavaScript
        webEngine.setJavaScriptEnabled(true);

        // LIMPIAR CACHÉ DEL WEBVIEW
        try {
            java.nio.file.Path cachePath = java.nio.file.Paths.get(System.getProperty("user.home"), ".javafx_cache");
            if (java.nio.file.Files.exists(cachePath)) {
                System.out.println("[CACHE] Limpiando caché de JavaFX WebView...");
                java.nio.file.Files.walk(cachePath)
                    .sorted(java.util.Comparator.reverseOrder())
                    .forEach(path -> {
                        try {
                            java.nio.file.Files.delete(path);
                        } catch (Exception e) {
                            // Ignorar errores de eliminación
                        }
                    });
            }
        } catch (Exception e) {
            System.err.println("[WARNING] No se pudo limpiar caché: " + e.getMessage());
        }

        // Configurar listener para cuando la página termine de cargar
        webEngine.getLoadWorker().stateProperty().addListener((observable, oldValue, newValue) -> {
            System.out.println("[LOAD] Estado de carga: " + newValue);

            // Exponer el objeto en RUNNING (antes de que React se ejecute)
            if (newValue == Worker.State.RUNNING || newValue == Worker.State.SUCCEEDED) {
                try {
                    JSObject window = (JSObject) webEngine.executeScript("window");
                    if (window != null) {
                        window.setMember("javaApp", appController);
                        System.out.println("[OK] Bridge Java↔JavaScript establecido en estado: " + newValue);
                    }
                } catch (Exception e) {
                    System.err.println("[WARNING] No se pudo establecer bridge en estado " + newValue + ": " + e.getMessage());
                }
            }
        });

        // Cargar la aplicación React desde el servidor HTTP interno
        if (httpServer != null) {
            // Agregar timestamp para evitar caché
            String appUrl = httpServer.getUrl() + "?v=" + System.currentTimeMillis();
            webEngine.load(appUrl);
            System.out.println("[REACT] Cargando aplicación React desde: " + appUrl);
        } else {
            // Si no existe el build de React, mostrar mensaje de ayuda
            String html = """
                <!DOCTYPE html>
                <html>
                <head>
                    <meta charset="UTF-8">
                    <title>ProyectoFinal - Setup</title>
                    <style>
                        body {
                            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
                            display: flex;
                            justify-content: center;
                            align-items: center;
                            height: 100vh;
                            margin: 0;
                            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                        }
                        .container {
                            background: white;
                            padding: 40px;
                            border-radius: 15px;
                            box-shadow: 0 20px 60px rgba(0,0,0,0.3);
                            max-width: 600px;
                            text-align: center;
                        }
                        h1 { color: #667eea; margin-bottom: 20px; }
                        pre {
                            background: #f4f4f4;
                            padding: 15px;
                            border-radius: 8px;
                            text-align: left;
                            overflow-x: auto;
                        }
                        code { color: #e74c3c; }
                    </style>
                </head>
                <body>
                    <div class="container">
                        <h1>Configuración Inicial</h1>
                        <p>El frontend React aún no está construido.</p>
                        <p>Por favor, ejecuta los siguientes comandos:</p>
                        <pre><code>cd frontend
npm install
npm run build</code></pre>
                        <p>Luego reinicia la aplicación.</p>
                    </div>
                </body>
                </html>
                """;
            webEngine.loadContent(html);
            System.out.println("[WARNING] Frontend React no encontrado. Mostrando instrucciones de setup.");
        }

        // Configurar la escena y el stage
        Scene scene = new Scene(webView, 1024, 768);
        primaryStage.setTitle("Proyecto Final");
        primaryStage.setScene(scene);
        primaryStage.setResizable(true);
        primaryStage.show();

        System.out.println("[START] Aplicación JavaFX iniciada correctamente");

        // Thread para CLI en consola
        new Thread(() -> {
            try (java.util.Scanner scanner = new java.util.Scanner(System.in)) {

                System.out.println("\n");
                System.out.println("╔════════════════════════════════════╗");
                System.out.println("║   CLI: Escribe 0 para SALIR        ║");
                System.out.println("╚════════════════════════════════════╝\n");

                while (true) {
                    System.out.print("CLI> ");
                    String input = scanner.nextLine().trim();

                    if ("0".equals(input)) {
                        System.out.println("[EXIT] Cerrando aplicación desde CLI...");
                        appController.exitApp();
                        break;
                    } else if (input.isEmpty()) {
                        continue;
                    } else {
                        System.out.println("[WARNING] Comando no reconocido. Escribe 0 para salir.");
                    }
                }
            }
        }, "CLI-Thread").start();
    }

    @Override
    public void stop() {
        System.out.println("[STOP] Cerrando aplicación...");
        if (httpServer != null) {
            httpServer.stop();
        }
    }

    /**
     * Método público para cerrar la aplicación desde el frontend
     */
    public void closeApp() {
        javafx.application.Platform.runLater(() -> {
            System.out.println("[EXIT] Cerrando aplicación por solicitud del usuario");
            primaryStage.close();
        });
    }

    public static void main(String[] args) {
        launch(args);
    }
}

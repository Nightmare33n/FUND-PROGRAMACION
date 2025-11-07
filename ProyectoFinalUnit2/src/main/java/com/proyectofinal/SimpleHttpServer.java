package com.proyectofinal;

import com.sun.net.httpserver.HttpServer;
import com.sun.net.httpserver.HttpHandler;
import com.sun.net.httpserver.HttpExchange;

import java.io.IOException;
import java.io.InputStream;
import java.io.OutputStream;
import java.net.InetSocketAddress;
import java.util.HashMap;
import java.util.Map;

/**
 * Servidor HTTP simple para servir archivos estáticos desde el JAR
 * Soluciona problemas de carga de recursos en JavaFX WebView
 */
public class SimpleHttpServer {
    private HttpServer server;
    private final int port;

    private static final Map<String, String> MIME_TYPES = new HashMap<>();

    static {
        MIME_TYPES.put(".html", "text/html; charset=UTF-8");
        MIME_TYPES.put(".js", "application/javascript; charset=UTF-8");
        MIME_TYPES.put(".css", "text/css; charset=UTF-8");
        MIME_TYPES.put(".json", "application/json; charset=UTF-8");
        MIME_TYPES.put(".png", "image/png");
        MIME_TYPES.put(".jpg", "image/jpeg");
        MIME_TYPES.put(".svg", "image/svg+xml");
        MIME_TYPES.put(".ico", "image/x-icon");
    }

    public SimpleHttpServer(int port) {
        this.port = port;
    }

    public void start() throws IOException {
        server = HttpServer.create(new InetSocketAddress(port), 0);

        // Handler para todos los recursos
        server.createContext("/", new HttpHandler() {
            @Override
            public void handle(HttpExchange exchange) throws IOException {
                String path = exchange.getRequestURI().getPath();

                // Ruta por defecto
                if (path.equals("/") || path.equals("")) {
                    path = "/index.html";
                }

                // Cargar recurso desde /webapp
                String resourcePath = "/webapp" + path;

                try (InputStream is = getClass().getResourceAsStream(resourcePath)) {
                    if (is == null) {
                        // Recurso no encontrado
                        String response = "404 - Recurso no encontrado: " + path;
                        exchange.sendResponseHeaders(404, response.length());
                        try (OutputStream os = exchange.getResponseBody()) {
                            os.write(response.getBytes());
                        }
                        return;
                    }

                    // Determinar tipo MIME
                    String contentType = getMimeType(path);

                    // Leer todo el contenido
                    byte[] content = is.readAllBytes();

                    // Enviar respuesta con headers para DESHABILITAR CACHÉ
                    exchange.getResponseHeaders().set("Content-Type", contentType);
                    exchange.getResponseHeaders().set("Access-Control-Allow-Origin", "*");

                    // DESHABILITAR TODO EL CACHÉ
                    exchange.getResponseHeaders().set("Cache-Control", "no-store, no-cache, must-revalidate, max-age=0");
                    exchange.getResponseHeaders().set("Pragma", "no-cache");
                    exchange.getResponseHeaders().set("Expires", "0");

                    exchange.sendResponseHeaders(200, content.length);

                    try (OutputStream os = exchange.getResponseBody()) {
                        os.write(content);
                    }

                } catch (Exception e) {
                    String response = "Error: " + e.getMessage();
                    exchange.sendResponseHeaders(500, response.length());
                    try (OutputStream os = exchange.getResponseBody()) {
                        os.write(response.getBytes());
                    }
                }
            }
        });

        server.setExecutor(null);
        server.start();

        System.out.println("🌐 Servidor HTTP iniciado en http://localhost:" + port);
    }

    public void stop() {
        if (server != null) {
            server.stop(0);
            System.out.println("🛑 Servidor HTTP detenido");
        }
    }

    public String getUrl() {
        return "http://localhost:" + port;
    }

    private String getMimeType(String path) {
        for (Map.Entry<String, String> entry : MIME_TYPES.entrySet()) {
            if (path.endsWith(entry.getKey())) {
                return entry.getValue();
            }
        }
        return "application/octet-stream";
    }
}

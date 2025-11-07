package com.proyectofinal.controller;

import java.util.HashMap;
import java.util.Map;

import com.google.gson.Gson;
import com.proyectofinal.Main;
import com.proyectofinal.model.User;

/**
 * Controlador Principal de la Aplicación
 * Gestiona la lógica de negocio y comunicación con el frontend React
 */
public class AppController {

    private User currentUser;
    private Gson gson;
    private Main mainApp;

    // Estadísticas para la opción de Meses
    private Map<Integer, Integer> monthCounter;
    private int leapYearCounter;

    // Constructor
    public AppController(Main mainApp) {
        this.mainApp = mainApp;
        this.gson = new Gson();
        this.monthCounter = new HashMap<>();
        this.leapYearCounter = 0;
        // Inicializar usuario predeterminado
        this.currentUser = new User("usuario", "123");

        System.out.println("✅ AppController inicializado");
        System.out.println(" Usuario predeterminado: " + currentUser.getUsername());
    }

    /**
     * PRIMERA PARTE: Validar login de usuario
     * @param username usuario ingresado
     * @param password contraseña ingresada
     * @return JSON con resultado: {success: boolean, message: string}
     */
    public String login(String username, String password) {
        Map<String, Object> response = new HashMap<>();

        if (currentUser.validateCredentials(username, password)) {
            response.put("success", true);
            response.put("message", "Acceso permitido");
            System.out.println("✅ Login exitoso: " + username);
        } else {
            response.put("success", false);
            response.put("message", "Acceso denegado, intente de nuevo");
            System.out.println("❌ Login fallido: " + username);
        }

        return gson.toJson(response);
    }

    /**
     * SEGUNDA PARTE - OPCIÓN 1: Procesar mes ingresado
     * @param month mes (1-12)
     * @param year año
     * @return JSON con días del mes, si es bisiesto, y estadísticas
     */
    public String processMonth(int month, int year) {
        Map<String, Object> response = new HashMap<>();

        // Validar mes
        if (month < 1 || month > 12) {
            response.put("success", false);
            response.put("message", "Mes inválido. Debe estar entre 1 y 12.");
            return gson.toJson(response);
        }

        // Validar año
        if (year < 1) {
            response.put("success", false);
            response.put("message", "Año inválido. Debe ser mayor a 0.");
            return gson.toJson(response);
        }

        // Calcular días del mes
        int days = getDaysInMonth(month, year);
        boolean isLeap = isLeapYear(year);

        // Actualizar contadores
        monthCounter.put(month, monthCounter.getOrDefault(month, 0) + 1);
        if (month == 2 && isLeap) {
            leapYearCounter++;
        }

        // Preparar respuesta
        response.put("success", true);
        response.put("month", month);
        response.put("monthName", getMonthName(month));
        response.put("year", year);
        response.put("days", days);
        response.put("isLeapYear", isLeap);
        response.put("monthCount", monthCounter.get(month));
        response.put("leapYearCount", leapYearCounter);
        response.put("allMonthCounts", monthCounter);

        System.out.println("📅 Mes procesado: " + getMonthName(month) + " " + year + " -> " + days + " días");

        return gson.toJson(response);
    }

    /**
     * Determina si un año es bisiesto
     * Un año es bisiesto si:
     * - Es divisible entre 4 Y
     * - NO es divisible entre 100, O es divisible entre 400
     */
    private boolean isLeapYear(int year) {
        return (year % 4 == 0 && year % 100 != 0) || (year % 400 == 0);
    }

    /**
     * Obtiene el número de días de un mes
     */
    private int getDaysInMonth(int month, int year) {
        switch (month) {
            case 1: case 3: case 5: case 7: case 8: case 10: case 12:
                return 31;
            case 4: case 6: case 9: case 11:
                return 30;
            case 2:
                return isLeapYear(year) ? 29 : 28;
            default:
                return 0;
        }
    }

    /**
     * Obtiene el nombre del mes en español
     */
    private String getMonthName(int month) {
        String[] months = {
            "", "Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio",
            "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"
        };
        return month >= 1 && month <= 12 ? months[month] : "Desconocido";
    }

    /**
     * Reinicia los contadores de meses
     */
    public String resetMonthStats() {
        monthCounter.clear();
        leapYearCounter = 0;

        Map<String, Object> response = new HashMap<>();
        response.put("success", true);
        response.put("message", "Estadísticas reiniciadas");

        System.out.println("🔄 Estadísticas de meses reiniciadas");

        return gson.toJson(response);
    }

    /**
     * SEGUNDA PARTE - OPCIÓN 2: Gestión de Alumnos (Por implementar)
     * @param action acción a realizar
     * @param data datos del alumno en formato JSON
     * @return JSON con resultado
     */
    public String processAlumnos(String action, String data) {
        Map<String, Object> response = new HashMap<>();

        // TODO: Implementar lógica de alumnos
        response.put("success", true);
        response.put("message", "Función de Alumnos - Por implementar");
        response.put("action", action);

        System.out.println("👨‍🎓 Procesando alumnos: " + action);

        return gson.toJson(response);
    }

    /**
     * SEGUNDA PARTE - OPCIÓN 3: Operaciones con Números (Por implementar)
     * @param action acción a realizar
     * @param data datos numéricos en formato JSON
     * @return JSON con resultado
     */
    public String processNumeros(String action, String data) {
        Map<String, Object> response = new HashMap<>();

        // TODO: Implementar lógica de números
        response.put("success", true);
        response.put("message", "Función de Números - Por implementar");
        response.put("action", action);

        System.out.println("🔢 Procesando números: " + action);

        return gson.toJson(response);
    }

    /**
     * Obtiene información del usuario actual
     */
    public String getCurrentUser() {
        Map<String, Object> response = new HashMap<>();
        response.put("username", currentUser.getUsername());
        return gson.toJson(response);
    }

    /**
     * SEGUNDA PARTE - OPCIÓN 4: Salir de la aplicación
     * Cierra completamente la aplicación terminando el proceso JVM
     */
    public void exitApp() {
        System.out.println("🚪 Solicitud de salida recibida desde el frontend");
        System.out.println("👋 Cerrando aplicación...");

        // Cerrar la ventana JavaFX de forma ordenada
        try {
            System.out.println("🔵 Cerrando ventana JavaFX...");
            mainApp.closeApp();
            System.out.println("✅ Ventana cerrada");
        } catch (Exception e) {
            System.err.println("❌ Error al cerrar ventana: " + e.getMessage());
            e.printStackTrace();
        }

        // Forzar terminación del proceso después de un breve delay
        Thread exitThread = new Thread(() -> {
            System.out.println("🔵 Thread de salida iniciado");
            try {
                System.out.println("⏳ Esperando 500ms antes de System.exit...");
                Thread.sleep(500);
                System.out.println("🔴 EJECUTANDO System.exit(0) AHORA");
                System.out.flush(); // Forzar que se escriban los logs
                System.exit(0); // Terminar la JVM completamente
            } catch (InterruptedException e) {
                System.err.println("❌ Thread interrumpido:");
                e.printStackTrace();
            } catch (Exception e) {
                System.err.println("❌ Error en System.exit:");
                e.printStackTrace();
            }
        }, "ExitThread");

        exitThread.setDaemon(false); // Asegurar que no sea daemon
        System.out.println("🔵 Iniciando thread de salida...");
        exitThread.start();
        System.out.println("✅ Thread de salida lanzado");
    }

    // ========== ALUMNOS: Procesamiento de Materias ==========

    /**
     * ALUMNOS - TAB 1: Procesar calificaciones de materias
     * @param calificaciones array de calificaciones (0-100)
     * @return JSON con estadísticas y análisis de aprobación
     */
    public String procesarMaterias(double[] calificaciones) {
        Map<String, Object> response = new HashMap<>();

        try {
            int total = calificaciones.length;
            int aprobadas = 0;
            int reprobadas = 0;
            double suma = 0;

            for (double calif : calificaciones) {
                suma += calif;
                if (calif >= 70) {
                    aprobadas++;
                } else {
                    reprobadas++;
                }
            }

            double promedio = total > 0 ? suma / total : 0;
            double porcentajeAprobacion = total > 0 ? (aprobadas * 100.0) / total : 0;

            response.put("success", true);
            response.put("total", total);
            response.put("aprobadas", aprobadas);
            response.put("reprobadas", reprobadas);
            response.put("promedio", promedio);
            response.put("porcentajeAprobacion", porcentajeAprobacion);
            response.put("calificaciones", calificaciones);

            System.out.println("[MATERIAS] Procesadas " + total + " materias | Promedio: " +
                String.format("%.2f", promedio) + " | Aprobación: " +
                String.format("%.1f", porcentajeAprobacion) + "%");

        } catch (Exception e) {
            response.put("success", false);
            response.put("message", "Error al procesar materias: " + e.getMessage());
            System.err.println("[ERROR] Error en procesarMaterias: " + e.getMessage());
        }

        return gson.toJson(response);
    }

    // ========== ALUMNOS: Procesamiento de Estaturas ==========

    /**
     * ALUMNOS - TAB 2: Procesar estaturas de alumnos
     * Clasifica en: Bajos (<1.60m), Medianos (1.60-1.75m), Altos (>1.75m)
     * @param estaturas array de estaturas en metros
     * @return JSON con distribución y estadísticas
     */
    public String procesarEstaturas(double[] estaturas) {
        Map<String, Object> response = new HashMap<>();

        try {
            int total = estaturas.length;
            int bajos = 0;
            int medianos = 0;
            int altos = 0;
            double suma = 0;
            double min = Double.MAX_VALUE;
            double max = Double.MIN_VALUE;

            for (double estatura : estaturas) {
                suma += estatura;

                if (estatura < min) min = estatura;
                if (estatura > max) max = estatura;

                if (estatura < 1.60) {
                    bajos++;
                } else if (estatura <= 1.75) {
                    medianos++;
                } else {
                    altos++;
                }
            }

            double promedio = total > 0 ? suma / total : 0;

            response.put("success", true);
            response.put("total", total);
            response.put("bajos", bajos);
            response.put("medianos", medianos);
            response.put("altos", altos);
            response.put("promedio", promedio);
            response.put("minima", min);
            response.put("maxima", max);
            response.put("estaturas", estaturas);

            System.out.println("[ESTATURAS] Procesadas " + total + " estaturas | " +
                "Bajos: " + bajos + " | Medianos: " + medianos + " | Altos: " + altos);

        } catch (Exception e) {
            response.put("success", false);
            response.put("message", "Error al procesar estaturas: " + e.getMessage());
            System.err.println("[ERROR] Error en procesarEstaturas: " + e.getMessage());
        }

        return gson.toJson(response);
    }

    // ========== ALUMNOS: Procesamiento de Carreras ==========

    /**
     * ALUMNOS - TAB 3: Procesar carreras de alumnos
     * Carreras: 1=Sistemas, 2=Industrial, 3=Electrónica, 4=Gestión, 5=Mecatrónica
     * @param carreras array de IDs de carreras
     * @return JSON con distribución de carreras
     */
    public String procesarCarreras(int[] carreras) {
        Map<String, Object> response = new HashMap<>();

        try {
            Map<String, Integer> conteo = new HashMap<>();
            conteo.put("Sistemas", 0);
            conteo.put("Industrial", 0);
            conteo.put("Electrónica", 0);
            conteo.put("Gestión", 0);
            conteo.put("Mecatrónica", 0);

            int total = carreras.length;

            for (int carrera : carreras) {
                switch (carrera) {
                    case 1: conteo.put("Sistemas", conteo.get("Sistemas") + 1); break;
                    case 2: conteo.put("Industrial", conteo.get("Industrial") + 1); break;
                    case 3: conteo.put("Electrónica", conteo.get("Electrónica") + 1); break;
                    case 4: conteo.put("Gestión", conteo.get("Gestión") + 1); break;
                    case 5: conteo.put("Mecatrónica", conteo.get("Mecatrónica") + 1); break;
                }
            }

            // Encontrar la carrera más popular
            String carreraMasPopular = "";
            int maxAlumnos = 0;
            for (Map.Entry<String, Integer> entry : conteo.entrySet()) {
                if (entry.getValue() > maxAlumnos) {
                    maxAlumnos = entry.getValue();
                    carreraMasPopular = entry.getKey();
                }
            }

            response.put("success", true);
            response.put("total", total);
            response.put("distribucion", conteo);
            response.put("carreraMasPopular", carreraMasPopular);
            response.put("alumnosEnMasPopular", maxAlumnos);

            System.out.println("[CARRERAS] Procesadas " + total + " carreras | " +
                "Más popular: " + carreraMasPopular + " (" + maxAlumnos + " alumnos)");

        } catch (Exception e) {
            response.put("success", false);
            response.put("message", "Error al procesar carreras: " + e.getMessage());
            System.err.println("[ERROR] Error en procesarCarreras: " + e.getMessage());
        }

        return gson.toJson(response);
    }

    // ========== NÚMEROS: Clasificación Pares/Impares ==========

    /**
     * NÚMEROS - TAB 1: Clasificar números en pares/impares positivos/negativos
     * @param numeros array de números enteros
     * @return JSON con clasificación y promedios por categoría
     */
    public String procesarParesImpares(int[] numeros) {
        Map<String, Object> response = new HashMap<>();

        try {
            java.util.List<Integer> neutros = new java.util.ArrayList<>();
            java.util.List<Integer> paresPositivos = new java.util.ArrayList<>();
            java.util.List<Integer> paresNegativos = new java.util.ArrayList<>();
            java.util.List<Integer> imparesPositivos = new java.util.ArrayList<>();
            java.util.List<Integer> imparesNegativos = new java.util.ArrayList<>();

            int total = numeros.length;
            double suma = 0;

            for (int num : numeros) {
                suma += num;

                if (num == 0) {
                    neutros.add(num);
                } else if (num % 2 == 0) { // Par
                    if (num > 0) {
                        paresPositivos.add(num);
                    } else {
                        paresNegativos.add(num);
                    }
                } else { // Impar
                    if (num > 0) {
                        imparesPositivos.add(num);
                    } else {
                        imparesNegativos.add(num);
                    }
                }
            }

            double promedio = total > 0 ? suma / total : 0;

            // Calcular promedios por categoría
            double promedioParesPos = calcularPromedio(paresPositivos);
            double promedioParesNeg = calcularPromedio(paresNegativos);
            double promedioImparesPos = calcularPromedio(imparesPositivos);
            double promedioImparesNeg = calcularPromedio(imparesNegativos);

            response.put("success", true);
            response.put("total", total);
            response.put("promedio", promedio);
            response.put("neutros", neutros);
            response.put("paresPositivos", paresPositivos);
            response.put("paresNegativos", paresNegativos);
            response.put("imparesPositivos", imparesPositivos);
            response.put("imparesNegativos", imparesNegativos);
            response.put("promedioParesPositivos", promedioParesPos);
            response.put("promedioParesNegativos", promedioParesNeg);
            response.put("promedioImparesPositivos", promedioImparesPos);
            response.put("promedioImparesNegativos", promedioImparesNeg);

            System.out.println("[CLASIFICACION] Procesados " + total + " números | " +
                "Neutros: " + neutros.size() + " | Pares+: " + paresPositivos.size() +
                " | Pares-: " + paresNegativos.size() + " | Impares+: " + imparesPositivos.size() +
                " | Impares-: " + imparesNegativos.size());

        } catch (Exception e) {
            response.put("success", false);
            response.put("message", "Error al clasificar números: " + e.getMessage());
            System.err.println("[ERROR] Error en procesarParesImpares: " + e.getMessage());
        }

        return gson.toJson(response);
    }

    /**
     * Función auxiliar para calcular promedio de una lista de enteros
     */
    private double calcularPromedio(java.util.List<Integer> lista) {
        if (lista.isEmpty()) return 0;
        double suma = 0;
        for (int num : lista) {
            suma += num;
        }
        return suma / lista.size();
    }

    // ========== NÚMEROS: Tablas de Multiplicar ==========

    /**
     * NÚMEROS - TAB 2: Generar tabla de multiplicar
     * @param tabla número de la tabla (1-12)
     * @return JSON con la tabla de multiplicar
     */
    public String generarTablaMultiplicar(int tabla) {
        Map<String, Object> response = new HashMap<>();

        try {
            if (tabla < 1 || tabla > 12) {
                response.put("success", false);
                response.put("message", "El número debe estar entre 1 y 12");
                return gson.toJson(response);
            }

            int[] resultados = new int[12];
            for (int i = 0; i < 12; i++) {
                resultados[i] = tabla * (i + 1);
            }

            response.put("success", true);
            response.put("numero", tabla);
            response.put("tabla", resultados);

            System.out.println("[TABLA] Generada tabla del " + tabla);

        } catch (Exception e) {
            response.put("success", false);
            response.put("message", "Error al generar tabla: " + e.getMessage());
            System.err.println("[ERROR] Error en generarTablaMultiplicar: " + e.getMessage());
        }

        return gson.toJson(response);
    }

    // ========== NÚMEROS: Conversiones ==========

    /**
     * NÚMEROS - TAB 3: Realizar conversiones de unidades
     * Tipos: temperatura_AaB, temperatura_BaA, moneda_AaB, moneda_BaA, peso_AaB, peso_BaA, distancia_AaB, distancia_BaA
     * @param valor valor a convertir
     * @param tipo tipo de conversión
     * @return JSON con el resultado de la conversión
     */
    public String convertir(double valor, String tipo) {
        Map<String, Object> response = new HashMap<>();

        try {
            double resultado = 0;
            String descripcion = "";

            switch (tipo) {
                // Temperatura: Celsius <-> Fahrenheit
                case "temperatura_AaB": // C -> F
                    resultado = (valor * 9/5) + 32;
                    descripcion = valor + "°C = " + resultado + "°F";
                    break;
                case "temperatura_BaA": // F -> C
                    resultado = (valor - 32) * 5/9;
                    descripcion = valor + "°F = " + resultado + "°C";
                    break;

                // Moneda: Pesos <-> Dólares (usando tasa 1 USD = 17 MXN aproximada)
                case "moneda_AaB": // MXN -> USD
                    resultado = valor / 17.0;
                    descripcion = valor + " MXN = " + resultado + " USD";
                    break;
                case "moneda_BaA": // USD -> MXN
                    resultado = valor * 17.0;
                    descripcion = valor + " USD = " + resultado + " MXN";
                    break;

                // Peso: Kilogramos <-> Libras (1 kg = 2.20462 lb)
                case "peso_AaB": // Kg -> Lb
                    resultado = valor * 2.20462;
                    descripcion = valor + " Kg = " + resultado + " Lb";
                    break;
                case "peso_BaA": // Lb -> Kg
                    resultado = valor / 2.20462;
                    descripcion = valor + " Lb = " + resultado + " Kg";
                    break;

                // Distancia: Kilómetros <-> Millas (1 km = 0.621371 mi)
                case "distancia_AaB": // Km -> Mi
                    resultado = valor * 0.621371;
                    descripcion = valor + " Km = " + resultado + " Mi";
                    break;
                case "distancia_BaA": // Mi -> Km
                    resultado = valor / 0.621371;
                    descripcion = valor + " Mi = " + resultado + " Km";
                    break;

                default:
                    response.put("success", false);
                    response.put("message", "Tipo de conversión no válido: " + tipo);
                    return gson.toJson(response);
            }

            response.put("success", true);
            response.put("resultado", resultado);
            response.put("descripcion", descripcion);
            response.put("valorOriginal", valor);
            response.put("tipo", tipo);

            System.out.println("[CONVERSION] " + descripcion);

        } catch (Exception e) {
            response.put("success", false);
            response.put("message", "Error al convertir: " + e.getMessage());
            System.err.println("[ERROR] Error en convertir: " + e.getMessage());
        }

        return gson.toJson(response);
    }
}

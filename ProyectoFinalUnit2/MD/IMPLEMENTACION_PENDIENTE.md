# 📋 Guía de Implementación - Opciones Pendientes

Esta guía te ayudará a implementar las **Opciones 2 (Alumnos)** y **Opción 3 (Números)** que actualmente están en desarrollo.

---

## 🎯 Opción 2: Alumnos

### Funcionalidades Sugeridas

1. **Registrar Alumno**
   - Nombre completo
   - Número de control
   - Carrera
   - Semestre

2. **Buscar Alumno**
   - Por nombre
   - Por número de control

3. **Listar Todos los Alumnos**

4. **Calcular Promedio**
   - Ingresar calificaciones
   - Mostrar promedio

5. **Estadísticas**
   - Total de alumnos registrados
   - Promedio general
   - Mejor alumno

### Paso 1: Crear el Modelo (Java)

Crea el archivo `src/main/java/com/proyectofinal/model/Alumno.java`:

```java
package com.proyectofinal.model;

import java.util.ArrayList;
import java.util.List;

public class Alumno {
    private String nombre;
    private String numeroControl;
    private String carrera;
    private int semestre;
    private List<Double> calificaciones;

    public Alumno(String nombre, String numeroControl, String carrera, int semestre) {
        this.nombre = nombre;
        this.numeroControl = numeroControl;
        this.carrera = carrera;
        this.semestre = semestre;
        this.calificaciones = new ArrayList<>();
    }

    public void agregarCalificacion(double calificacion) {
        if (calificacion >= 0 && calificacion <= 100) {
            calificaciones.add(calificacion);
        }
    }

    public double getPromedio() {
        if (calificaciones.isEmpty()) return 0;
        return calificaciones.stream()
                .mapToDouble(Double::doubleValue)
                .average()
                .orElse(0.0);
    }

    // Getters y Setters
    public String getNombre() { return nombre; }
    public String getNumeroControl() { return numeroControl; }
    public String getCarrera() { return carrera; }
    public int getSemestre() { return semestre; }
    public List<Double> getCalificaciones() { return calificaciones; }
}
```

### Paso 2: Actualizar el Controlador (Java)

En `src/main/java/com/proyectofinal/controller/AppController.java`, reemplaza el método `processAlumnos()`:

```java
// Agregar al inicio de la clase:
private List<Alumno> alumnos = new ArrayList<>();

/**
 * SEGUNDA PARTE - OPCIÓN 2: Gestión de Alumnos
 */
public String processAlumnos(String action, String data) {
    Map<String, Object> response = new HashMap<>();

    try {
        Map<String, Object> requestData = gson.fromJson(data, Map.class);

        switch (action) {
            case "registrar":
                String nombre = (String) requestData.get("nombre");
                String numeroControl = (String) requestData.get("numeroControl");
                String carrera = (String) requestData.get("carrera");
                int semestre = ((Double) requestData.get("semestre")).intValue();

                Alumno nuevoAlumno = new Alumno(nombre, numeroControl, carrera, semestre);
                alumnos.add(nuevoAlumno);

                response.put("success", true);
                response.put("message", "Alumno registrado exitosamente");
                response.put("alumno", nuevoAlumno);
                break;

            case "listar":
                response.put("success", true);
                response.put("alumnos", alumnos);
                response.put("total", alumnos.size());
                break;

            case "buscar":
                String termino = (String) requestData.get("termino");
                List<Alumno> encontrados = alumnos.stream()
                    .filter(a -> a.getNombre().toLowerCase().contains(termino.toLowerCase()) ||
                                 a.getNumeroControl().contains(termino))
                    .collect(Collectors.toList());

                response.put("success", true);
                response.put("alumnos", encontrados);
                break;

            case "agregarCalificacion":
                String numControl = (String) requestData.get("numeroControl");
                double calificacion = (Double) requestData.get("calificacion");

                Alumno alumno = alumnos.stream()
                    .filter(a -> a.getNumeroControl().equals(numControl))
                    .findFirst()
                    .orElse(null);

                if (alumno != null) {
                    alumno.agregarCalificacion(calificacion);
                    response.put("success", true);
                    response.put("message", "Calificación agregada");
                    response.put("promedio", alumno.getPromedio());
                } else {
                    response.put("success", false);
                    response.put("message", "Alumno no encontrado");
                }
                break;

            case "estadisticas":
                double promedioGeneral = alumnos.stream()
                    .mapToDouble(Alumno::getPromedio)
                    .average()
                    .orElse(0.0);

                response.put("success", true);
                response.put("totalAlumnos", alumnos.size());
                response.put("promedioGeneral", promedioGeneral);
                break;

            default:
                response.put("success", false);
                response.put("message", "Acción no reconocida");
        }
    } catch (Exception e) {
        response.put("success", false);
        response.put("message", "Error: " + e.getMessage());
    }

    return gson.toJson(response);
}
```

### Paso 3: Actualizar el Componente React

Actualiza `frontend/src/components/Alumnos.jsx` con formularios y funcionalidad completa:

```jsx
import { useState, useEffect } from 'react';
import bridge from '../services/bridge';

function Alumnos({ onBack }) {
  const [alumnos, setAlumnos] = useState([]);
  const [formData, setFormData] = useState({
    nombre: '',
    numeroControl: '',
    carrera: '',
    semestre: ''
  });

  const registrarAlumno = async () => {
    const result = await bridge.processAlumnos('registrar', formData);
    if (result.success) {
      setAlumnos([...alumnos, result.alumno]);
      setFormData({ nombre: '', numeroControl: '', carrera: '', semestre: '' });
      alert('Alumno registrado exitosamente');
    }
  };

  const listarAlumnos = async () => {
    const result = await bridge.processAlumnos('listar', {});
    if (result.success) {
      setAlumnos(result.alumnos);
    }
  };

  useEffect(() => {
    listarAlumnos();
  }, []);

  // ... resto de la UI
}
```

---

## 🔢 Opción 3: Números

### Funcionalidades Sugeridas

1. **Operaciones Básicas**
   - Suma de N números
   - Promedio
   - Mayor y menor

2. **Números Primos**
   - Verificar si un número es primo
   - Generar lista de primos hasta N

3. **Serie Fibonacci**
   - Generar serie hasta N términos

4. **Factorial**
   - Calcular factorial de N

5. **Números Pares/Impares**
   - Contar pares e impares en una lista
   - Sumar pares e impares

### Paso 1: Actualizar el Controlador (Java)

En `AppController.java`, reemplaza el método `processNumeros()`:

```java
/**
 * SEGUNDA PARTE - OPCIÓN 3: Operaciones con Números
 */
public String processNumeros(String action, String data) {
    Map<String, Object> response = new HashMap<>();

    try {
        Map<String, Object> requestData = gson.fromJson(data, Map.class);

        switch (action) {
            case "esPrimo":
                int numero = ((Double) requestData.get("numero")).intValue();
                boolean esPrimo = isPrime(numero);

                response.put("success", true);
                response.put("numero", numero);
                response.put("esPrimo", esPrimo);
                response.put("message", numero + (esPrimo ? " es primo" : " no es primo"));
                break;

            case "fibonacci":
                int n = ((Double) requestData.get("n")).intValue();
                List<Integer> serie = generateFibonacci(n);

                response.put("success", true);
                response.put("n", n);
                response.put("serie", serie);
                break;

            case "factorial":
                int num = ((Double) requestData.get("numero")).intValue();
                long factorial = calculateFactorial(num);

                response.put("success", true);
                response.put("numero", num);
                response.put("factorial", factorial);
                break;

            case "estadisticas":
                List<Double> numeros = (List<Double>) requestData.get("numeros");

                double suma = numeros.stream().mapToDouble(Double::doubleValue).sum();
                double promedio = numeros.stream().mapToDouble(Double::doubleValue).average().orElse(0);
                double mayor = numeros.stream().mapToDouble(Double::doubleValue).max().orElse(0);
                double menor = numeros.stream().mapToDouble(Double::doubleValue).min().orElse(0);

                response.put("success", true);
                response.put("suma", suma);
                response.put("promedio", promedio);
                response.put("mayor", mayor);
                response.put("menor", menor);
                break;

            case "paresImpares":
                List<Double> nums = (List<Double>) requestData.get("numeros");
                long pares = nums.stream().filter(n -> n % 2 == 0).count();
                long impares = nums.size() - pares;

                response.put("success", true);
                response.put("pares", pares);
                response.put("impares", impares);
                break;

            default:
                response.put("success", false);
                response.put("message", "Acción no reconocida");
        }
    } catch (Exception e) {
        response.put("success", false);
        response.put("message", "Error: " + e.getMessage());
    }

    return gson.toJson(response);
}

// Métodos auxiliares
private boolean isPrime(int n) {
    if (n <= 1) return false;
    if (n <= 3) return true;
    if (n % 2 == 0 || n % 3 == 0) return false;

    for (int i = 5; i * i <= n; i += 6) {
        if (n % i == 0 || n % (i + 2) == 0) return false;
    }
    return true;
}

private List<Integer> generateFibonacci(int n) {
    List<Integer> serie = new ArrayList<>();
    if (n <= 0) return serie;

    serie.add(0);
    if (n == 1) return serie;

    serie.add(1);
    for (int i = 2; i < n; i++) {
        serie.add(serie.get(i - 1) + serie.get(i - 2));
    }
    return serie;
}

private long calculateFactorial(int n) {
    if (n < 0) return -1;
    if (n == 0 || n == 1) return 1;

    long result = 1;
    for (int i = 2; i <= n; i++) {
        result *= i;
    }
    return result;
}
```

### Paso 2: Actualizar el Componente React

Actualiza `frontend/src/components/Numeros.jsx` con las operaciones implementadas.

---

## 🔄 Workflow de Desarrollo

1. **Implementar lógica en Java** (`AppController.java`)
2. **Rebuild del proyecto**: `mvn clean compile`
3. **Implementar UI en React** (componente correspondiente)
4. **Rebuild del frontend**: `cd frontend && npm run build`
5. **Probar**: `mvn javafx:run`

---

## 💡 Tips de Desarrollo

### Debugging
- Usa `System.out.println()` en Java para debug
- Usa `console.log()` en React para debug
- Los logs de Java aparecen en la consola de Maven
- Los logs de React aparecen en la consola del navegador (si usas modo web dev)

### Testing
- Prueba primero en modo web: `cd frontend && npm run dev`
- Luego prueba integración completa: `mvn javafx:run`

### Versionado
- Haz commits frecuentes con Git
- Documenta cambios importantes

---

## ✅ Checklist de Implementación

### Opción 2: Alumnos
- [ ] Crear modelo `Alumno.java`
- [ ] Implementar método `processAlumnos()` en `AppController.java`
- [ ] Actualizar componente `Alumnos.jsx`
- [ ] Probar registro de alumnos
- [ ] Probar búsqueda
- [ ] Probar cálculo de promedios
- [ ] Probar estadísticas

### Opción 3: Números
- [ ] Implementar métodos auxiliares (`isPrime`, `fibonacci`, `factorial`)
- [ ] Implementar método `processNumeros()` en `AppController.java`
- [ ] Actualizar componente `Numeros.jsx`
- [ ] Probar cada operación numérica
- [ ] Validar inputs
- [ ] Manejar casos extremos (números negativos, cero, etc.)

---

## 📞 Ayuda Adicional

Si tienes problemas:
1. Revisa los logs de Maven
2. Revisa la consola del navegador (modo dev)
3. Verifica que el bridge esté funcionando
4. Consulta el código de referencia en `Meses.jsx` (ya implementado)

---

**¡Buena suerte con la implementación! 🚀**

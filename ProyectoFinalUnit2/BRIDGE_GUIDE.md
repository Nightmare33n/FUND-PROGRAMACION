# Guía del Bridge Automático Java↔React

## ¿Qué cambió?

### Antes (256 líneas)
```javascript
// Cada método requería 20+ líneas de código boilerplate
async login(username, password) {
  try {
    if (this.isReady) {
      const result = this.javaApp.login(username, password);
      return JSON.parse(result);
    } else {
      return { success: false, message: 'DEV' };
    }
  } catch (error) {
    return { success: false, message: 'Error' };
  }
}
// ... repetir para cada método
```

### Ahora (251 líneas, pero extensible infinitamente)
```javascript
// ¡CERO CÓDIGO! El Proxy lo hace automáticamente
// Solo defines el mock en devMocks si quieres desarrollo sin Java
```

## Cómo Usar

### 1. Agregar un Nuevo Método

**En Java (AppController.java):**
```java
public String miNuevoMetodo(String parametro) {
    Map<String, Object> response = new HashMap<>();
    response.put("success", true);
    response.put("data", "Procesado: " + parametro);
    return gson.toJson(response);
}
```

**En React - Ya funciona automáticamente:**
```javascript
const resultado = await bridge.miNuevoMetodo("valor");
console.log(resultado); // { success: true, data: "Procesado: valor" }
```

### 2. Agregar Mock de Desarrollo (Opcional)

Si quieres desarrollar el frontend SIN ejecutar Java:

**En bridge.js, sección devMocks:**
```javascript
this.devMocks = {
  // ... otros mocks existentes

  miNuevoMetodo: (parametro) => ({
    success: true,
    data: `Mock: ${parametro}`
  })
};
```

Ahora puedes usar `npm run dev` y desarrollar sin Java.

### 3. Métodos con Múltiples Parámetros

**Java:**
```java
public String calcular(int a, int b, String operacion) {
    int resultado = operacion.equals("suma") ? a + b : a - b;
    return gson.toJson(Map.of("resultado", resultado));
}
```

**React:**
```javascript
const data = await bridge.calcular(5, 3, "suma");
console.log(data.resultado); // 8
```

### 4. Métodos Void (sin retorno)

**Java:**
```java
public void actualizarEstado() {
    // Hace algo sin retornar
    System.out.println("Estado actualizado");
}
```

**React:**
```javascript
await bridge.actualizarEstado(); // Funciona igual
```

### 5. Manejo de Errores Automático

El bridge maneja errores automáticamente:

```javascript
try {
  const result = await bridge.metodoQueNoExiste();
  // Si no existe el método en Java, retorna:
  // { success: false, message: "Error en la comunicación: ..." }
} catch (error) {
  // Los errores se capturan automáticamente
}
```

## Ventajas

### ✅ Menos Código
- De 256 líneas a 251 líneas
- Pero ahora soporta **infinitos métodos** sin agregar más código

### ✅ Fácil Agregar Métodos
```
ANTES:
1. Agregar método en Java
2. Agregar método en bridge.js (20+ líneas)
3. Duplicar try-catch, JSON.parse, error handling

AHORA:
1. Agregar método en Java
2. Listo ✅
```

### ✅ Mocks Centralizados
Todos los mocks de desarrollo en un solo lugar (`devMocks`)

### ✅ Logs Automáticos
```
[BRIDGE] Llamando a Java: login(2 args)
[DEV] Simulando: processMonth([2,2024])
[ERROR] Error en metodoInvalido: ...
```

### ✅ Type Safety con JSDoc

Puedes agregar type hints:

```javascript
/**
 * Calcula el factorial de un número
 * @param {number} n - Número a calcular
 * @returns {Promise<{success: boolean, resultado: number}>}
 */
// bridge.factorial(n) - Ya funciona, solo documenta
```

## Ejemplos de Uso Real

### Login
```javascript
const { success, message } = await bridge.login("usuario", "123");
if (success) {
  console.log("Bienvenido!");
}
```

### Procesar Mes
```javascript
const data = await bridge.processMonth(2, 2024);
console.log(`${data.monthName} tiene ${data.days} días`);
```

### Cualquier Método Nuevo
```java
// AppController.java
public String obtenerClima(String ciudad) {
    return gson.toJson(Map.of("temperatura", 25, "ciudad", ciudad));
}
```

```javascript
// React - ¡Ya funciona!
const clima = await bridge.obtenerClima("México");
console.log(clima.temperatura); // 25
```

## Debugging

### Ver Métodos Disponibles
El bridge lista los métodos Java al inicializar:

```
[OK] Bridge Java↔React inicializado correctamente
[OK] Métodos disponibles: ["login", "processMonth", "exitApp", ...]
```

### Modo Desarrollo
Si no hay Java conectado:
```
[WARNING] Backend Java no disponible. Usando modo de desarrollo con mocks.
[DEV] Simulando: login(["usuario","123"])
```

### Método sin Mock
Si llamas un método que no existe en `devMocks`:
```
[DEV] Mock no definido para 'nuevoMetodo', usando respuesta genérica
```

## Migración de Código Existente

Todo el código existente sigue funcionando igual:

```javascript
// ANTES y DESPUÉS - Idéntico
const result = await bridge.login(username, password);
const monthData = await bridge.processMonth(2, 2024);
bridge.exitApp(); // No async
```

**No necesitas cambiar nada en tus componentes React.**

## Preguntas Frecuentes

### ¿Necesito cambiar mis componentes?
**No.** La API es idéntica.

### ¿Funciona con métodos existentes?
**Sí.** Todos los métodos existentes siguen funcionando.

### ¿Puedo usar async/await?
**Sí.** Todos los métodos retornan Promises.

### ¿Qué pasa si el método no existe en Java?
El bridge retorna:
```javascript
{
  success: false,
  message: "Error en la comunicación: ...",
  error: "TypeError: ..."
}
```

### ¿Cómo agrego validación de tipos?
Usa JSDoc o TypeScript definitions:

```javascript
/**
 * @typedef {Object} LoginResponse
 * @property {boolean} success
 * @property {string} message
 */

/**
 * @param {string} username
 * @param {string} password
 * @returns {Promise<LoginResponse>}
 */
// El IDE ahora tiene autocomplete
```

## Resumen

**Método tradicional:**
- 20+ líneas por método
- Código duplicado
- Difícil de mantener

**Con Proxy (ahora):**
- 0 líneas por método
- Automático
- Fácil de extender

**Para agregar método:**
1. Declara en Java
2. (Opcional) Mock en devMocks
3. Listo

---

**¿Preguntas?** Revisa los ejemplos en `frontend/src/services/bridge.js`

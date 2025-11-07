# Tutorial: Agregar Nueva Funcionalidad (Sumar 2 Números)

Este tutorial te guiará paso a paso para agregar una nueva funcionalidad completa: un menú para sumar 2 números.

## Resultado Final

- Menú principal con opción "Calculadora"
- Página con 2 inputs y un botón
- Backend Java que suma los números
- Frontend React que muestra el resultado

---

## PASO 1: Crear el Componente React (Frontend)

### 1.1 Crear archivo del componente

**Ubicación**: `frontend/src/components/Calculadora.jsx`

**Crear archivo nuevo** con este contenido:

```jsx
/* Calculadora START */

import { useState } from 'react';
import bridge from '../services/bridge';

/**
 * Componente Calculadora - Suma dos números
 */
function Calculadora({ onBack }) {
  const [numero1, setNumero1] = useState('');
  const [numero2, setNumero2] = useState('');
  const [resultado, setResultado] = useState(null);
  const [error, setError] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setIsProcessing(true);

    const num1 = parseFloat(numero1);
    const num2 = parseFloat(numero2);

    // Validación
    if (isNaN(num1) || isNaN(num2)) {
      setError('Por favor ingresa números válidos');
      setIsProcessing(false);
      return;
    }

    try {
      // Llamar al backend Java - El método sumarNumeros se creará en el siguiente paso
      const result = await bridge.sumarNumeros(num1, num2);

      if (result.success) {
        setResultado(result.resultado);
      } else {
        setError(result.message || 'Error al sumar');
      }
    } catch (err) {
      setError('Error en la comunicación con el servidor');
      console.error(err);
    } finally {
      setIsProcessing(false);
    }
  };

  const handleReset = () => {
    setNumero1('');
    setNumero2('');
    setResultado(null);
    setError('');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-6">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="mb-6 animate-fade-in">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-light text-slate-800 tracking-tight">Calculadora</h1>
              <p className="text-sm text-slate-500 mt-1">Suma de dos números</p>
            </div>
            <button
              onClick={onBack}
              className="flex items-center gap-2 px-4 py-2 bg-white hover:bg-slate-50 text-slate-700 rounded-xl border border-slate-200 transition-all duration-200 text-sm font-medium cursor-pointer"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
              Volver
            </button>
          </div>
        </div>

        {/* Formulario */}
        <div className="bg-white rounded-2xl p-8 border border-slate-200 shadow-sm animate-slide-up">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Número 1 */}
            <div className="space-y-2">
              <label className="block text-sm font-medium text-slate-700">
                Primer Número
              </label>
              <input
                type="number"
                step="any"
                value={numero1}
                onChange={(e) => setNumero1(e.target.value)}
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-slate-400 focus:border-transparent outline-none transition-all duration-200 text-slate-800"
                placeholder="Ej: 5"
                required
                disabled={isProcessing}
              />
            </div>

            {/* Número 2 */}
            <div className="space-y-2">
              <label className="block text-sm font-medium text-slate-700">
                Segundo Número
              </label>
              <input
                type="number"
                step="any"
                value={numero2}
                onChange={(e) => setNumero2(e.target.value)}
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-slate-400 focus:border-transparent outline-none transition-all duration-200 text-slate-800"
                placeholder="Ej: 3"
                required
                disabled={isProcessing}
              />
            </div>

            {/* Error */}
            {error && (
              <div className="bg-rose-50 border border-rose-200 text-rose-700 px-4 py-3 rounded-xl text-sm animate-fade-in">
                {error}
              </div>
            )}

            {/* Resultado */}
            {resultado !== null && !error && (
              <div className="bg-emerald-50 border border-emerald-200 text-emerald-700 px-4 py-3 rounded-xl text-sm animate-fade-in">
                <p className="font-medium">Resultado: {resultado}</p>
                <p className="text-xs mt-1">{numero1} + {numero2} = {resultado}</p>
              </div>
            )}

            {/* Botones */}
            <div className="flex gap-3">
              <button
                type="submit"
                disabled={isProcessing}
                className="flex-1 bg-slate-800 hover:bg-slate-900 text-white font-medium py-3 rounded-xl transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
              >
                {isProcessing ? 'Calculando...' : 'Sumar'}
              </button>

              <button
                type="button"
                onClick={handleReset}
                className="px-6 bg-slate-100 hover:bg-slate-200 text-slate-700 font-medium py-3 rounded-xl transition-all duration-200 cursor-pointer"
              >
                Limpiar
              </button>
            </div>
          </form>
        </div>

        {/* Historial (opcional) */}
        <div className="mt-6 bg-blue-50 rounded-xl p-4 border border-blue-100 animate-fade-in" style={{ animationDelay: '100ms' }}>
          <p className="text-blue-800 text-sm">
            Esta calculadora suma dos números usando el backend Java.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Calculadora;

/* Calculadora END */
```

---

## PASO 2: Agregar la Opción al Menú Principal

### 2.1 Modificar MainMenu.jsx

**Archivo**: `frontend/src/components/MainMenu.jsx`

**Línea 1**: Importar el nuevo componente (después de la línea 4)

```jsx
import Meses from './Meses';
import Alumnos from './Alumnos';
import Numeros from './Numeros';
import Calculadora from './Calculadora';  // ← AGREGAR ESTA LÍNEA
```

**Línea 16-41**: Agregar nueva opción al menú (modifica el array `menuOptions`)

```jsx
const menuOptions = [
  {
    id: 1,
    title: 'Meses',
    description: 'Gestión y análisis de meses del año',
    gradient: 'from-slate-600 to-slate-800'
  },
  {
    id: 2,
    title: 'Alumnos',
    description: 'Administración de alumnos',
    gradient: 'from-slate-500 to-slate-700'
  },
  {
    id: 3,
    title: 'Números',
    description: 'Operaciones con números',
    gradient: 'from-slate-700 to-slate-900'
  },
  // ← AGREGAR ESTE NUEVO OBJETO
  {
    id: 5,
    title: 'Calculadora',
    description: 'Suma de dos números',
    gradient: 'from-blue-600 to-blue-800'
  },
  // ← FIN
  {
    id: 4,
    title: 'Salir',
    description: 'Para salir revisa el CLI en la terminal',
    gradient: 'from-rose-500 to-rose-700'
  },
];
```

**Línea 101-107**: Agregar navegación al componente (después de `else if (selectedOption === 3)`)

```jsx
if (selectedOption === 1) {
  return <Meses onBack={handleBack} />;
} else if (selectedOption === 2) {
  return <Alumnos onBack={handleBack} />;
} else if (selectedOption === 3) {
  return <Numeros onBack={handleBack} />;
} else if (selectedOption === 5) {  // ← AGREGAR ESTAS 2 LÍNEAS
  return <Calculadora onBack={handleBack} />;
}
```

---

## PASO 3: Agregar Mock de Desarrollo (Opcional)

**Archivo**: `frontend/src/services/bridge.js`

**Línea 37-92**: Agregar en la sección `devMocks` (antes de `getCurrentUser`)

```javascript
this.devMocks = {
  // ... otros mocks existentes

  // ← AGREGAR ESTE MOCK ANTES DE getCurrentUser
  sumarNumeros: (num1, num2) => ({
    success: true,
    resultado: num1 + num2
  }),

  // Obtener usuario actual
  getCurrentUser: () => ({
    username: 'DEV_MODE'
  }),
  // ...
};
```

**Ubicación exacta**: Después de `processNumeros` (línea ~80) y antes de `getCurrentUser` (línea ~83)

---

## PASO 4: Crear el Método en Java (Backend)

### 4.1 Modificar AppController.java

**Archivo**: `src/main/java/com/proyectofinal/controller/AppController.java`

**Ubicación**: Al final de la clase, antes del último `}` (después de `exitApp()`, línea ~248)

**Agregar este método**:

```java
/**
 * CALCULADORA: Suma dos números
 * @param num1 primer número
 * @param num2 segundo número
 * @return JSON con el resultado de la suma
 */
public String sumarNumeros(double num1, double num2) {
    Map<String, Object> response = new HashMap<>();

    try {
        double resultado = num1 + num2;

        response.put("success", true);
        response.put("resultado", resultado);
        response.put("operacion", num1 + " + " + num2);

        System.out.println("[CALC] Suma realizada: " + num1 + " + " + num2 + " = " + resultado);

    } catch (Exception e) {
        response.put("success", false);
        response.put("message", "Error al realizar la suma: " + e.getMessage());
        System.err.println("[ERROR] Error en suma: " + e.getMessage());
    }

    return gson.toJson(response);
}
```

**Posición exacta en AppController.java**:

```java
public class AppController {
    // ... código existente ...

    public void exitApp() {
        // ... código existente ...
    }

    // ← AGREGAR EL NUEVO MÉTODO AQUÍ, DESPUÉS DE exitApp()

    /**
     * CALCULADORA: Suma dos números
     * ...
     */
    public String sumarNumeros(double num1, double num2) {
        // ... código del método
    }

} // ← Este es el cierre de la clase
```

---

## PASO 5: Probar la Funcionalidad

### 5.1 Modo Desarrollo (sin Java)

```bash
npm run dev
```

1. Abre http://localhost:5173
2. Haz login (usuario: `usuario`, password: `123`)
3. Haz clic en "Calculadora"
4. Ingresa dos números
5. Verás en consola: `[DEV] Simulando: sumarNumeros([5,3])`
6. El resultado será la suma (mock de desarrollo)

### 5.2 Modo Producción (con Java)

```bash
npm run rebuild
npm start
```

1. La aplicación se abre automáticamente
2. Haz login
3. Haz clic en "Calculadora"
4. Ingresa dos números
5. Verás en consola Java: `[CALC] Suma realizada: 5.0 + 3.0 = 8.0`
6. El resultado viene del backend real

---

## PASO 6: Verificar que Todo Funciona

### Checklist:

- [ ] El archivo `Calculadora.jsx` existe en `frontend/src/components/`
- [ ] `MainMenu.jsx` importa `Calculadora`
- [ ] El menú muestra la opción "Calculadora"
- [ ] El mock está en `bridge.js` (devMocks)
- [ ] El método `sumarNumeros` está en `AppController.java`
- [ ] `npm run dev` funciona con el mock
- [ ] `npm start` funciona con Java real

---

## RESUMEN DE CAMBIOS

### Archivos Creados (1):
```
frontend/src/components/Calculadora.jsx  [NUEVO]
```

### Archivos Modificados (3):

**1. `frontend/src/components/MainMenu.jsx`**
- Línea 4: Import de Calculadora
- Línea 16-41: Agregar opción al array menuOptions
- Línea 101-107: Agregar case para selectedOption === 5

**2. `frontend/src/services/bridge.js`**
- Línea ~80: Agregar mock `sumarNumeros` en devMocks

**3. `src/main/java/com/proyectofinal/controller/AppController.java`**
- Línea ~248: Agregar método `sumarNumeros(double, double)`

---

## EXTENSIONES OPCIONALES

### Agregar más operaciones:

**Modificar Calculadora.jsx** para incluir selector de operación:

```jsx
const [operacion, setOperacion] = useState('suma');

// En el formulario:
<select value={operacion} onChange={(e) => setOperacion(e.target.value)}>
  <option value="suma">Suma</option>
  <option value="resta">Resta</option>
  <option value="multiplicacion">Multiplicación</option>
  <option value="division">División</option>
</select>

// Al enviar:
const result = await bridge.calcular(num1, num2, operacion);
```

**En Java (AppController.java)**:

```java
public String calcular(double num1, double num2, String operacion) {
    double resultado = switch(operacion) {
        case "suma" -> num1 + num2;
        case "resta" -> num1 - num2;
        case "multiplicacion" -> num1 * num2;
        case "division" -> num1 / num2;
        default -> 0;
    };
    return gson.toJson(Map.of("success", true, "resultado", resultado));
}
```

---

## NOTAS IMPORTANTES

### Sobre el Bridge Automático:

**NO necesitas**:
- ❌ Agregar método en `bridge.js` manualmente
- ❌ Hacer try-catch manualmente
- ❌ Parsear JSON manualmente

**El Proxy lo hace automáticamente**:
- ✅ Solo declara el método en Java
- ✅ Opcional: Agrega mock en devMocks
- ✅ Ya funciona en React: `await bridge.tuMetodo()`

### Convención de Nombres:

- **Java**: `camelCase` → `sumarNumeros()`
- **React**: Mismo nombre → `bridge.sumarNumeros()`
- **Componente**: `PascalCase` → `Calculadora.jsx`

### Debugging:

Si algo no funciona, revisa la consola del navegador:
```
[BRIDGE] Llamando a Java: sumarNumeros(2 args)  ← Modo producción
[DEV] Simulando: sumarNumeros([5,3])           ← Modo desarrollo
[ERROR] Error en sumarNumeros: ...             ← Si hay error
```

---

## PRÓXIMOS PASOS

Ahora que sabes cómo agregar funcionalidades, puedes:

1. **Implementar Alumnos** (opción 2 del menú)
2. **Implementar Números** (opción 3 del menú)
3. **Agregar más operaciones** a la calculadora
4. **Crear tu propia funcionalidad** personalizada

El proceso siempre es el mismo:
1. Crear componente React
2. Agregarlo al menú
3. Crear método en Java
4. (Opcional) Mock en bridge.js
5. Probar

---

¿Tienes dudas? Revisa:
- `BRIDGE_GUIDE.md` - Cómo funciona el bridge
- `DEV_GUIDE.md` - Comandos de desarrollo
- Los componentes existentes como ejemplo

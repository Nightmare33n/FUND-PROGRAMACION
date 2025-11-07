/**
 * Bridge START
 *
 * Bridge - Comunicación automatizada entre React (Frontend) y Java (Backend)
 * Utiliza ES6 Proxy para generar métodos dinámicamente y eliminar código boilerplate
 *
 * CÓMO FUNCIONA:
 * 1. Cualquier método que llames en el bridge (ej: bridge.login()) se intercepta
 * 2. Si el backend Java está disponible, llama al método Java automáticamente
 * 3. Si no (modo desarrollo), usa un mock predefinido
 * 4. Parsea JSON automáticamente y maneja errores
 *
 * AGREGAR NUEVOS MÉTODOS:
 * 1. Declara el método público en AppController.java
 * 2. Opcional: Agrega un mock en devMocks (para desarrollo sin Java)
 * 3. Listo - Ya funciona automáticamente
 *
 * EJEMPLO:
 * // En Java (AppController.java)
 * public String miNuevoMetodo(String param) {
 *   return gson.toJson(Map.of("result", param));
 * }
 *
 * // En React - Ya funciona automáticamente:
 * const data = await bridge.miNuevoMetodo("valor");
 */

class JavaBridge {
  constructor() {
    this.javaApp = null;
    this.isReady = false;

    /**
     * Mocks centralizados para modo desarrollo (cuando Java no está disponible)
     * Agrega aquí los mocks de tus nuevos métodos para poder desarrollar sin ejecutar Java
     */
    this.devMocks = {
      // PRIMERA PARTE: Login
      login: (username, password) => ({
        success: username === 'usuario' && password === '123',
        message: username === 'usuario' && password === '123'
          ? 'Acceso permitido'
          : 'Acceso denegado, intente de nuevo'
      }),

      // SEGUNDA PARTE - OPCIÓN 1: Meses
      processMonth: (month, year) => {
        const days = this._getDaysInMonth(month, year);
        const isLeap = this._isLeapYear(year);
        return {
          success: true,
          month,
          monthName: this._getMonthName(month),
          year,
          days,
          isLeapYear: isLeap,
          monthCount: 1,
          leapYearCount: isLeap ? 1 : 0,
          allMonthCounts: { [month]: 1 }
        };
      },

      resetMonthStats: () => ({
        success: true,
        message: 'Estadísticas reiniciadas'
      }),

      // SEGUNDA PARTE - OPCIÓN 2: Alumnos
      processAlumnos: (action, data) => ({
        success: true,
        message: 'Función de Alumnos - Modo desarrollo',
        action
      }),

      // SEGUNDA PARTE - OPCIÓN 3: Números
      processNumeros: (action, data) => ({
        success: true,
        message: 'Función de Números - Modo desarrollo',
        action
      }),

      // ALUMNOS - TAB 1: Materias
      procesarMaterias: (calificaciones) => {
        const total = calificaciones.length;
        const aprobadas = calificaciones.filter(c => c >= 70).length;
        const reprobadas = total - aprobadas;
        const promedio = calificaciones.reduce((a, b) => a + b, 0) / total;
        const porcentajeAprobacion = (aprobadas / total) * 100;

        return {
          success: true,
          total,
          aprobadas,
          reprobadas,
          promedio,
          porcentajeAprobacion,
          calificaciones
        };
      },

      // ALUMNOS - TAB 2: Estaturas
      procesarEstaturas: (estaturas) => {
        const total = estaturas.length;
        const bajos = estaturas.filter(e => e < 1.60).length;
        const medianos = estaturas.filter(e => e >= 1.60 && e <= 1.75).length;
        const altos = estaturas.filter(e => e > 1.75).length;
        const promedio = estaturas.reduce((a, b) => a + b, 0) / total;
        const minima = Math.min(...estaturas);
        const maxima = Math.max(...estaturas);

        return {
          success: true,
          total,
          bajos,
          medianos,
          altos,
          promedio,
          minima,
          maxima,
          estaturas
        };
      },

      // ALUMNOS - TAB 3: Carreras
      procesarCarreras: (carreras) => {
        const distribucion = {
          Sistemas: carreras.filter(c => c === 1).length,
          Industrial: carreras.filter(c => c === 2).length,
          Electrónica: carreras.filter(c => c === 3).length,
          Gestión: carreras.filter(c => c === 4).length,
          Mecatrónica: carreras.filter(c => c === 5).length
        };

        const carreraMasPopular = Object.entries(distribucion).reduce((a, b) =>
          b[1] > a[1] ? b : a
        )[0];
        const alumnosEnMasPopular = distribucion[carreraMasPopular];

        return {
          success: true,
          total: carreras.length,
          distribucion,
          carreraMasPopular,
          alumnosEnMasPopular
        };
      },

      // NÚMEROS - TAB 1: Clasificación
      procesarParesImpares: (numeros) => {
        const neutros = numeros.filter(n => n === 0);
        const paresPositivos = numeros.filter(n => n > 0 && n % 2 === 0);
        const paresNegativos = numeros.filter(n => n < 0 && n % 2 === 0);
        const imparesPositivos = numeros.filter(n => n > 0 && n % 2 !== 0);
        const imparesNegativos = numeros.filter(n => n < 0 && n % 2 !== 0);

        const calcPromedio = (arr) => arr.length > 0 ? arr.reduce((a, b) => a + b, 0) / arr.length : 0;

        return {
          success: true,
          total: numeros.length,
          promedio: calcPromedio(numeros),
          neutros,
          paresPositivos,
          paresNegativos,
          imparesPositivos,
          imparesNegativos,
          promedioParesPositivos: calcPromedio(paresPositivos),
          promedioParesNegativos: calcPromedio(paresNegativos),
          promedioImparesPositivos: calcPromedio(imparesPositivos),
          promedioImparesNegativos: calcPromedio(imparesNegativos)
        };
      },

      // NÚMEROS - TAB 2: Tablas de multiplicar
      generarTablaMultiplicar: (numero) => {
        const tabla = Array.from({ length: 12 }, (_, i) => numero * (i + 1));
        return {
          success: true,
          numero,
          tabla
        };
      },

      // NÚMEROS - TAB 3: Conversiones
      convertir: (valor, tipo) => {
        let resultado = 0;
        const conversiones = {
          temperatura_AaB: () => (valor * 9/5) + 32, // C -> F
          temperatura_BaA: () => (valor - 32) * 5/9, // F -> C
          moneda_AaB: () => valor / 17.0, // MXN -> USD
          moneda_BaA: () => valor * 17.0, // USD -> MXN
          peso_AaB: () => valor * 2.20462, // Kg -> Lb
          peso_BaA: () => valor / 2.20462, // Lb -> Kg
          distancia_AaB: () => valor * 0.621371, // Km -> Mi
          distancia_BaA: () => valor / 0.621371 // Mi -> Km
        };

        resultado = conversiones[tipo] ? conversiones[tipo]() : 0;

        return {
          success: true,
          resultado,
          valorOriginal: valor,
          tipo
        };
      },

      // Obtener usuario actual
      getCurrentUser: () => ({
        username: 'DEV_MODE'
      }),

      // Salir de la aplicación (modo desarrollo)
      exitApp: () => {
        alert('En producción, esto cerraría la aplicación');
        return { success: true, message: 'Simulación de cierre' };
      }
    };

    // Retornar un Proxy que intercepta todas las llamadas de métodos
    return new Proxy(this, {
      get(target, prop) {
        // Propiedades y métodos internos que NO deben ser interceptados
        const internalProps = [
          'javaApp',
          'isReady',
          'devMocks',
          'initialize',
          '_getDaysInMonth',
          '_isLeapYear',
          '_getMonthName'
        ];

        // Si es una propiedad interna, retornarla directamente
        if (internalProps.includes(prop) || prop.startsWith('_')) {
          return target[prop];
        }

        // Si no existe en devMocks, podría ser un método personalizado
        // o un typo - lo manejamos de forma genérica

        // Crear un método dinámico para este prop
        return async function(...args) {
          const methodName = prop;

          try {
            if (target.isReady && target.javaApp) {
              // MODO PRODUCCIÓN: Llamar al método Java real
              console.log(`[BRIDGE] Llamando a Java: ${methodName}(${args.length} args)`);

              // Llamar al método Java
              const result = target.javaApp[methodName](...args);

              // Si el resultado es un string, intentar parsearlo como JSON
              if (typeof result === 'string') {
                try {
                  return JSON.parse(result);
                } catch {
                  // Si no es JSON válido, retornar el string tal cual
                  return result;
                }
              }

              // Si no es string, retornarlo directamente (ej: void, boolean, etc)
              return result;

            } else {
              // MODO DESARROLLO: Usar mock si existe
              console.log(`[DEV] Simulando: ${methodName}(${JSON.stringify(args)})`);

              if (target.devMocks[methodName]) {
                return target.devMocks[methodName](...args);
              } else {
                // Mock genérico para métodos sin mock definido
                console.warn(`[DEV] Mock no definido para '${methodName}', usando respuesta genérica`);
                return {
                  success: true,
                  message: `Mock genérico para ${methodName}`,
                  methodName,
                  args
                };
              }
            }
          } catch (error) {
            // Manejo centralizado de errores
            console.error(`[ERROR] Error en ${methodName}:`, error);
            return {
              success: false,
              message: `Error en la comunicación: ${error.message}`,
              error: error.toString()
            };
          }
        };
      }
    });
  }

  /**
   * Inicializa la conexión con el backend Java
   * Debe llamarse al inicio de la aplicación (en App.jsx useEffect)
   *
   * @returns {boolean} true si se conectó a Java, false si está en modo desarrollo
   */
  initialize() {
    // En JavaFX WebView, el objeto 'javaApp' está expuesto globalmente
    if (window.javaApp) {
      this.javaApp = window.javaApp;
      this.isReady = true;
      console.log('[OK] Bridge Java↔React inicializado correctamente');
      console.log('[OK] Métodos disponibles:', Object.keys(window.javaApp).filter(k => typeof window.javaApp[k] === 'function'));
      return true;
    } else {
      console.warn('[WARNING] Backend Java no disponible. Usando modo de desarrollo con mocks.');
      this.isReady = false;
      return false;
    }
  }

  // ========== Funciones auxiliares para modos de desarrollo ==========
  // Estas funciones se usan en los mocks y tienen prefijo _ para no ser interceptadas

  /**
   * Calcula los días de un mes (usado en mocks de desarrollo)
   * @private
   */
  _getDaysInMonth(month, year) {
    const daysInMonth = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
    if (month === 2 && this._isLeapYear(year)) {
      return 29;
    }
    return daysInMonth[month - 1];
  }

  /**
   * Determina si un año es bisiesto (usado en mocks de desarrollo)
   * @private
   */
  _isLeapYear(year) {
    return (year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0);
  }

  /**
   * Obtiene el nombre del mes en español (usado en mocks de desarrollo)
   * @private
   */
  _getMonthName(month) {
    const months = [
      '', 'Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
      'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'
    ];
    return months[month] || 'Desconocido';
  }
}

/**
 * Instancia única del bridge (Singleton)
 * Importa y usa esto en tus componentes React
 *
 * @example
 * import bridge from './services/bridge';
 *
 * // Inicializar en App.jsx
 * useEffect(() => { bridge.initialize(); }, []);
 *
 * // Usar en componentes
 * const result = await bridge.login(username, password);
 * const monthData = await bridge.processMonth(2, 2024);
 * bridge.exitApp(); // No es async
 */
const bridge = new JavaBridge();

export default bridge;

/**
 * Bridge END
 */

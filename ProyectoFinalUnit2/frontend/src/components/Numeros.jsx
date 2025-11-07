/* Números START */

import { useState } from 'react';
import bridge from '../services/bridge';

/**
 * SEGUNDA PARTE - OPCIÓN 3: Números
 * Tres secciones:
 * 1. Pares-Impares-Neutros: Clasificación de números
 * 2. Tablas de Multiplicar: Generación de tablas
 * 3. Conversiones: Temperatura, Moneda, Peso, Distancia
 */
function Numeros({ onBack }) {
  const [activeTab, setActiveTab] = useState('clasificacion');

  // Tab 1: Clasificación de números
  const [numerosInput, setNumerosInput] = useState('');
  const [resultadoClasificacion, setResultadoClasificacion] = useState(null);
  const [errorClasificacion, setErrorClasificacion] = useState('');
  const [processingClasificacion, setProcessingClasificacion] = useState(false);

  // Tab 2: Tablas de multiplicar
  const [tablaNumero, setTablaNumero] = useState(5);
  const [resultadoTabla, setResultadoTabla] = useState(null);
  const [processingTabla, setProcessingTabla] = useState(false);

  // Tab 3: Conversiones
  const [tipoConversion, setTipoConversion] = useState('temperatura');
  const [valorConversion, setValorConversion] = useState('');
  const [direccionConversion, setDireccionConversion] = useState('AaB'); // A→B o B→A
  const [historialConversiones, setHistorialConversiones] = useState([]);
  const [processingConversion, setProcessingConversion] = useState(false);

  const tabs = [
    { id: 'clasificacion', nombre: 'Pares-Impares-Neutros', icono: '🔢' },
    { id: 'tablas', nombre: 'Tablas de Multiplicar', icono: '✖️' },
    { id: 'conversiones', nombre: 'Conversiones', icono: '🔄' }
  ];

  // ========== TAB 1: Clasificación de Números ==========

  const handleClasificarNumeros = async (e) => {
    e.preventDefault();
    setErrorClasificacion('');
    setProcessingClasificacion(true);

    try {
      // Parsear los números ingresados (separados por comas o espacios)
      const numerosArray = numerosInput
        .split(/[,\s]+/)
        .map(n => n.trim())
        .filter(n => n !== '')
        .map(n => parseInt(n));

      // Validar que todos sean números válidos
      if (numerosArray.length === 0) {
        setErrorClasificacion('Ingresa al menos un número');
        setProcessingClasificacion(false);
        return;
      }

      if (numerosArray.some(isNaN)) {
        setErrorClasificacion('Todos los valores deben ser números enteros válidos');
        setProcessingClasificacion(false);
        return;
      }

      // Llamar al backend
      const resultado = await bridge.procesarParesImpares(numerosArray);

      if (resultado.success) {
        setResultadoClasificacion(resultado);
      } else {
        setErrorClasificacion(resultado.message || 'Error al clasificar números');
      }
    } catch (error) {
      setErrorClasificacion('Error en la comunicación con el servidor');
      console.error(error);
    } finally {
      setProcessingClasificacion(false);
    }
  };

  const limpiarClasificacion = () => {
    setNumerosInput('');
    setResultadoClasificacion(null);
    setErrorClasificacion('');
  };

  // ========== TAB 2: Tablas de Multiplicar ==========

  const handleGenerarTabla = async (e) => {
    e.preventDefault();
    setProcessingTabla(true);

    try {
      const resultado = await bridge.generarTablaMultiplicar(tablaNumero);

      if (resultado.success) {
        setResultadoTabla(resultado);
      }
    } catch (error) {
      console.error(error);
    } finally {
      setProcessingTabla(false);
    }
  };

  // ========== TAB 3: Conversiones ==========

  const conversionesConfig = {
    temperatura: {
      nombre: 'Temperatura',
      unidadA: '°C',
      unidadB: '°F',
      nombreA: 'Celsius',
      nombreB: 'Fahrenheit'
    },
    moneda: {
      nombre: 'Moneda',
      unidadA: 'MXN',
      unidadB: 'USD',
      nombreA: 'Pesos',
      nombreB: 'Dólares'
    },
    peso: {
      nombre: 'Peso',
      unidadA: 'Kg',
      unidadB: 'Lb',
      nombreA: 'Kilogramos',
      nombreB: 'Libras'
    },
    distancia: {
      nombre: 'Distancia',
      unidadA: 'Km',
      unidadB: 'Mi',
      nombreA: 'Kilómetros',
      nombreB: 'Millas'
    }
  };

  const handleConvertir = async (e) => {
    e.preventDefault();
    setProcessingConversion(true);

    try {
      const valor = parseFloat(valorConversion);

      if (isNaN(valor)) {
        setProcessingConversion(false);
        return;
      }

      const config = conversionesConfig[tipoConversion];
      const tipoCompleto = `${tipoConversion}_${direccionConversion}`;

      const resultado = await bridge.convertir(valor, tipoCompleto);

      if (resultado.success) {
        // Agregar al historial
        const nuevaConversion = {
          id: Date.now(),
          tipo: tipoConversion,
          valor: valor,
          resultado: resultado.resultado,
          unidadOrigen: direccionConversion === 'AaB' ? config.unidadA : config.unidadB,
          unidadDestino: direccionConversion === 'AaB' ? config.unidadB : config.unidadA,
          timestamp: new Date().toLocaleTimeString()
        };

        setHistorialConversiones([nuevaConversion, ...historialConversiones.slice(0, 4)]);
        setValorConversion('');
      }
    } catch (error) {
      console.error(error);
    } finally {
      setProcessingConversion(false);
    }
  };

  const limpiarHistorial = () => {
    setHistorialConversiones([]);
  };

  const intercambiarDireccion = () => {
    setDireccionConversion(direccionConversion === 'AaB' ? 'BaA' : 'AaB');
  };

  // ========== RENDER ==========

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-6">
      <div className="max-w-6xl mx-auto">
        {/* Header START */}
        <div className="mb-6 animate-fade-in">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-light text-slate-800 tracking-tight">Operaciones con Números</h1>
              <p className="text-sm text-slate-500 mt-1">Clasificación, tablas y conversiones</p>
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
        {/* Header END */}

        {/* Tabs Navigation START */}
        <div className="bg-white rounded-2xl p-2 border border-slate-200 shadow-sm mb-6 animate-slide-up">
          <div className="flex gap-2">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex-1 py-3 px-4 rounded-xl font-medium text-sm transition-all duration-200 cursor-pointer ${
                  activeTab === tab.id
                    ? 'bg-slate-800 text-white shadow-md'
                    : 'bg-transparent text-slate-600 hover:bg-slate-50'
                }`}
              >
                <span className="mr-2">{tab.icono}</span>
                {tab.nombre}
              </button>
            ))}
          </div>
        </div>
        {/* Tabs Navigation END */}

        {/* Tab Content START */}
        <div className="bg-white rounded-2xl p-8 border border-slate-200 shadow-sm animate-slide-up">

          {/* TAB 1: Clasificación Pares-Impares-Neutros START */}
          {activeTab === 'clasificacion' && (
            <div className="space-y-6">
              <div>
                <h2 className="text-xl font-semibold text-slate-800 mb-2">Clasificación de Números</h2>
                <p className="text-sm text-slate-500">
                  Ingresa números separados por comas o espacios para clasificarlos
                </p>
              </div>

              <form onSubmit={handleClasificarNumeros} className="space-y-6">
                {/* Input de números */}
                <div className="space-y-2">
                  <label className="block text-sm font-medium text-slate-700">
                    Números a clasificar
                  </label>
                  <input
                    type="text"
                    value={numerosInput}
                    onChange={(e) => setNumerosInput(e.target.value)}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-slate-400 focus:border-transparent outline-none transition-all duration-200 text-slate-800"
                    placeholder="Ej: 12, -5, 0, 7, -8, 15"
                    disabled={processingClasificacion}
                  />
                  <p className="text-xs text-slate-500">
                    Puedes usar números positivos, negativos o cero
                  </p>
                </div>

                {/* Error */}
                {errorClasificacion && (
                  <div className="bg-rose-50 border border-rose-200 text-rose-700 px-4 py-3 rounded-xl text-sm animate-fade-in">
                    {errorClasificacion}
                  </div>
                )}

                {/* Resultado */}
                {resultadoClasificacion && !errorClasificacion && (
                  <div className="space-y-4 animate-fade-in">
                    {/* Resumen */}
                    <div className="bg-slate-50 rounded-xl p-4 border border-slate-200">
                      <h3 className="font-medium text-slate-800 mb-3">Resumen de Clasificación</h3>
                      <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                        <div className="bg-white p-3 rounded-lg border border-slate-200">
                          <p className="text-xs text-slate-500 mb-1">Total</p>
                          <p className="text-2xl font-bold text-slate-800">{resultadoClasificacion.total}</p>
                        </div>
                        <div className="bg-white p-3 rounded-lg border border-slate-200">
                          <p className="text-xs text-slate-500 mb-1">Neutros (0)</p>
                          <p className="text-2xl font-bold text-slate-600">{resultadoClasificacion.neutros?.length || 0}</p>
                        </div>
                        <div className="bg-white p-3 rounded-lg border border-slate-200">
                          <p className="text-xs text-slate-500 mb-1">Promedio</p>
                          <p className="text-2xl font-bold text-slate-800">{resultadoClasificacion.promedio?.toFixed(2)}</p>
                        </div>
                      </div>
                    </div>

                    {/* Categorías con chips */}
                    <div className="space-y-3">
                      {/* Neutros */}
                      {resultadoClasificacion.neutros && resultadoClasificacion.neutros.length > 0 && (
                        <div className="bg-slate-50 rounded-xl p-4 border border-slate-200">
                          <div className="flex items-center justify-between mb-2">
                            <h4 className="font-medium text-slate-700 text-sm">Neutros (0)</h4>
                            <span className="text-xs bg-slate-200 text-slate-700 px-2 py-1 rounded-full">
                              {resultadoClasificacion.neutros.length}
                            </span>
                          </div>
                          <div className="flex flex-wrap gap-2">
                            {resultadoClasificacion.neutros.map((num, idx) => (
                              <span key={idx} className="px-3 py-1 bg-slate-200 text-slate-800 rounded-full text-sm font-medium">
                                {num}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Pares Positivos */}
                      {resultadoClasificacion.paresPositivos && resultadoClasificacion.paresPositivos.length > 0 && (
                        <div className="bg-emerald-50 rounded-xl p-4 border border-emerald-200">
                          <div className="flex items-center justify-between mb-2">
                            <h4 className="font-medium text-emerald-700 text-sm">Pares Positivos</h4>
                            <span className="text-xs bg-emerald-200 text-emerald-700 px-2 py-1 rounded-full">
                              {resultadoClasificacion.paresPositivos.length} | Promedio: {resultadoClasificacion.promedioParesPositivos?.toFixed(2)}
                            </span>
                          </div>
                          <div className="flex flex-wrap gap-2">
                            {resultadoClasificacion.paresPositivos.map((num, idx) => (
                              <span key={idx} className="px-3 py-1 bg-emerald-200 text-emerald-800 rounded-full text-sm font-medium">
                                {num}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Pares Negativos */}
                      {resultadoClasificacion.paresNegativos && resultadoClasificacion.paresNegativos.length > 0 && (
                        <div className="bg-rose-50 rounded-xl p-4 border border-rose-200">
                          <div className="flex items-center justify-between mb-2">
                            <h4 className="font-medium text-rose-700 text-sm">Pares Negativos</h4>
                            <span className="text-xs bg-rose-200 text-rose-700 px-2 py-1 rounded-full">
                              {resultadoClasificacion.paresNegativos.length} | Promedio: {resultadoClasificacion.promedioParesNegativos?.toFixed(2)}
                            </span>
                          </div>
                          <div className="flex flex-wrap gap-2">
                            {resultadoClasificacion.paresNegativos.map((num, idx) => (
                              <span key={idx} className="px-3 py-1 bg-rose-200 text-rose-800 rounded-full text-sm font-medium">
                                {num}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Impares Positivos */}
                      {resultadoClasificacion.imparesPositivos && resultadoClasificacion.imparesPositivos.length > 0 && (
                        <div className="bg-blue-50 rounded-xl p-4 border border-blue-200">
                          <div className="flex items-center justify-between mb-2">
                            <h4 className="font-medium text-blue-700 text-sm">Impares Positivos</h4>
                            <span className="text-xs bg-blue-200 text-blue-700 px-2 py-1 rounded-full">
                              {resultadoClasificacion.imparesPositivos.length} | Promedio: {resultadoClasificacion.promedioImparesPositivos?.toFixed(2)}
                            </span>
                          </div>
                          <div className="flex flex-wrap gap-2">
                            {resultadoClasificacion.imparesPositivos.map((num, idx) => (
                              <span key={idx} className="px-3 py-1 bg-blue-200 text-blue-800 rounded-full text-sm font-medium">
                                {num}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Impares Negativos */}
                      {resultadoClasificacion.imparesNegativos && resultadoClasificacion.imparesNegativos.length > 0 && (
                        <div className="bg-amber-50 rounded-xl p-4 border border-amber-200">
                          <div className="flex items-center justify-between mb-2">
                            <h4 className="font-medium text-amber-700 text-sm">Impares Negativos</h4>
                            <span className="text-xs bg-amber-200 text-amber-700 px-2 py-1 rounded-full">
                              {resultadoClasificacion.imparesNegativos.length} | Promedio: {resultadoClasificacion.promedioImparesNegativos?.toFixed(2)}
                            </span>
                          </div>
                          <div className="flex flex-wrap gap-2">
                            {resultadoClasificacion.imparesNegativos.map((num, idx) => (
                              <span key={idx} className="px-3 py-1 bg-amber-200 text-amber-800 rounded-full text-sm font-medium">
                                {num}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* Botones */}
                <div className="flex gap-3">
                  <button
                    type="submit"
                    disabled={processingClasificacion}
                    className="flex-1 bg-slate-800 hover:bg-slate-900 text-white font-medium py-3 rounded-xl transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                  >
                    {processingClasificacion ? 'Clasificando...' : 'Clasificar Números'}
                  </button>
                  <button
                    type="button"
                    onClick={limpiarClasificacion}
                    className="px-6 bg-slate-100 hover:bg-slate-200 text-slate-700 font-medium py-3 rounded-xl transition-all duration-200 cursor-pointer"
                  >
                    Limpiar
                  </button>
                </div>
              </form>
            </div>
          )}
          {/* TAB 1: Clasificación END */}

          {/* TAB 2: Tablas de Multiplicar START */}
          {activeTab === 'tablas' && (
            <div className="space-y-6">
              <div>
                <h2 className="text-xl font-semibold text-slate-800 mb-2">Tablas de Multiplicar</h2>
                <p className="text-sm text-slate-500">
                  Genera la tabla de multiplicar del 1 al 12
                </p>
              </div>

              <form onSubmit={handleGenerarTabla} className="space-y-6">
                {/* Selector de número */}
                <div className="space-y-2">
                  <label className="block text-sm font-medium text-slate-700">
                    Selecciona un número (1-12)
                  </label>
                  <div className="flex items-center gap-4">
                    <input
                      type="range"
                      min="1"
                      max="12"
                      value={tablaNumero}
                      onChange={(e) => setTablaNumero(parseInt(e.target.value))}
                      className="flex-1"
                    />
                    <div className="w-20 text-center bg-slate-800 text-white font-bold text-2xl py-3 rounded-xl">
                      {tablaNumero}
                    </div>
                  </div>
                </div>

                {/* Botón */}
                <button
                  type="submit"
                  disabled={processingTabla}
                  className="w-full bg-slate-800 hover:bg-slate-900 text-white font-medium py-3 rounded-xl transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                >
                  {processingTabla ? 'Generando...' : 'Generar Tabla'}
                </button>

                {/* Resultado de la tabla */}
                {resultadoTabla && (
                  <div className="bg-slate-50 rounded-xl p-6 border border-slate-200 animate-fade-in">
                    <h3 className="font-semibold text-slate-800 text-center mb-4">
                      Tabla del {resultadoTabla.numero}
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {resultadoTabla.tabla.map((item, idx) => (
                        <div
                          key={idx}
                          className="bg-white p-4 rounded-lg border border-slate-200 hover:border-slate-300 transition-all duration-200 animate-slide-up"
                          style={{ animationDelay: `${idx * 30}ms` }}
                        >
                          <p className="text-slate-700 font-mono text-center">
                            <span className="font-bold text-slate-800">{resultadoTabla.numero}</span>
                            {' × '}
                            <span className="font-bold text-slate-800">{idx + 1}</span>
                            {' = '}
                            <span className="font-bold text-slate-900 text-lg">{item}</span>
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </form>
            </div>
          )}
          {/* TAB 2: Tablas END */}

          {/* TAB 3: Conversiones START */}
          {activeTab === 'conversiones' && (
            <div className="space-y-6">
              <div>
                <h2 className="text-xl font-semibold text-slate-800 mb-2">Conversiones</h2>
                <p className="text-sm text-slate-500">
                  Convierte entre diferentes unidades de medida
                </p>
              </div>

              <form onSubmit={handleConvertir} className="space-y-6">
                {/* Tipo de conversión */}
                <div className="grid grid-cols-2 gap-3">
                  {Object.entries(conversionesConfig).map(([key, config]) => (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setTipoConversion(key)}
                      className={`p-4 rounded-xl border-2 transition-all duration-200 cursor-pointer ${
                        tipoConversion === key
                          ? 'border-slate-800 bg-slate-800 text-white'
                          : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                      }`}
                    >
                      <p className="font-medium text-sm">{config.nombre}</p>
                      <p className="text-xs mt-1 opacity-75">
                        {config.unidadA} ↔ {config.unidadB}
                      </p>
                    </button>
                  ))}
                </div>

                {/* Dirección de conversión */}
                <div className="bg-slate-50 rounded-xl p-4 border border-slate-200">
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex-1 text-center">
                      <p className="text-sm font-medium text-slate-700">
                        {direccionConversion === 'AaB'
                          ? conversionesConfig[tipoConversion].nombreA
                          : conversionesConfig[tipoConversion].nombreB}
                      </p>
                      <p className="text-xs text-slate-500 mt-1">
                        ({direccionConversion === 'AaB'
                          ? conversionesConfig[tipoConversion].unidadA
                          : conversionesConfig[tipoConversion].unidadB})
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={intercambiarDireccion}
                      className="p-3 bg-white hover:bg-slate-100 rounded-xl border border-slate-200 transition-all duration-200 cursor-pointer"
                      title="Intercambiar dirección"
                    >
                      <svg className="w-5 h-5 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
                      </svg>
                    </button>

                    <div className="flex-1 text-center">
                      <p className="text-sm font-medium text-slate-700">
                        {direccionConversion === 'AaB'
                          ? conversionesConfig[tipoConversion].nombreB
                          : conversionesConfig[tipoConversion].nombreA}
                      </p>
                      <p className="text-xs text-slate-500 mt-1">
                        ({direccionConversion === 'AaB'
                          ? conversionesConfig[tipoConversion].unidadB
                          : conversionesConfig[tipoConversion].unidadA})
                      </p>
                    </div>
                  </div>
                </div>

                {/* Input de valor */}
                <div className="space-y-2">
                  <label className="block text-sm font-medium text-slate-700">
                    Valor a convertir
                  </label>
                  <input
                    type="number"
                    step="any"
                    value={valorConversion}
                    onChange={(e) => setValorConversion(e.target.value)}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-slate-400 focus:border-transparent outline-none transition-all duration-200 text-slate-800"
                    placeholder="Ingresa el valor"
                    disabled={processingConversion}
                  />
                </div>

                {/* Botones */}
                <div className="flex gap-3">
                  <button
                    type="submit"
                    disabled={processingConversion}
                    className="flex-1 bg-slate-800 hover:bg-slate-900 text-white font-medium py-3 rounded-xl transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                  >
                    {processingConversion ? 'Convirtiendo...' : 'Convertir'}
                  </button>
                  {historialConversiones.length > 0 && (
                    <button
                      type="button"
                      onClick={limpiarHistorial}
                      className="px-6 bg-slate-100 hover:bg-slate-200 text-slate-700 font-medium py-3 rounded-xl transition-all duration-200 cursor-pointer"
                    >
                      Limpiar Historial
                    </button>
                  )}
                </div>
              </form>

              {/* Historial de conversiones */}
              {historialConversiones.length > 0 && (
                <div className="bg-slate-50 rounded-xl p-6 border border-slate-200 animate-fade-in">
                  <h3 className="font-semibold text-slate-800 mb-4">Historial de Conversiones</h3>
                  <div className="space-y-2">
                    {historialConversiones.map((conv) => (
                      <div
                        key={conv.id}
                        className="bg-white p-4 rounded-lg border border-slate-200 flex items-center justify-between animate-slide-up"
                      >
                        <div className="flex items-center gap-3">
                          <span className="text-xs bg-slate-100 text-slate-600 px-2 py-1 rounded">
                            {conv.timestamp}
                          </span>
                          <span className="text-sm text-slate-700">
                            {conversionesConfig[conv.tipo].nombre}
                          </span>
                        </div>
                        <div className="text-sm font-mono text-slate-800">
                          <span className="font-bold">{conv.valor}</span>
                          <span className="text-slate-500 mx-2">{conv.unidadOrigen}</span>
                          <span className="text-slate-500">→</span>
                          <span className="text-slate-500 mx-2">{conv.unidadDestino}</span>
                          <span className="font-bold text-slate-900">{conv.resultado.toFixed(2)}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
          {/* TAB 3: Conversiones END */}

        </div>
        {/* Tab Content END */}

        {/* Info Note START */}
        <div className="mt-6 bg-blue-50 rounded-xl p-4 border border-blue-100 animate-fade-in" style={{ animationDelay: '100ms' }}>
          <p className="text-blue-800 text-sm">
            <span className="font-medium">Funcionalidades implementadas:</span> Clasificación de números con promedios por categoría,
            tablas de multiplicar animadas del 1-12, y conversiones bidireccionales con historial.
          </p>
        </div>
        {/* Info Note END */}
      </div>
    </div>
  );
}

export default Numeros;

/* Números END */

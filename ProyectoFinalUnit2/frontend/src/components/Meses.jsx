import { useState } from 'react';
import bridge from '../services/bridge';

/**
 * SEGUNDA PARTE - OPCIÓN 1: Meses
 * Permite ingresar meses y años, calcula días, detecta años bisiestos
 * y muestra estadísticas
 */
function Meses({ onBack }) {
  const [month, setMonth] = useState('');
  const [year, setYear] = useState('');
  const [results, setResults] = useState([]);
  const [currentResult, setCurrentResult] = useState(null);
  const [error, setError] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setIsProcessing(true);

    const monthNum = parseInt(month);
    const yearNum = parseInt(year);

    if (isNaN(monthNum) || monthNum < 1 || monthNum > 12) {
      setError('El mes debe estar entre 1 y 12');
      setIsProcessing(false);
      return;
    }

    if (isNaN(yearNum) || yearNum < 1) {
      setError('El año debe ser mayor a 0');
      setIsProcessing(false);
      return;
    }

    try {
      const result = await bridge.processMonth(monthNum, yearNum);

      if (result.success) {
        setCurrentResult(result);
        setResults(prev => [...prev, result]);
        setMonth('');
        setYear('');
      } else {
        setError(result.message || 'Error procesando el mes');
      }
    } catch (err) {
      setError('Error en la comunicación con el servidor');
      console.error(err);
    } finally {
      setIsProcessing(false);
    }
  };

  const handleReset = async () => {
    if (window.confirm('¿Está seguro que desea reiniciar todas las estadísticas?')) {
      try {
        await bridge.resetMonthStats();
        setResults([]);
        setCurrentResult(null);
        setError('');
      } catch (err) {
        setError('Error reiniciando estadísticas');
        console.error(err);
      }
    }
  };

  const stats = {
    totalQueries: results.length,
    leapYears: results.filter(r => r.isLeapYear && r.month === 2).length,
    monthCounts: results.reduce((acc, r) => {
      acc[r.month] = (acc[r.month] || 0) + 1;
      return acc;
    }, {})
  };

  const monthNames = [
    '', 'Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
    'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-6 animate-fade-in">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-light text-slate-800 tracking-tight">Gestión de Meses</h1>
              <p className="text-sm text-slate-500 mt-1">Análisis de días y años bisiestos</p>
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

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Formulario */}
          <div className="lg:col-span-1 space-y-4 animate-slide-up">
            <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
              <h2 className="text-lg font-medium text-slate-800 mb-4">Ingresar Mes</h2>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <label className="block text-sm font-medium text-slate-700">
                    Mes (1-12)
                  </label>
                  <input
                    type="number"
                    min="1"
                    max="12"
                    value={month}
                    onChange={(e) => setMonth(e.target.value)}
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-slate-400 focus:border-transparent outline-none transition-all duration-200 text-slate-800"
                    placeholder="Ej: 2"
                    required
                    disabled={isProcessing}
                  />
                </div>

                <div className="space-y-2">
                  <label className="block text-sm font-medium text-slate-700">
                    Año
                  </label>
                  <input
                    type="number"
                    min="1"
                    value={year}
                    onChange={(e) => setYear(e.target.value)}
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-slate-400 focus:border-transparent outline-none transition-all duration-200 text-slate-800"
                    placeholder="Ej: 2024"
                    required
                    disabled={isProcessing}
                  />
                </div>

                {error && (
                  <div className="bg-rose-50 border border-rose-200 text-rose-700 px-4 py-3 rounded-xl text-sm animate-fade-in">
                    {error}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isProcessing}
                  className="w-full bg-slate-800 hover:bg-slate-900 text-white font-medium py-2.5 rounded-xl transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                >
                  {isProcessing ? 'Procesando...' : 'Procesar'}
                </button>
              </form>

              {results.length > 0 && (
                <button
                  onClick={handleReset}
                  className="w-full mt-3 bg-rose-50 hover:bg-rose-100 text-rose-700 font-medium py-2.5 rounded-xl transition-all duration-200 text-sm border border-rose-200 cursor-pointer"
                >
                  Reiniciar Estadísticas
                </button>
              )}
            </div>

            {/* Estadísticas */}
            <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm animate-slide-up" style={{ animationDelay: '100ms' }}>
              <h2 className="text-lg font-medium text-slate-800 mb-4">Estadísticas</h2>

              <div className="space-y-3">
                <div className="flex justify-between items-center p-3 bg-slate-50 rounded-xl">
                  <span className="text-sm text-slate-600">Total consultas</span>
                  <span className="text-2xl font-medium text-slate-800">{stats.totalQueries}</span>
                </div>

                <div className="flex justify-between items-center p-3 bg-emerald-50 rounded-xl">
                  <span className="text-sm text-emerald-700">Años bisiestos</span>
                  <span className="text-2xl font-medium text-emerald-700">{stats.leapYears}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Resultados */}
          <div className="lg:col-span-2 space-y-4 animate-slide-up" style={{ animationDelay: '200ms' }}>
            {/* Resultado actual */}
            {currentResult && (
              <div className="bg-gradient-to-br from-slate-800 to-slate-700 rounded-2xl p-6 text-white shadow-lg">
                <h2 className="text-lg font-medium mb-4 opacity-90">Último Resultado</h2>

                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                    <p className="text-xs text-white/60 mb-1">Mes</p>
                    <p className="text-2xl font-medium">{currentResult.monthName}</p>
                  </div>

                  <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                    <p className="text-xs text-white/60 mb-1">Año</p>
                    <p className="text-2xl font-medium">{currentResult.year}</p>
                  </div>

                  <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                    <p className="text-xs text-white/60 mb-1">Días</p>
                    <p className="text-2xl font-medium">{currentResult.days}</p>
                  </div>

                  <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                    <p className="text-xs text-white/60 mb-1">Bisiesto</p>
                    <p className="text-2xl font-medium">{currentResult.isLeapYear ? 'Sí' : 'No'}</p>
                  </div>
                </div>
              </div>
            )}

            {/* Historial */}
            <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
              <h2 className="text-lg font-medium text-slate-800 mb-4">Historial</h2>

              {results.length === 0 ? (
                <div className="text-center py-12 text-slate-400">
                  <div className="w-16 h-16 bg-slate-100 rounded-2xl mx-auto mb-4 flex items-center justify-center">
                    <svg className="w-8 h-8 text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <p className="text-sm">No hay consultas aún</p>
                </div>
              ) : (
                <div className="space-y-2 max-h-96 overflow-y-auto">
                  {[...results].reverse().map((result, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between p-4 bg-slate-50 hover:bg-slate-100 rounded-xl transition-colors duration-200 border border-slate-100"
                    >
                      <div>
                        <p className="font-medium text-slate-800">
                          {result.monthName} {result.year}
                        </p>
                        <p className="text-sm text-slate-500">
                          {result.days} días
                          {result.isLeapYear && result.month === 2 && (
                            <span className="ml-2 text-emerald-600">· Bisiesto</span>
                          )}
                        </p>
                      </div>

                      <div className="bg-slate-200 text-slate-700 px-3 py-1 rounded-lg text-sm font-medium">
                        {result.days}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Contadores por mes */}
            {Object.keys(stats.monthCounts).length > 0 && (
              <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
                <h2 className="text-lg font-medium text-slate-800 mb-4">Consultas por Mes</h2>

                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {Object.entries(stats.monthCounts).map(([monthNum, count]) => (
                    <div
                      key={monthNum}
                      className="flex items-center justify-between p-3 bg-slate-50 rounded-xl border border-slate-100"
                    >
                      <span className="text-sm text-slate-700 font-medium">{monthNames[monthNum]}</span>
                      <span className="bg-slate-700 text-white px-2.5 py-1 rounded-lg text-xs font-medium">
                        {count}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Meses;

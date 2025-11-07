/* Alumnos START */

import { useState } from 'react';
import bridge from '../services/bridge';

/**
 * SEGUNDA PARTE - OPCIÓN 2: Alumnos
 * Gestión y administración de alumnos con 3 secciones:
 * 1. Materias - Calcular aprobadas/reprobadas y promedio
 * 2. Estaturas - Clasificar alumnos por rango de estatura
 * 3. Carreras - Contar alumnos por carrera
 */
function Alumnos({ onBack }) {
  const [activeTab, setActiveTab] = useState('materias');

  // Estado para Materias
  const [numMaterias, setNumMaterias] = useState('');
  const [calificaciones, setCalificaciones] = useState([]);
  const [resultadoMaterias, setResultadoMaterias] = useState(null);

  // Estado para Estaturas
  const [estaturas, setEstaturas] = useState([]);
  const [nuevaEstatura, setNuevaEstatura] = useState('');
  const [resultadoEstaturas, setResultadoEstaturas] = useState(null);

  // Estado para Carreras
  const [carreras, setCarreras] = useState([]);
  const [nuevaCarrera, setNuevaCarrera] = useState('');
  const [resultadoCarreras, setResultadoCarreras] = useState(null);

  const tabs = [
    { id: 'materias', nombre: 'Materias', icono: '📚' },
    { id: 'estaturas', nombre: 'Estaturas', icono: '📏' },
    { id: 'carreras', nombre: 'Carreras', icono: '🎓' }
  ];

  const opcionesCarreras = [
    { id: 1, nombre: 'ISC', desc: 'Ing. Sistemas Computacionales' },
    { id: 2, nombre: 'IINF', desc: 'Ing. Informática' },
    { id: 3, nombre: 'IGE', desc: 'Ing. Gestión Empresarial' },
    { id: 4, nombre: 'II', desc: 'Ing. Industrial' },
    { id: 5, nombre: 'LA', desc: 'Lic. Administración' },
    { id: 6, nombre: 'ARQ', desc: 'Arquitectura' },
    { id: 7, nombre: 'IDI', desc: 'Ing. Diseño Industrial' },
    { id: 8, nombre: 'CSEG', desc: 'Ciberseguridad' }
  ];

  // ========== FUNCIONES PARA MATERIAS ==========

  const handleIniciarMaterias = () => {
    const num = parseInt(numMaterias);
    if (num > 0 && num <= 15) {
      setCalificaciones(Array(num).fill(''));
      setResultadoMaterias(null);
    }
  };

  const handleCalificacionChange = (index, value) => {
    const newCalif = [...calificaciones];
    newCalif[index] = value;
    setCalificaciones(newCalif);
  };

  const handleCalcularMaterias = async () => {
    const califs = calificaciones.map(c => parseFloat(c)).filter(c => !isNaN(c));

    if (califs.length !== calificaciones.length) {
      alert('Por favor completa todas las calificaciones');
      return;
    }

    const resultado = await bridge.procesarMaterias(califs);
    setResultadoMaterias(resultado);
  };

  // ========== FUNCIONES PARA ESTATURAS ==========

  const handleAgregarEstatura = () => {
    const estatura = parseFloat(nuevaEstatura);
    if (estatura > 0 && estatura < 3) {
      setEstaturas([...estaturas, estatura]);
      setNuevaEstatura('');
      setResultadoEstaturas(null);
    } else {
      alert('Ingresa una estatura válida (0.5 - 2.5m)');
    }
  };

  const handleCalcularEstaturas = async () => {
    if (estaturas.length === 0) {
      alert('Agrega al menos una estatura');
      return;
    }

    const resultado = await bridge.procesarEstaturas(estaturas);
    setResultadoEstaturas(resultado);
  };

  const handleEliminarEstatura = (index) => {
    setEstaturas(estaturas.filter((_, i) => i !== index));
    setResultadoEstaturas(null);
  };

  // ========== FUNCIONES PARA CARRERAS ==========

  const handleAgregarCarrera = () => {
    const carreraId = parseInt(nuevaCarrera);
    if (carreraId >= 1 && carreraId <= 8) {
      setCarreras([...carreras, carreraId]);
      setNuevaCarrera('');
      setResultadoCarreras(null);
    } else {
      alert('Selecciona una carrera válida');
    }
  };

  const handleCalcularCarreras = async () => {
    if (carreras.length === 0) {
      alert('Agrega al menos una carrera');
      return;
    }

    const resultado = await bridge.procesarCarreras(carreras);
    setResultadoCarreras(resultado);
  };

  const handleEliminarCarrera = (index) => {
    setCarreras(carreras.filter((_, i) => i !== index));
    setResultadoCarreras(null);
  };

  // ========== COMPONENTE MATERIAS ==========

  const renderMaterias = () => (
    <div className="space-y-6">
      {/* Configuración inicial */}
      {calificaciones.length === 0 && (
        <div className="bg-white rounded-xl p-6 border border-slate-200">
          <h3 className="font-medium text-slate-800 mb-4">Configurar Alumno</h3>
          <div className="flex gap-3">
            <input
              type="number"
              min="1"
              max="15"
              value={numMaterias}
              onChange={(e) => setNumMaterias(e.target.value)}
              placeholder="Número de materias (1-15)"
              className="flex-1 px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-400 outline-none"
            />
            <button
              onClick={handleIniciarMaterias}
              className="px-6 bg-blue-600 hover:bg-blue-700 text-white font-medium py-2.5 rounded-xl transition-all cursor-pointer"
            >
              Iniciar
            </button>
          </div>
        </div>
      )}

      {/* Grid de calificaciones */}
      {calificaciones.length > 0 && !resultadoMaterias && (
        <div className="bg-white rounded-xl p-6 border border-slate-200">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-medium text-slate-800">
              Calificaciones ({calificaciones.length} materias)
            </h3>
            <button
              onClick={() => { setCalificaciones([]); setNumMaterias(''); }}
              className="text-sm text-slate-500 hover:text-slate-700 cursor-pointer"
            >
              Reiniciar
            </button>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 mb-4">
            {calificaciones.map((calif, index) => (
              <div key={index} className="space-y-1">
                <label className="text-xs text-slate-600">Materia {index + 1}</label>
                <input
                  type="number"
                  min="0"
                  max="100"
                  value={calif}
                  onChange={(e) => handleCalificacionChange(index, e.target.value)}
                  placeholder="0-100"
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-400 outline-none text-center"
                />
              </div>
            ))}
          </div>

          <button
            onClick={handleCalcularMaterias}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 rounded-xl transition-all cursor-pointer"
          >
            Calcular Resultados
          </button>
        </div>
      )}

      {/* Resultados */}
      {resultadoMaterias && (
        <div className="space-y-4 animate-fade-in">
          {/* Progress bar */}
          <div className="bg-white rounded-xl p-6 border border-slate-200">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm font-medium text-slate-700">Progreso de Aprobación</span>
              <span className="text-2xl font-bold text-slate-800">
                {resultadoMaterias.porcentajeAprobado}%
              </span>
            </div>
            <div className="w-full bg-slate-200 rounded-full h-4">
              <div
                className={`h-4 rounded-full transition-all duration-500 ${
                  resultadoMaterias.porcentajeAprobado === 100 ? 'bg-green-500' :
                  resultadoMaterias.porcentajeAprobado >= 70 ? 'bg-yellow-500' : 'bg-red-500'
                }`}
                style={{ width: `${resultadoMaterias.porcentajeAprobado}%` }}
              ></div>
            </div>
          </div>

          {/* Tarjetas de resultados */}
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-green-50 rounded-xl p-4 border border-green-200">
              <div className="text-3xl font-bold text-green-700">{resultadoMaterias.aprobadas}</div>
              <div className="text-sm text-green-600">Materias Aprobadas</div>
            </div>
            <div className="bg-red-50 rounded-xl p-4 border border-red-200">
              <div className="text-3xl font-bold text-red-700">{resultadoMaterias.reprobadas}</div>
              <div className="text-sm text-red-600">Materias Reprobadas</div>
            </div>
          </div>

          {/* Promedio y mensaje */}
          <div className={`rounded-xl p-6 border ${
            resultadoMaterias.porcentajeAprobado === 100
              ? 'bg-green-50 border-green-200'
              : 'bg-yellow-50 border-yellow-200'
          }`}>
            <div className="text-center mb-3">
              <div className="text-4xl font-bold text-slate-800">{resultadoMaterias.promedio}</div>
              <div className="text-sm text-slate-600">Promedio Final</div>
            </div>
            <div className={`text-center font-medium ${
              resultadoMaterias.porcentajeAprobado === 100 ? 'text-green-700' : 'text-yellow-700'
            }`}>
              {resultadoMaterias.mensaje}
            </div>
          </div>

          <button
            onClick={() => { setResultadoMaterias(null); setCalificaciones([]); setNumMaterias(''); }}
            className="w-full bg-slate-100 hover:bg-slate-200 text-slate-700 font-medium py-3 rounded-xl transition-all cursor-pointer"
          >
            Evaluar Otro Alumno
          </button>
        </div>
      )}
    </div>
  );

  // ========== COMPONENTE ESTATURAS ==========

  const renderEstaturas = () => (
    <div className="space-y-6">
      {/* Input de estatura */}
      <div className="bg-white rounded-xl p-6 border border-slate-200">
        <h3 className="font-medium text-slate-800 mb-4">Agregar Alumnos</h3>
        <div className="flex gap-3">
          <input
            type="number"
            step="0.01"
            value={nuevaEstatura}
            onChange={(e) => setNuevaEstatura(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleAgregarEstatura()}
            placeholder="Estatura en metros (ej: 1.75)"
            className="flex-1 px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-400 outline-none"
          />
          <button
            onClick={handleAgregarEstatura}
            className="px-6 bg-blue-600 hover:bg-blue-700 text-white font-medium py-2.5 rounded-xl transition-all cursor-pointer"
          >
            Agregar
          </button>
        </div>
      </div>

      {/* Lista de estaturas */}
      {estaturas.length > 0 && (
        <div className="bg-white rounded-xl p-6 border border-slate-200">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-medium text-slate-800">Estaturas Registradas ({estaturas.length})</h3>
            <button
              onClick={handleCalcularEstaturas}
              className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg transition-all cursor-pointer"
            >
              Calcular
            </button>
          </div>

          <div className="flex flex-wrap gap-2">
            {estaturas.map((est, index) => (
              <div key={index} className="flex items-center gap-2 bg-slate-100 px-3 py-2 rounded-lg">
                <span className="text-sm font-medium">{est.toFixed(2)}m</span>
                <button
                  onClick={() => handleEliminarEstatura(index)}
                  className="text-red-500 hover:text-red-700 cursor-pointer"
                >
                  ×
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Resultados */}
      {resultadoEstaturas && (
        <div className="space-y-4 animate-fade-in">
          {/* Gráfico visual */}
          <div className="bg-white rounded-xl p-6 border border-slate-200">
            <h3 className="font-medium text-slate-800 mb-4">Distribución por Estatura</h3>

            <div className="space-y-4">
              {/* Baja */}
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-red-600 font-medium">Baja (&lt; 1.59m)</span>
                  <span className="text-slate-600">{resultadoEstaturas.baja} alumnos</span>
                </div>
                <div className="w-full bg-slate-200 rounded-full h-8">
                  <div
                    className="bg-red-500 h-8 rounded-full flex items-center justify-center text-white text-xs font-medium"
                    style={{ width: `${(resultadoEstaturas.baja / estaturas.length) * 100}%` }}
                  >
                    {resultadoEstaturas.baja > 0 && `${((resultadoEstaturas.baja / estaturas.length) * 100).toFixed(0)}%`}
                  </div>
                </div>
              </div>

              {/* Media */}
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-yellow-600 font-medium">Media (1.59m - 1.69m)</span>
                  <span className="text-slate-600">{resultadoEstaturas.media} alumnos</span>
                </div>
                <div className="w-full bg-slate-200 rounded-full h-8">
                  <div
                    className="bg-yellow-500 h-8 rounded-full flex items-center justify-center text-white text-xs font-medium"
                    style={{ width: `${(resultadoEstaturas.media / estaturas.length) * 100}%` }}
                  >
                    {resultadoEstaturas.media > 0 && `${((resultadoEstaturas.media / estaturas.length) * 100).toFixed(0)}%`}
                  </div>
                </div>
              </div>

              {/* Alta */}
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-green-600 font-medium">Alta (≥ 1.70m)</span>
                  <span className="text-slate-600">{resultadoEstaturas.alta} alumnos</span>
                </div>
                <div className="w-full bg-slate-200 rounded-full h-8">
                  <div
                    className="bg-green-500 h-8 rounded-full flex items-center justify-center text-white text-xs font-medium"
                    style={{ width: `${(resultadoEstaturas.alta / estaturas.length) * 100}%` }}
                  >
                    {resultadoEstaturas.alta > 0 && `${((resultadoEstaturas.alta / estaturas.length) * 100).toFixed(0)}%`}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <button
            onClick={() => { setResultadoEstaturas(null); setEstaturas([]); }}
            className="w-full bg-slate-100 hover:bg-slate-200 text-slate-700 font-medium py-3 rounded-xl transition-all cursor-pointer"
          >
            Reiniciar
          </button>
        </div>
      )}
    </div>
  );

  // ========== COMPONENTE CARRERAS ==========

  const renderCarreras = () => (
    <div className="space-y-6">
      {/* Selector de carrera */}
      <div className="bg-white rounded-xl p-6 border border-slate-200">
        <h3 className="font-medium text-slate-800 mb-4">Agregar Alumnos</h3>
        <div className="flex gap-3">
          <select
            value={nuevaCarrera}
            onChange={(e) => setNuevaCarrera(e.target.value)}
            className="flex-1 px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-400 outline-none cursor-pointer"
          >
            <option value="">Selecciona una carrera...</option>
            {opcionesCarreras.map(c => (
              <option key={c.id} value={c.id}>
                {c.id} - {c.nombre} ({c.desc})
              </option>
            ))}
          </select>
          <button
            onClick={handleAgregarCarrera}
            className="px-6 bg-blue-600 hover:bg-blue-700 text-white font-medium py-2.5 rounded-xl transition-all cursor-pointer"
          >
            Agregar
          </button>
        </div>
      </div>

      {/* Lista de carreras */}
      {carreras.length > 0 && (
        <div className="bg-white rounded-xl p-6 border border-slate-200">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-medium text-slate-800">Alumnos Registrados ({carreras.length})</h3>
            <button
              onClick={handleCalcularCarreras}
              className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg transition-all cursor-pointer"
            >
              Calcular
            </button>
          </div>

          <div className="flex flex-wrap gap-2">
            {carreras.map((carrera, index) => {
              const info = opcionesCarreras.find(c => c.id === carrera);
              return (
                <div key={index} className="flex items-center gap-2 bg-blue-100 px-3 py-2 rounded-lg">
                  <span className="text-sm font-medium text-blue-800">{info?.nombre}</span>
                  <button
                    onClick={() => handleEliminarCarrera(index)}
                    className="text-red-500 hover:text-red-700 cursor-pointer"
                  >
                    ×
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Resultados */}
      {resultadoCarreras && (
        <div className="space-y-4 animate-fade-in">
          <div className="bg-white rounded-xl p-6 border border-slate-200">
            <h3 className="font-medium text-slate-800 mb-4">Distribución por Carrera</h3>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
              {opcionesCarreras.map(carrera => {
                const count = resultadoCarreras.conteo[carrera.id] || 0;
                return count > 0 ? (
                  <div key={carrera.id} className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-4 border border-blue-200">
                    <div className="text-2xl font-bold text-blue-700">{count}</div>
                    <div className="text-xs font-medium text-blue-600">{carrera.nombre}</div>
                    <div className="text-xs text-blue-500">{carrera.desc}</div>
                  </div>
                ) : null;
              })}
            </div>
          </div>

          <button
            onClick={() => { setResultadoCarreras(null); setCarreras([]); }}
            className="w-full bg-slate-100 hover:bg-slate-200 text-slate-700 font-medium py-3 rounded-xl transition-all cursor-pointer"
          >
            Reiniciar
          </button>
        </div>
      )}
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-6">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="mb-6 animate-fade-in">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-light text-slate-800 tracking-tight">Gestión de Alumnos</h1>
              <p className="text-sm text-slate-500 mt-1">Administración y estadísticas</p>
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

        {/* Tabs */}
        <div className="bg-white rounded-xl p-2 border border-slate-200 mb-6 animate-slide-up">
          <div className="flex gap-2">
            {tabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex-1 px-4 py-3 rounded-lg font-medium transition-all cursor-pointer ${
                  activeTab === tab.id
                    ? 'bg-blue-600 text-white shadow-lg'
                    : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                <span className="mr-2">{tab.icono}</span>
                {tab.nombre}
              </button>
            ))}
          </div>
        </div>

        {/* Contenido del tab activo */}
        <div className="animate-fade-in">
          {activeTab === 'materias' && renderMaterias()}
          {activeTab === 'estaturas' && renderEstaturas()}
          {activeTab === 'carreras' && renderCarreras()}
        </div>
      </div>
    </div>
  );
}

export default Alumnos;

/* Alumnos END */

import { useState } from 'react';
import Meses from './Meses';
import Alumnos from './Alumnos';
import Numeros from './Numeros';
import bridge from '../services/bridge';

/**
 * SEGUNDA PARTE: Menú Principal
 * Muestra 4 opciones: Meses, Alumnos, Números, Salir
 */
function MainMenu({ username, onLogout }) {
  const [selectedOption, setSelectedOption] = useState(null);
  const [showInvalidMessage, setShowInvalidMessage] = useState(false);
  const [inputValue, setInputValue] = useState('');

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
    {
      id: 4,
      title: 'Salir',
      description: 'Para salir revisa el CLI en la terminal',
      gradient: 'from-rose-500 to-rose-700'
    },
  ];

  const handleOptionClick = (optionId) => {
    // ALERT FORZADO PARA DEBUG
    alert('CLIC DETECTADO EN OPCIÓN: ' + optionId);
    console.log('🎯 handleOptionClick llamado con optionId:', optionId);

    if (optionId === 4) {
      console.log('✅ Opción 4 detectada - Preparando para salir');
      alert('OPCIÓN 4 - SALIR DETECTADA');

      if (window.confirm('¿Está seguro que desea salir de la aplicación?')) {
        console.log('✅ Usuario confirmó salir - Llamando a bridge.exitApp()');
        alert('CONFIRMADO - LLAMANDO A BRIDGE.EXITAPP()');
        try {
          bridge.exitApp();
          console.log('✅ bridge.exitApp() ejecutado sin errores');
          alert('BRIDGE.EXITAPP() EJECUTADO');
        } catch (error) {
          console.error('❌ Error al llamar bridge.exitApp():', error);
          alert('ERROR: ' + error.message);
        }
      } else {
        console.log('❌ Usuario canceló la salida');
        alert('SALIDA CANCELADA');
      }
    } else if (optionId >= 1 && optionId <= 3) {
      console.log('📂 Navegando a opción:', optionId);
      setSelectedOption(optionId);
      setShowInvalidMessage(false);
    } else {
      console.log('⚠️ Opción inválida:', optionId);
      setShowInvalidMessage(true);
      setTimeout(() => setShowInvalidMessage(false), 3000);
    }
  };

  const handleBack = () => {
    setSelectedOption(null);
  };

  const handleInputSubmit = (e) => {
    e.preventDefault();
    const option = parseInt(inputValue);
    setInputValue('');

    // Si escribe 0, salir directamente
    if (option === 0) {
      if (window.confirm('¿Salir de la aplicación?')) {
        if (window.javaApp && window.javaApp.exitApp) {
          window.javaApp.exitApp();
        } else {
          alert('No se pudo cerrar');
        }
      }
    } else {
      handleOptionClick(option);
    }
  };

  if (selectedOption === 1) {
    return <Meses onBack={handleBack} />;
  } else if (selectedOption === 2) {
    return <Alumnos onBack={handleBack} />;
  } else if (selectedOption === 3) {
    return <Numeros onBack={handleBack} />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-6">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="mb-8 animate-fade-in">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-3xl font-light text-slate-800 tracking-tight">
                Menú Principal
              </h1>
              <p className="text-sm text-slate-500 mt-1">
                Bienvenido, <span className="font-medium text-slate-700">{username}</span>
              </p>
            </div>
            <div className="text-right">
              <p className="text-xs text-slate-400">Proyecto Final</p>
              <p className="text-xs text-slate-500">Fundamentos de Programación</p>
            </div>
          </div>

          {showInvalidMessage && (
            <div className="bg-rose-50 border border-rose-200 text-rose-700 px-4 py-3 rounded-xl text-sm font-medium animate-fade-in">
              Opción incorrecta. Seleccione una opción válida (1-4)
            </div>
          )}
        </div>

        {/* Grid de opciones */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 animate-slide-up">
          {menuOptions.map((option, index) => (
            <button
              key={option.id}
              onClick={() => handleOptionClick(option.id)}
              onMouseDown={(e) => {
                // FALLBACK DIRECTO - Si onClick no funciona por caché
                if (option.id === 4) {
                  console.log('🔴 MOUSEDOWN DETECTADO EN SALIR');
                  if (window.javaApp && window.javaApp.exitApp) {
                    if (confirm('¿Salir de la aplicación?')) {
                      console.log('🔴 LLAMANDO DIRECTAMENTE A window.javaApp.exitApp()');
                      window.javaApp.exitApp();
                    }
                  } else {
                    alert('window.javaApp no está disponible');
                  }
                }
              }}
              style={{ animationDelay: `${index * 100}ms` }}
              className="group relative bg-white hover:bg-slate-50 rounded-2xl p-6 shadow-sm hover:shadow-md border border-slate-200 transition-all duration-300 text-left animate-fade-in cursor-pointer"
            >
              {/* Number badge */}
              <div className={`absolute top-4 right-4 w-8 h-8 bg-gradient-to-br ${option.gradient} rounded-lg flex items-center justify-center text-white text-sm font-medium`}>
                {option.id}
              </div>

              {/* Content */}
              <div className="pr-12">
                <h2 className="text-xl font-medium text-slate-800 mb-2 group-hover:text-slate-900 transition-colors">
                  {option.title}
                </h2>
                <p className="text-sm text-slate-500 leading-relaxed">
                  {option.description}
                </p>
              </div>

              {/* Hover indicator */}
              <div className="mt-4 flex items-center text-slate-400 group-hover:text-slate-600 transition-colors">
                <span className="text-xs font-medium">Seleccionar</span>
                <svg
                  className="w-4 h-4 ml-2 transform group-hover:translate-x-1 transition-transform"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export default MainMenu;

import { useState } from 'react';
import bridge from '../services/bridge';

/**
 * PRIMERA PARTE: Componente de Login
 * Solicita usuario y contraseña para acceder al sistema
 */
function Login({ onLoginSuccess }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setMessage('');

    try {
      const result = await bridge.login(username, password);

      if (result.success) {
        setMessage(result.message);
        setTimeout(() => {
          onLoginSuccess(username);
        }, 800);
      } else {
        setMessage(result.message);
        setPassword('');
      }
    } catch (error) {
      setMessage('Error en la comunicación con el servidor');
      console.error('Error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 to-slate-100 p-4">
      <div className="w-full max-w-md">
        {/* Logo/Brand */}
        <div className="text-center mb-8 animate-fade-in">
          <div className="inline-block">
            <div className="w-16 h-16 bg-gradient-to-br from-slate-800 to-slate-600 rounded-2xl mb-4 flex items-center justify-center transform hover:rotate-6 transition-transform duration-300">
              <div className="w-8 h-8 border-2 border-white rounded-lg"></div>
            </div>
          </div>
          <h1 className="text-2xl font-light text-slate-800 tracking-wide">
            Proyecto Final
          </h1>
          <p className="text-sm text-slate-500 mt-1">Fundamentos de Programación</p>
        </div>

        {/* Card */}
        <div className="bg-white rounded-3xl shadow-xl shadow-slate-200/50 p-8 backdrop-blur-sm border border-slate-200 animate-slide-up">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Usuario */}
            <div className="space-y-2">
              <label htmlFor="username" className="block text-sm font-medium text-slate-700">
                Usuario
              </label>
              <input
                id="username"
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-slate-400 focus:border-transparent outline-none transition-all duration-200 text-slate-800 placeholder:text-slate-400"
                placeholder="Tu usuario"
                required
                disabled={isLoading}
              />
            </div>

            {/* Contraseña */}
            <div className="space-y-2">
              <label htmlFor="password" className="block text-sm font-medium text-slate-700">
                Contraseña
              </label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-slate-400 focus:border-transparent outline-none transition-all duration-200 text-slate-800"
                placeholder="••••••••"
                required
                disabled={isLoading}
              />
            </div>

            {/* Mensaje de estado */}
            {message && (
              <div
                className={`p-4 rounded-xl text-sm font-medium animate-fade-in ${
                  message.includes('permitido')
                    ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                    : 'bg-rose-50 text-rose-700 border border-rose-200'
                }`}
              >
                {message}
              </div>
            )}

            {/* Botón de submit */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-slate-800 hover:bg-slate-900 text-white font-medium py-3 px-6 rounded-xl focus:outline-none focus:ring-2 focus:ring-slate-400 focus:ring-offset-2 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed group relative overflow-hidden cursor-pointer"
            >
              <span className="relative z-10 flex items-center justify-center">
                {isLoading ? (
                  <>
                    <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Verificando
                  </>
                ) : (
                  'Iniciar Sesión'
                )}
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-slate-700 to-slate-900 transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-200"></div>
            </button>
          </form>

          {/* Footer */}
          <div className="mt-6 pt-6 border-t border-slate-100">
            <p className="text-xs text-slate-500 text-center mb-2">Credenciales de prueba</p>
            <div className="flex items-center justify-center gap-4 text-xs">
              <code className="px-3 py-1 bg-slate-100 text-slate-700 rounded-lg font-mono">usuario</code>
              <code className="px-3 py-1 bg-slate-100 text-slate-700 rounded-lg font-mono">123</code>
            </div>
          </div>
        </div>

        {/* Bottom text */}
        <p className="text-center text-xs text-slate-400 mt-6">
          Hecho por · Andre Aguirre
        </p>
      </div>
    </div>
  );
}

export default Login;

import { useState, useEffect } from 'react';
import Login from './components/Login';
import MainMenu from './components/MainMenu';
import bridge from './services/bridge';

/**
 * Componente Principal de la Aplicación
 * Gestiona el estado de autenticación y navegación
 */
function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [username, setUsername] = useState('');

  useEffect(() => {
    // Inicializar el bridge Java↔React al cargar la aplicación
    // Reintentar hasta que window.javaApp esté disponible
    let attempts = 0;
    const maxAttempts = 50;

    const tryInitialize = () => {
      attempts++;
      console.log(`🔄 Intento ${attempts} de inicializar bridge...`);

      const success = bridge.initialize();

      if (success) {
        console.log('✅ Bridge inicializado correctamente');
        console.log('🚀 Aplicación React iniciada');
      } else if (attempts < maxAttempts) {
        console.log('⏳ window.javaApp no disponible, reintentando en 100ms...');
        setTimeout(tryInitialize, 100);
      } else {
        console.warn('⚠️ No se pudo conectar con Java después de', maxAttempts, 'intentos');
        console.log('🚀 Aplicación React iniciada en modo desarrollo');
      }
    };

    tryInitialize();
  }, []);

  const handleLoginSuccess = (user) => {
    setUsername(user);
    setIsAuthenticated(true);
    console.log('✅ Usuario autenticado:', user);
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setUsername('');
    console.log('👋 Sesión cerrada');
  };

  return (
    <div className="App">
      {!isAuthenticated ? (
        <Login onLoginSuccess={handleLoginSuccess} />
      ) : (
        <MainMenu username={username} onLogout={handleLogout} />
      )}
    </div>
  );
}

export default App;

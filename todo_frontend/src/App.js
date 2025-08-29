import React, { useState, useEffect } from 'react';
import logo from './logo.svg';
import './App.css';
import { supabase } from './utils/supabase';

// PUBLIC_INTERFACE
function App() {
  const [theme, setTheme] = useState('light');

  // Effect to apply theme to document element
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  // Connectivity check (non-blocking)
  useEffect(() => {
    const check = async () => {
      try {
        const { error } = await supabase.from('todos').select('*').limit(1);
        if (error) {
          // eslint-disable-next-line no-console
          console.warn('Supabase connectivity check warning:', error.message);
        } else {
          // eslint-disable-next-line no-console
          console.log('Supabase connectivity check passed');
        }
      } catch (e) {
        // eslint-disable-next-line no-console
        console.warn('Supabase connectivity check failed:', e?.message || e);
      }
    };
    check();
  }, []);

  // PUBLIC_INTERFACE
  const toggleTheme = () => {
    setTheme(prevTheme => prevTheme === 'light' ? 'dark' : 'light');
  };

  return (
    <div className="App">
      <header className="App-header">
        <button 
          className="theme-toggle" 
          onClick={toggleTheme}
          aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
        >
          {theme === 'light' ? '🌙 Dark' : '☀️ Light'}
        </button>
        <img src={logo} className="App-logo" alt="logo" />
        <p>
          Edit <code>src/App.js</code> and save to reload.
        </p>
        <p>
          Current theme: <strong>{theme}</strong>
        </p>
        <a
          className="App-link"
          href="https://reactjs.org"
          target="_blank"
          rel="noopener noreferrer"
        >
          Learn React
        </a>
      </header>
    </div>
  );
}

export default App;

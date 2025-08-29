import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';

// Optional: If you add a router later, mount AuthCallback at /auth/callback and /auth/reset-password
// import { BrowserRouter, Routes, Route } from 'react-router-dom';
// import AuthCallback from './components/AuthCallback';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    {/* 
      Example for future routing:
      <BrowserRouter>
        <Routes>
          <Route path="/auth/callback" element={<AuthCallback />} />
          <Route path="/auth/reset-password" element={<AuthCallback />} />
          <Route path="/*" element={<App />} />
        </Routes>
      </BrowserRouter>
    */}
    <App />
  </React.StrictMode>
);

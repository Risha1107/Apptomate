import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource-variable/geist/wght.css';
import '@fontsource/bebas-neue/400.css';
import './styles/app.css';
import './styles/v2.css';
import './styles/v3.css';
import './styles/v4.css';
import App from './App.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>
);

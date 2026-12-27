import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import 'geist/css/sans.css';
import 'geist/css/serif.css';
import './index.css';
import App from './App.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>
);
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { HashRouter } from 'react-router-dom';
import App from './App.jsx';
import { GoalsProvider } from './context/GoalsContext.jsx';
import './index.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <HashRouter>
      <GoalsProvider>
        <App />
      </GoalsProvider>
    </HashRouter>
  </StrictMode>
);

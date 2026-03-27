import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import IOSCursor from './components/IOSCursor.tsx';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <IOSCursor />
    <App />
  </StrictMode>
);

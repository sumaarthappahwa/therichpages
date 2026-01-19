
import React, { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';

/**
 * The Rich Pages - React Entry Point
 */

const container = document.getElementById('root');
if (container) {
  const root = createRoot(container);
  root.render(
    <StrictMode>
      <App />
    </StrictMode>
  );
}

console.log('The Rich Pages Loaded - Luxury Photography Experience');

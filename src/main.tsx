import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router';
import { PinnedProvider } from './context/PinnedProvider';
import './index.css';
import App from './App.tsx';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <PinnedProvider>
        <App />
      </PinnedProvider>
    </BrowserRouter>
  </StrictMode>
);

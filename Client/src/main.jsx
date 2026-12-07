import React from 'react';
import { createRoot } from 'react-dom/client';
import { CssBaseline } from '@mui/material';
import './index.css';
import App from './App';
import ContextProvider from './Context/ContextProvider';
createRoot(document.getElementById('root')).render(
  <>
  <CssBaseline />
  <ContextProvider>
    <App />
  </ContextProvider>
  </>
);


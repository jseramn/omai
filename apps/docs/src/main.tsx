import { StrictMode } from 'react';
import { hydrateRoot } from 'react-dom/client';
import '@fontsource-variable/geist';
import '@fontsource-variable/jetbrains-mono';
import '@jseramn/omai-tokens/tokens.css';
import '@jseramn/omai-tokens/themes.css';
import '@jseramn/omai-tokens/base.css';
import '@jseramn/omai/styles.css';
import './index.css';
import { App } from './App';

hydrateRoot(document.getElementById('root')!,
  <StrictMode>
    <App />
  </StrictMode>,
);

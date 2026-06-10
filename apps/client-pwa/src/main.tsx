import React from 'react';
import { createRoot } from 'react-dom/client';
import Framework7 from 'framework7/lite-bundle';
import Framework7React from 'framework7-react';
import 'framework7/css/bundle';
import './styles/tokens.css';
import './styles/app.css';
import { App } from './app/App';

Framework7.use(Framework7React);

const root = document.getElementById('root');
if (!root) throw new Error('Sportsky root element was not found.');

createRoot(root).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);

import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';

import './fonts.css';
import './bootstrap-mini.css'; // samo korišteni dio Bootstrapa – vidi scripts/bootstrap-mini.js
import 'bootstrap/js/dist/collapse'; // da radi gumb za izbornik na mobitelu
import './index.css';
import './App.css';

import App from './App';
import { BAZA } from './adresa';
import reportWebVitals from './reportWebVitals';

const root = document.getElementById('root');
const app = (
  <React.StrictMode>
    <BrowserRouter basename={BAZA || undefined}>
      <App />
    </BrowserRouter>
  </React.StrictMode>
);

// Gotov HTML iz scripts/prerender.js React samo preuzme; inače crta stranicu od nule
const adresa = window.location.pathname.slice(BAZA.length).replace(/(.)\/$/, '$1') || '/';
const prenesenaPoruka = window.history.state?.usr; // izračun s Cjenika – nema ga u gotovom HTML-u
if (root.dataset.adresa === adresa && !prenesenaPoruka) {
  ReactDOM.hydrateRoot(root, app);
} else {
  root.textContent = '';
  ReactDOM.createRoot(root).render(app);
}

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();

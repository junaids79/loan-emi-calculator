import React from 'react';
import { createRoot } from 'react-dom/client';
import { LoanEmiCalculator } from './LoanEmiCalculator.jsx';
import './main.css';

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <main className="page">
      <LoanEmiCalculator />
    </main>
  </React.StrictMode>,
);

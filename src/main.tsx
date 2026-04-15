import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App' // Vérifie bien que l'import pointe vers ton fichier App.tsx
import './index.css'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
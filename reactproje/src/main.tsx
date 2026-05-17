import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.tsx'

// Eğer Vite'ın varsayılan index.css'i varsa kalabilir, yoksa silebilirsin.
// import './index.css' 

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
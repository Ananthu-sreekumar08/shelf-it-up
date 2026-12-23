import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter, HashRouter } from 'react-router-dom'
import {FavProvider } from './context/favcontext.jsx'
createRoot(document.getElementById('root')).render(
  <FavProvider>
  <HashRouter>
  <StrictMode>
    <App />
  </StrictMode>
  </HashRouter>
  </FavProvider>
  )

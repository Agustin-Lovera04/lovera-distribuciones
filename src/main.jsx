import React from 'react'
import ReactDOM from 'react-dom/client'
import { HashRouter } from 'react-router-dom'
// Tipografías incluidas en el sitio (no se piden a Google)
import '@fontsource/league-gothic'
import '@fontsource-variable/hanken-grotesk'
// Animaciones de entrada
import 'aos/dist/aos.css'
import { loadPrices } from './data/livePrices.js'
import { startAnalytics } from './utils/track.js'
import './index.css'

// Primero se leen los precios de la planilla y después se dibuja la web.
async function start() {
  startAnalytics()
  await loadPrices()
  const { default: App } = await import('./App.jsx')
  const { CartProvider } = await import('./context/CartContext.jsx')

  // HashRouter: evita 404 al refrescar o compartir links en GitHub Pages.
  ReactDOM.createRoot(document.getElementById('root')).render(
    <React.StrictMode>
      <HashRouter>
        <CartProvider>
          <App />
        </CartProvider>
      </HashRouter>
    </React.StrictMode>
  )
}

start()

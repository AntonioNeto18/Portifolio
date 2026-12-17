import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { AppProvider } from './context/AppContext'
import App from './App'
import './index.css'

const app = (
  <StrictMode>
    <AppProvider>
      <App />
    </AppProvider>
  </StrictMode>
)

const container = document.getElementById('root')

// O build já entrega o HTML em português e tema escuro (scripts/prerender.mjs).
// Se o visitante escolheu outro idioma ou tema, o React monta do zero em vez de reaproveitar esse HTML.
function usesDefaults() {
  try {
    return (localStorage.getItem('lang') ?? 'pt') === 'pt' && (localStorage.getItem('theme') ?? 'dark') === 'dark'
  } catch {
    return true
  }
}

if (container.firstElementChild && usesDefaults()) {
  hydrateRoot(container, app)
} else {
  container.textContent = ''
  createRoot(container).render(app)
}

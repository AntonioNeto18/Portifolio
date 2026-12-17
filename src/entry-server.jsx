import { renderToString } from 'react-dom/server'
import { AppProvider } from './context/AppContext'
import App from './App'

// Usado só no build (scripts/prerender.mjs): gera o HTML da página em português e tema escuro,
// para que o Google e as prévias de link vejam o conteúdo sem precisar rodar JavaScript.
export function render() {
  return renderToString(
    <AppProvider>
      <App />
    </AppProvider>,
  )
}

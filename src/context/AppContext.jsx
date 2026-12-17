import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'

const AppContext = createContext(null)

function readStored(key, fallback, allowed) {
  try {
    const value = localStorage.getItem(key)
    return allowed.includes(value) ? value : fallback
  } catch {
    return fallback
  }
}

export function AppProvider({ children }) {
  const [lang, setLang] = useState(() => readStored('lang', 'pt', ['pt', 'en']))
  const [theme, setTheme] = useState(() => readStored('theme', 'dark', ['dark', 'light']))

  useEffect(() => {
    const root = document.documentElement
    root.classList.remove('dark', 'light')
    root.classList.add(theme)
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#0f1115' : '#f8fafc')
    try {
      localStorage.setItem('theme', theme)
    } catch {}
  }, [theme])

  useEffect(() => {
    document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en'
    document.title = lang === 'pt' ? 'Antonio Neto | Engenheiro de Software · Backend Java' : 'Antonio Neto | Software Engineer · Java Backend'
    try {
      localStorage.setItem('lang', lang)
    } catch {}
  }, [lang])

  // Traduz um campo { pt, en }. Valores simples são devolvidos como estão.
  const t = useCallback(
    (value) => (value && typeof value === 'object' && 'pt' in value ? value[lang] : value),
    [lang],
  )

  const value = useMemo(
    () => ({
      lang,
      theme,
      t,
      toggleLang: () => setLang((l) => (l === 'pt' ? 'en' : 'pt')),
      toggleTheme: () => setTheme((th) => (th === 'dark' ? 'light' : 'dark')),
    }),
    [lang, theme, t],
  )

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export function useApp() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp precisa estar dentro de <AppProvider>')
  return ctx
}

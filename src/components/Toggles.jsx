import { LuMoon, LuSun } from 'react-icons/lu'
import { useApp } from '../context/AppContext'
import { ui } from '../data/content'

const btn =
  'grid size-10 place-items-center rounded-full border border-line bg-surface/80 text-muted backdrop-blur transition hover:border-accent hover:text-accent'

// Botões de idioma (PT/EN) e tema (escuro/claro).
export default function Toggles({ className = '' }) {
  const { lang, theme, t, toggleLang, toggleTheme } = useApp()

  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <button type="button" onClick={toggleLang} className={`${btn} font-mono text-xs font-semibold`} aria-label={t(ui.toggleLang)} title={t(ui.toggleLang)}>
        {lang === 'pt' ? 'EN' : 'PT'}
      </button>
      <button type="button" onClick={toggleTheme} className={btn} aria-label={t(ui.toggleTheme)} title={t(ui.toggleTheme)}>
        {theme === 'dark' ? <LuSun className="size-4" /> : <LuMoon className="size-4" />}
      </button>
    </div>
  )
}

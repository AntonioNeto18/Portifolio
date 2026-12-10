import { useApp } from '../context/AppContext'
import { ui } from '../data/content'
import { sections } from '../data/sections'

// Barra de navegação fixa embaixo (celular e tablet).
export default function MobileNav({ active }) {
  const { t } = useApp()

  return (
    <nav
      aria-label="Seções"
      className="fixed inset-x-3 bottom-3 z-30 flex justify-between rounded-2xl border border-line bg-surface/90 p-1.5 shadow-2xl backdrop-blur lg:hidden"
    >
      {sections.map(({ id, key, icon: Icon }) => {
        const isActive = active === id
        return (
          <a
            key={id}
            href={`#${id}`}
            aria-label={t(ui.nav[key])}
            aria-current={isActive ? 'true' : undefined}
            className={`grid h-11 flex-1 place-items-center rounded-xl transition ${
              isActive ? 'bg-accent-soft text-accent' : 'text-subtle'
            }`}
          >
            <Icon className="size-5" aria-hidden />
          </a>
        )
      })}
    </nav>
  )
}

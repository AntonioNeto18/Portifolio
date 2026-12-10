import { useApp } from '../context/AppContext'
import { ui } from '../data/content'
import { sections } from '../data/sections'

// Menu vertical em pílula, fixo à direita (desktop). Mostra o nome da seção no hover.
export default function SideNav({ active }) {
  const { t } = useApp()

  return (
    <nav
      aria-label="Seções"
      className="fixed top-1/2 right-6 z-30 hidden -translate-y-1/2 flex-col gap-1 rounded-full border border-line bg-surface/80 p-2 backdrop-blur lg:flex"
    >
      {sections.map(({ id, key, icon: Icon }) => {
        const isActive = active === id
        const label = t(ui.nav[key])
        return (
          <a
            key={id}
            href={`#${id}`}
            aria-label={label}
            aria-current={isActive ? 'true' : undefined}
            className={`group relative grid size-10 place-items-center rounded-full transition ${
              isActive ? 'bg-accent-soft text-accent' : 'text-subtle hover:text-fg'
            }`}
          >
            <Icon className="size-[18px]" aria-hidden />
            <span className="pointer-events-none absolute right-full mr-3 rounded-md border border-line bg-surface px-2.5 py-1 font-mono text-xs whitespace-nowrap text-fg opacity-0 shadow-lg transition group-hover:opacity-100 group-focus-visible:opacity-100">
              {label}
            </span>
          </a>
        )
      })}
    </nav>
  )
}

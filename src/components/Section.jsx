import { useApp } from '../context/AppContext'
import { ui } from '../data/content'
import { sections } from '../data/sections'
import Reveal from './Reveal'

// Estrutura padrão de cada seção: rótulo em pílula + título com a segunda parte em destaque.
export default function Section({ id, title, intro, children, className = '' }) {
  const { t } = useApp()
  const meta = sections.find((s) => s.id === id)
  const Icon = meta?.icon
  const [plain, highlight] = title ? t(title) : []

  return (
    <section id={id} className={`py-16 sm:py-20 ${className}`}>
      <Reveal>
        <span className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-1.5 font-mono text-[11px] font-medium tracking-[0.18em] text-muted uppercase">
          {Icon && <Icon className="size-3.5 text-accent" aria-hidden />}
          {t(ui.nav[meta.key])}
        </span>
        {title && (
          <h2 className="mt-6 text-3xl font-light tracking-tight text-balance sm:text-4xl">
            {plain} <span className="font-normal text-accent">{highlight}</span>
          </h2>
        )}
        {intro && <p className="mt-4 max-w-2xl text-muted">{t(intro)}</p>}
      </Reveal>
      <div className="mt-10">{children}</div>
    </section>
  )
}

import { useId, useMemo, useState } from 'react'
import { LuChevronDown } from 'react-icons/lu'
import { useApp } from '../context/AppContext'
import { skills, ui } from '../data/content'
import Section from '../components/Section'
import Reveal from '../components/Reveal'
import IconCloud from '../components/IconCloud'

// Caixa expansível de uma categoria de habilidades.
function SkillGroup({ name, icon: Icon, count, open, onToggle, children }) {
  const panelId = useId()

  return (
    <div
      className={`overflow-hidden rounded-xl border bg-surface transition-colors ${
        open ? 'border-accent/50' : 'border-line hover:border-accent/30'
      }`}
    >
      <h3>
        <button
          type="button"
          onClick={onToggle}
          aria-expanded={open}
          aria-controls={panelId}
          className="flex w-full items-center gap-4 px-5 py-4 text-left"
        >
          <span
            className={`grid size-10 shrink-0 place-items-center rounded-lg transition-colors ${
              open ? 'bg-accent text-on-accent' : 'bg-accent-soft text-accent'
            }`}
          >
            <Icon className="size-5" aria-hidden />
          </span>
          <span className="flex-1 font-medium">{name}</span>
          <span className="rounded-full border border-line px-2.5 py-0.5 font-mono text-[11px] text-subtle">{count}</span>
          <LuChevronDown
            className={`size-5 shrink-0 text-subtle transition-transform duration-300 ${open ? 'rotate-180 text-accent' : ''}`}
            aria-hidden
          />
        </button>
      </h3>

      {/* grid-rows 0fr → 1fr anima a altura sem precisar medir o conteúdo */}
      <div
        id={panelId}
        role="region"
        inert={!open}
        className={`grid transition-[grid-template-rows] duration-300 ease-out motion-reduce:transition-none ${
          open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
        }`}
      >
        <div className="overflow-hidden">
          <div className={`px-5 pb-5 transition-opacity duration-300 ${open ? 'opacity-100' : 'opacity-0'}`}>{children}</div>
        </div>
      </div>
    </div>
  )
}

export default function Skills() {
  const { t } = useApp()
  const allTech = useMemo(() => skills.categories.flatMap((c) => c.items), [])

  // Backend começa aberto, já que é o foco principal.
  const [openGroups, setOpenGroups] = useState(() => new Set([0]))
  const toggle = (i) =>
    setOpenGroups((prev) => {
      const next = new Set(prev)
      next.has(i) ? next.delete(i) : next.add(i)
      return next
    })

  const softIndex = skills.categories.length
  const softItems = t(skills.soft.items)

  return (
    <Section id="habilidades" title={skills.title} intro={skills.intro}>
      <div className="grid items-center gap-12 xl:grid-cols-[1fr_minmax(280px,360px)]">
        <Reveal className="space-y-3">
          {skills.categories.map((category, i) => (
            <SkillGroup
              key={i}
              name={t(category.name)}
              icon={category.icon}
              count={category.items.length}
              open={openGroups.has(i)}
              onToggle={() => toggle(i)}
            >
              <ul className="flex flex-wrap gap-2">
                {category.items.map(({ name, icon: Icon, color }) => (
                  <li
                    key={name}
                    className="inline-flex items-center gap-2 rounded-lg border border-line bg-surface-2 px-3.5 py-2 text-sm transition hover:-translate-y-0.5 hover:border-accent"
                  >
                    <Icon className="size-[18px]" style={{ color: color ?? 'var(--fg)' }} aria-hidden />
                    {name}
                  </li>
                ))}
              </ul>
            </SkillGroup>
          ))}

          <SkillGroup
            name={t(skills.soft.name)}
            icon={skills.soft.icon}
            count={softItems.length}
            open={openGroups.has(softIndex)}
            onToggle={() => toggle(softIndex)}
          >
            <ul className="flex flex-wrap gap-2">
              {softItems.map((item) => (
                <li key={item} className="rounded-full bg-accent-soft px-3.5 py-1.5 text-sm text-accent">
                  {item}
                </li>
              ))}
            </ul>
          </SkillGroup>
        </Reveal>

        <Reveal delay={150} className="flex flex-col items-center">
          <IconCloud items={allTech} />
          <p className="mt-2 font-mono text-xs text-subtle">{t(ui.dragGlobe)}</p>
        </Reveal>
      </div>
    </Section>
  )
}

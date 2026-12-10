import { useApp } from '../context/AppContext'
import { about } from '../data/content'
import Section from '../components/Section'
import Reveal from '../components/Reveal'

export default function About() {
  const { t } = useApp()

  return (
    <Section id="sobre" title={about.title}>
      <div className="grid gap-10 xl:grid-cols-[1fr_260px]">
        <Reveal className="space-y-5 leading-relaxed text-muted">
          {t(about.paragraphs).map((p) => (
            <p key={p.slice(0, 24)}>{p}</p>
          ))}
        </Reveal>

        <Reveal delay={150}>
          <dl className="grid gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-2 xl:grid-cols-1">
            {about.facts.map((fact) => (
              <div key={t(fact.label)} className="bg-surface px-5 py-4">
                <dt className="font-mono text-[11px] tracking-[0.15em] text-subtle uppercase">{t(fact.label)}</dt>
                <dd className="mt-1 text-sm text-fg">{t(fact.value)}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </Section>
  )
}

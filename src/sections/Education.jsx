import { LuCalendar, LuGraduationCap } from 'react-icons/lu'
import { useApp } from '../context/AppContext'
import { education, ui } from '../data/content'
import Section from '../components/Section'
import Reveal from '../components/Reveal'

export default function Education() {
  const { t } = useApp()

  return (
    <Section id="formacao" title={education.title}>
      <ol className="relative ml-4 border-l border-line">
        {education.items.map((item) => (
          <Reveal as="li" key={item.school} className="relative pb-2 pl-8">
            <span className="absolute top-6 -left-[9px] grid size-[18px] place-items-center rounded-full border-2 border-accent bg-bg">
              {item.current && <span className="size-1.5 rounded-full bg-accent" />}
            </span>

            <div className="rounded-xl border border-line bg-surface p-6 transition-colors hover:border-accent/50">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="flex gap-4">
                  <span className="grid size-11 shrink-0 place-items-center rounded-lg bg-accent-soft text-accent">
                    <LuGraduationCap className="size-5" aria-hidden />
                  </span>
                  <div>
                    <h3 className="text-lg font-medium">{t(item.course)}</h3>
                    <p className="mt-0.5 text-sm text-muted">{item.school}</p>
                  </div>
                </div>
                {item.current && (
                  <span className="rounded-full bg-accent-soft px-3 py-1 font-mono text-[11px] text-accent uppercase">
                    {t(ui.current)}
                  </span>
                )}
              </div>
              <div className="mt-4 flex flex-wrap gap-x-6 gap-y-1 font-mono text-xs text-subtle">
                <span className="inline-flex items-center gap-1.5">
                  <LuCalendar className="size-3.5" aria-hidden />
                  {t(item.period)}
                </span>
                {item.note && <span>{t(item.note)}</span>}
              </div>
            </div>
          </Reveal>
        ))}
      </ol>
    </Section>
  )
}

import { FaGithub } from 'react-icons/fa6'
import { LuArrowUpRight } from 'react-icons/lu'
import { useApp } from '../context/AppContext'
import { profile, projects, ui } from '../data/content'
import Section from '../components/Section'
import Reveal from '../components/Reveal'

export default function Projects() {
  const { t } = useApp()

  return (
    <Section id="projetos" title={projects.title} intro={projects.intro}>
      <div className="space-y-6">
        {projects.items.map((project, i) => (
          <Reveal
            as="article"
            key={project.repo}
            className="group grid overflow-hidden rounded-2xl border border-line bg-surface transition-colors hover:border-accent/50 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] md:grid-rows-[auto_1fr]"
          >
            {/* Coluna esquerda (desktop): imagem 16:9 + tecnologias e link. No celular: imagem no topo. */}
            <a
              href={project.repo}
              target="_blank"
              rel="noreferrer"
              tabIndex={-1}
              className="block overflow-hidden bg-surface-2 md:col-start-1 md:row-start-1 md:border-r md:border-line"
            >
              <img
                src={project.image}
                alt={t(project.title)}
                loading="lazy"
                className="aspect-video w-full object-cover transition duration-500 group-hover:scale-105"
              />
            </a>

            <div className="flex flex-col px-6 pb-6 sm:px-8 sm:pb-8 md:col-start-1 md:row-start-2 md:border-r md:border-line md:bg-surface-2 md:p-6">
              <ul className="flex flex-wrap gap-1.5">
                {project.tags.map((tag) => (
                  <li key={tag} className="rounded-md bg-accent-soft px-2 py-1 font-mono text-[11px] text-accent">
                    {tag}
                  </li>
                ))}
              </ul>

              <a
                href={project.repo}
                target="_blank"
                rel="noreferrer"
                className="mt-5 inline-flex items-center gap-2 self-start text-sm font-medium transition hover:text-accent"
              >
                <FaGithub className="size-4" aria-hidden />
                {t(ui.sourceCode)}
                <LuArrowUpRight className="size-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
              </a>
            </div>

            <div className="row-start-2 flex flex-col p-6 sm:p-8 md:col-start-2 md:row-span-2 md:row-start-1">
              <span className="font-mono text-xs text-subtle">{String(i + 1).padStart(2, '0')}</span>
              <h3 className="mt-1 text-xl font-medium">{t(project.title)}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">{t(project.description)}</p>

              <h4 className="mt-6 font-mono text-[11px] tracking-[0.18em] text-subtle uppercase">// {t(ui.challenges)}</h4>
              <ol className="mt-3 space-y-2.5">
                {t(project.challenges).map((challenge, ci) => (
                  <li key={ci} className="flex items-center gap-3">
                    <span className="grid size-6 shrink-0 place-items-center rounded-md bg-accent-soft font-mono text-[11px] text-accent">
                      {ci + 1}
                    </span>
                    <span className="text-sm text-fg">{challenge}</span>
                  </li>
                ))}
              </ol>
            </div>
          </Reveal>
        ))}
      </div>

      <Reveal className="mt-10 flex justify-center">
        <a
          href={profile.github}
          target="_blank"
          rel="noreferrer"
          className="group inline-flex items-center gap-3 rounded-full border border-line bg-surface px-6 py-3 text-sm font-semibold transition hover:-translate-y-0.5 hover:border-accent hover:text-accent"
        >
          <FaGithub className="size-5" aria-hidden />
          {t(ui.moreProjects)}
          <LuArrowUpRight className="size-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
        </a>
      </Reveal>
    </Section>
  )
}

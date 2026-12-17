import { LuArrowDown, LuDownload } from 'react-icons/lu'
import { useApp } from '../context/AppContext'
import { hero, profile, ui } from '../data/content'

export default function Hero() {
  const { t } = useApp()

  return (
    <section id="inicio" className="flex flex-col justify-center pt-14 pb-10 lg:min-h-screen lg:py-16">
      <div className="hero-in">
        <span className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-1.5 font-mono text-[11px] tracking-[0.18em] text-muted uppercase">
          <span className="relative flex size-2">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-60 motion-reduce:animate-none" />
            <span className="relative inline-flex size-2 rounded-full bg-emerald-400" />
          </span>
          {t(ui.available)}
        </span>
      </div>

      <div className="hero-in" style={{ animationDelay: '100ms' }}>
        <h1 className="mt-8 font-light tracking-tight">
          <span className="block text-3xl sm:text-5xl">{t(hero.greeting)}</span>
          <span className="mt-2 block text-5xl font-normal text-accent sm:text-7xl xl:text-8xl">{profile.name}</span>
          <span className="mt-3 block text-3xl sm:text-5xl">{t(profile.role)}</span>
        </h1>
      </div>

      <div className="hero-in" style={{ animationDelay: '200ms' }}>
        <p className="mt-8 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">{t(hero.summary)}</p>
      </div>

      <div className="hero-in mt-10 flex flex-wrap gap-3" style={{ animationDelay: '300ms' }}>
        <a
          href="#projetos"
          className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-on-accent transition hover:bg-accent-strong"
        >
          {t(ui.seeProjects)}
          <LuArrowDown className="size-4" aria-hidden />
        </a>
        <a
          href={t(profile.resume)}
          download
          className="inline-flex items-center gap-2 rounded-full border border-line px-6 py-3 text-sm font-semibold transition hover:border-accent hover:text-accent"
        >
          <LuDownload className="size-4" aria-hidden />
          {t(ui.downloadResume)}
        </a>
      </div>
    </section>
  )
}

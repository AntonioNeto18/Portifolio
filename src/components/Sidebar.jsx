import { LuDownload, LuMapPin } from 'react-icons/lu'
import { useApp } from '../context/AppContext'
import { profile, socials, ui } from '../data/content'
import Toggles from './Toggles'

// Perfil: coluna fixa à esquerda no desktop; vira o topo da página no celular.
export default function Sidebar() {
  const { t } = useApp()

  return (
    <aside className="relative border-b border-line bg-surface px-6 pt-8 pb-10 lg:fixed lg:inset-y-0 lg:left-0 lg:z-20 lg:flex lg:w-80 lg:flex-col lg:border-r lg:border-b-0 lg:px-8 lg:py-8">
      <Toggles className="absolute top-4 right-4 lg:hidden" />

      {/* Marca */}
      <a href="#inicio" className="block pr-24 lg:pr-0">
        <span className="block text-xl font-semibold tracking-tight">
          ANTONIO<span className="text-accent">.</span>NETO
        </span>
        <span className="mt-1 block font-mono text-[10px] tracking-[0.3em] text-accent uppercase">{t(profile.role)}</span>
      </a>

      {/* Foto e dados */}
      <div className="mt-6 flex flex-col items-center text-center lg:mt-8">
        <div className="rounded-full bg-gradient-to-br from-accent via-accent/40 to-transparent p-[3px]">
          <img
            src={profile.photo}
            alt={profile.fullName}
            width="176"
            height="176"
            className="size-28 rounded-full border-4 border-surface object-cover lg:size-44"
          />
        </div>
        <p className="mt-5 text-lg font-medium">{profile.fullName}</p>
        <a href={`mailto:${profile.email}`} className="mt-1 font-mono text-[13px] text-accent hover:underline">
          {profile.email}
        </a>
        <p className="mt-2 inline-flex items-center gap-1.5 text-sm text-muted">
          <LuMapPin className="size-4 text-accent" aria-hidden />
          {profile.location}
        </p>
      </div>

      <div className="mt-6 flex flex-col gap-5 lg:mt-auto lg:gap-6">
        <a
          href={t(profile.resume)}
          download
          className="group flex items-center overflow-hidden rounded-lg border border-line text-sm font-medium tracking-wide uppercase transition hover:border-accent"
        >
          <span className="grid size-11 place-items-center border-r border-line bg-surface-2 text-accent transition group-hover:bg-accent group-hover:text-on-accent">
            <LuDownload className="size-4" aria-hidden />
          </span>
          <span className="flex-1 text-center text-xs tracking-[0.12em]">{t(ui.downloadResume)}</span>
        </a>

        <ul className="flex justify-center gap-3">
          {socials.map(({ label, href, icon: Icon }) => (
            <li key={label}>
              <a
                href={href}
                target={href.startsWith('http') ? '_blank' : undefined}
                rel="noreferrer"
                aria-label={label}
                title={label}
                className="grid size-11 place-items-center rounded-full border border-line text-muted transition hover:-translate-y-0.5 hover:border-accent hover:text-accent"
              >
                <Icon className="size-[18px]" />
              </a>
            </li>
          ))}
        </ul>

        <a
          href="#contato"
          className="hidden rounded-full bg-accent py-3 text-center lg:block text-sm font-semibold tracking-[0.12em] text-on-accent uppercase transition hover:bg-accent-strong"
        >
          {t(ui.contactMe)}
        </a>

        <p className="hidden text-center text-xs text-subtle lg:block">
          © {new Date().getFullYear()} {profile.name}
        </p>
      </div>
    </aside>
  )
}

import { useState } from 'react'
import { FaGithub, FaLinkedinIn, FaWhatsapp } from 'react-icons/fa6'
import { LuArrowUpRight, LuCheck, LuCopy, LuMail } from 'react-icons/lu'
import { useApp } from '../context/AppContext'
import { contact, profile, ui } from '../data/content'
import Section from '../components/Section'
import Reveal from '../components/Reveal'

export default function Contact() {
  const { t } = useApp()
  const [copied, setCopied] = useState(false)

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {}
  }

  const channels = [
    { label: 'WhatsApp', value: profile.phone, href: `https://wa.me/${profile.whatsapp}`, icon: FaWhatsapp },
    { label: 'LinkedIn', value: 'antonio-neto-2231b7357', href: profile.linkedin, icon: FaLinkedinIn },
    { label: 'GitHub', value: 'AntonioNeto18', href: profile.github, icon: FaGithub },
  ]

  return (
    <Section id="contato" title={contact.title}>
      <Reveal>
        <p className="max-w-2xl leading-relaxed text-muted">{t(contact.text)}</p>
      </Reveal>

      {/* E-mail em destaque */}
      <Reveal delay={100} className="mt-8 flex flex-col gap-4 rounded-2xl border border-line bg-surface p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
        <div className="flex items-center gap-4">
          <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-accent-soft text-accent">
            <LuMail className="size-5" aria-hidden />
          </span>
          <div className="min-w-0">
            <p className="font-mono text-[11px] tracking-[0.15em] text-subtle uppercase">E-mail</p>
            <a href={`mailto:${profile.email}`} className="block truncate text-lg font-medium hover:text-accent sm:text-xl">
              {profile.email}
            </a>
          </div>
        </div>
        <button
          type="button"
          onClick={copyEmail}
          className="inline-flex items-center justify-center gap-2 rounded-full border border-line px-5 py-2.5 text-sm font-medium transition hover:border-accent hover:text-accent"
        >
          {copied ? <LuCheck className="size-4 text-accent" /> : <LuCopy className="size-4" />}
          <span aria-live="polite">{copied ? t(ui.copied) : t(ui.copy)}</span>
        </button>
      </Reveal>

      <ul className="mt-4 grid gap-4 sm:grid-cols-3">
        {channels.map(({ label, value, href, icon: Icon }, i) => (
          <Reveal as="li" key={label} delay={150 + i * 75}>
            <a
              href={href}
              target="_blank"
              rel="noreferrer"
              className="group flex h-full items-center gap-4 rounded-xl border border-line bg-surface p-5 transition hover:-translate-y-0.5 hover:border-accent/50"
            >
              <Icon className="size-5 shrink-0 text-muted transition group-hover:text-accent" aria-hidden />
              <div className="min-w-0 flex-1">
                <p className="text-sm font-medium">{label}</p>
                <p className="truncate font-mono text-xs text-subtle">{value}</p>
              </div>
              <LuArrowUpRight className="size-4 shrink-0 text-subtle transition group-hover:text-accent" aria-hidden />
            </a>
          </Reveal>
        ))}
      </ul>
    </Section>
  )
}

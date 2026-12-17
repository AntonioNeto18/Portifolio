import { useEffect, useRef, useState } from 'react'
import { LuArrowUpRight, LuAward, LuChevronLeft, LuChevronRight, LuExternalLink } from 'react-icons/lu'
import { useApp } from '../context/AppContext'
import { certifications, ui } from '../data/content'
import Section from '../components/Section'
import Reveal from '../components/Reveal'

// Imagem da 1ª página do PDF, gerada pelo próprio Google Drive (arquivo precisa ser público).
// Endereço direto da miniatura do Drive (evita o redirecionamento e o cookie de terceiros)
const thumbUrl = (id) => `https://lh3.googleusercontent.com/d/${id}=w640`
const viewUrl = (id) => `https://drive.google.com/file/d/${id}/view`

const SPEED = 40 // velocidade da esteira, em pixels por segundo
const PAUSE_MS = 5000 // pausa depois que alguém clica numa seta ou arrasta
const ARROW_MS = 600 // duração da animação das setas

const easeOutCubic = (x) => 1 - Math.pow(1 - x, 3)

function CertificateSlide({ cert, t, clone }) {
  const [status, setStatus] = useState('loading') // loading | loaded | error

  return (
    <li className="w-[80%] shrink-0 sm:w-[340px] lg:w-[380px]" aria-hidden={clone || undefined}>
      <a
        href={viewUrl(cert.driveId)}
        target="_blank"
        rel="noreferrer"
        tabIndex={clone ? -1 : undefined}
        draggable={false}
        className="group flex h-full flex-col overflow-hidden rounded-xl border border-line bg-surface transition-colors hover:border-accent/50"
      >
        <h3 className="flex min-h-[4.5rem] items-start gap-2 px-5 py-4 text-sm leading-snug font-medium">
          <span className="min-w-0 flex-1">
            <span className="font-mono text-xs tracking-[0.12em] text-accent uppercase">{cert.issuer}</span>
            <span className="text-subtle"> - </span>
            {cert.title}
          </span>
          <LuArrowUpRight
            className="mt-0.5 size-4 shrink-0 text-subtle transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
            aria-hidden
          />
        </h3>

        <div className="relative aspect-[1024/724] overflow-hidden border-t border-line bg-surface-2">
          {status === 'loading' && <div className="absolute inset-0 animate-pulse bg-surface-2" aria-hidden />}

          {status === 'error' ? (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-6 text-center">
              <LuAward className="size-10 text-accent" aria-hidden />
              <span className="inline-flex items-center gap-1.5 text-sm font-medium text-muted group-hover:text-accent">
                {t(ui.viewCertificate)}
                <LuExternalLink className="size-3.5" aria-hidden />
              </span>
            </div>
          ) : (
            <img
              src={thumbUrl(cert.driveId)}
              alt={clone ? '' : `${t(ui.viewCertificate)}: ${cert.issuer} - ${cert.title}`}
              draggable={false}
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer"
              onLoad={() => setStatus('loaded')}
              onError={() => setStatus('error')}
              className={`size-full object-cover transition duration-500 group-hover:scale-[1.03] ${
                status === 'loaded' ? 'opacity-100' : 'opacity-0'
              }`}
            />
          )}
        </div>
      </a>
    </li>
  )
}

export default function Certifications() {
  const { t } = useApp()
  const viewportRef = useRef(null)
  const trackRef = useRef(null)
  const controlsRef = useRef({ next: () => {}, prev: () => {} })
  const [index, setIndex] = useState(0)

  const items = certifications.items
  const total = items.length
  // A lista é desenhada 2x, lado a lado. Quando a primeira cópia sai inteira da tela,
  // a posição volta ao início sem que dê para perceber: a esteira nunca acaba.
  const slides = [...items, ...items]

  useEffect(() => {
    const viewport = viewportRef.current
    const track = trackRef.current
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    let offset = 0 // quanto a esteira já andou (px)
    let speed = 0 // velocidade atual; acelera e freia suavemente
    let loopWidth = 1 // largura de uma cópia da lista (inclui o espaço entre os cards)
    let step = 1 // distância de um card para o próximo
    let pausedUntil = 0
    let hovering = false
    let visible = false
    let dragging = null // { startX, startOffset, moved }
    let tween = null // animação das setas
    let lastIndex = -1
    let raf = 0
    let last = performance.now()

    const measure = () => {
      const first = track.children[0]
      const copy = track.children[total]
      if (!first || !copy) return
      loopWidth = copy.offsetLeft - first.offsetLeft
      step = track.children[1].offsetLeft - first.offsetLeft
    }
    const wrap = (x) => ((x % loopWidth) + loopWidth) % loopWidth

    const render = () => {
      offset = wrap(offset)
      track.style.transform = `translate3d(${-offset}px, 0, 0)`
      const i = Math.round(offset / step) % total
      if (i !== lastIndex) {
        lastIndex = i
        setIndex(i)
      }
    }

    const frame = (now) => {
      const dt = Math.min((now - last) / 1000, 0.05)
      last = now

      if (tween) {
        const p = Math.min((now - tween.start) / tween.duration, 1)
        offset = tween.from + (tween.to - tween.from) * easeOutCubic(p)
        if (p === 1) tween = null
      } else if (!dragging) {
        const shouldMove = !reduceMotion && visible && !hovering && now >= pausedUntil && !document.hidden
        speed += ((shouldMove ? SPEED : 0) - speed) * Math.min(dt * 3, 1) // acelera/freia suave
        offset += speed * dt
      }

      render()
      raf = requestAnimationFrame(frame)
    }

    const pause = () => {
      pausedUntil = performance.now() + PAUSE_MS
      speed = 0
    }

    // Setas: desliza até o próximo card inteiro.
    const go = (dir) => {
      const base = tween ? tween.to : offset
      const target = (Math.round(base / step) + dir) * step
      if (reduceMotion) offset = target
      else tween = { from: offset, to: target, start: performance.now(), duration: ARROW_MS }
      pause()
    }
    controlsRef.current = { next: () => go(1), prev: () => go(-1) }

    // Arrastar com mouse ou dedo.
    const onPointerDown = (e) => {
      if (e.pointerType === 'mouse' && e.button !== 0) return
      tween = null
      dragging = { startX: e.clientX, startOffset: offset, moved: false, id: e.pointerId }
      pause()
    }
    const onPointerMove = (e) => {
      if (!dragging) return
      const dx = e.clientX - dragging.startX
      if (!dragging.moved && Math.abs(dx) > 6) {
        dragging.moved = true
        viewport.setPointerCapture(dragging.id)
      }
      if (dragging.moved) offset = dragging.startOffset - dx
    }
    const onPointerUp = () => {
      if (!dragging) return
      // Se foi um arraste (e não um clique), não abre o certificado.
      if (dragging.moved) {
        viewport.addEventListener('click', (ev) => ev.preventDefault(), { capture: true, once: true })
      }
      dragging = null
      pause()
    }

    const onKeyDown = (e) => {
      if (e.key === 'ArrowRight') go(1)
      if (e.key === 'ArrowLeft') go(-1)
    }

    const onEnter = () => (hovering = true)
    const onLeave = () => (hovering = false)

    const visibility = new IntersectionObserver(([entry]) => (visible = entry.isIntersecting), { threshold: 0.2 })
    visibility.observe(viewport)
    const resize = new ResizeObserver(measure)
    resize.observe(track)

    viewport.addEventListener('pointerdown', onPointerDown)
    viewport.addEventListener('pointermove', onPointerMove)
    viewport.addEventListener('pointerup', onPointerUp)
    viewport.addEventListener('pointercancel', onPointerUp)
    viewport.addEventListener('keydown', onKeyDown)
    viewport.addEventListener('mouseenter', onEnter)
    viewport.addEventListener('mouseleave', onLeave)

    measure()
    raf = requestAnimationFrame(frame)

    return () => {
      cancelAnimationFrame(raf)
      visibility.disconnect()
      resize.disconnect()
      viewport.removeEventListener('pointerdown', onPointerDown)
      viewport.removeEventListener('pointermove', onPointerMove)
      viewport.removeEventListener('pointerup', onPointerUp)
      viewport.removeEventListener('pointercancel', onPointerUp)
      viewport.removeEventListener('keydown', onKeyDown)
      viewport.removeEventListener('mouseenter', onEnter)
      viewport.removeEventListener('mouseleave', onLeave)
    }
  }, [total])

  const arrow =
    'grid size-10 place-items-center rounded-full border border-line bg-surface text-muted transition hover:border-accent hover:text-accent'

  return (
    <Section id="certificacoes" title={certifications.title} intro={certifications.intro}>
      <Reveal>
        <div className="mb-5 flex items-center justify-between gap-4">
          <p className="font-mono text-xs text-subtle">
            <span className="text-accent">{String(index + 1).padStart(2, '0')}</span>
            {' / '}
            {String(total).padStart(2, '0')}
          </p>
          <div className="flex gap-2">
            <button type="button" onClick={() => controlsRef.current.prev()} aria-label={t(ui.prev)} className={arrow}>
              <LuChevronLeft className="size-5" />
            </button>
            <button type="button" onClick={() => controlsRef.current.next()} aria-label={t(ui.next)} className={arrow}>
              <LuChevronRight className="size-5" />
            </button>
          </div>
        </div>

        {/* Bordas esmaecidas: os cards entram e saem "dissolvendo" */}
        <div
          ref={viewportRef}
          tabIndex={0}
          role="region"
          aria-roledescription="carrossel"
          aria-label={t(ui.nav.certifications)}
          className="cursor-grab touch-pan-y overflow-hidden select-none active:cursor-grabbing [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]"
        >
          <ul ref={trackRef} className="flex gap-4 pb-2 will-change-transform">
            {slides.map((cert, i) => (
              <CertificateSlide key={`${cert.driveId}-${i}`} cert={cert} t={t} clone={i >= total} />
            ))}
          </ul>
        </div>

        <a
          href={certifications.driveFolder}
          target="_blank"
          rel="noreferrer"
          className="mt-5 inline-flex items-center gap-1.5 text-sm text-muted transition hover:text-accent"
        >
          {t(ui.allCertificates)}
          <LuArrowUpRight className="size-4" aria-hidden />
        </a>
      </Reveal>
    </Section>
  )
}

import { useEffect, useRef } from 'react'

const BASE_SPEED = { x: 0.0015, y: 0.004 }

export default function IconCloud({ items, size = 340, iconSize = 40 }) {
  const containerRef = useRef(null)
  const itemRefs = useRef([])

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const base = reduceMotion ? { x: 0, y: 0 } : BASE_SPEED

    // Distribui os pontos na esfera (espiral de Fibonacci).
    const n = items.length
    const points = items.map((_, i) => {
      const y = n === 1 ? 0 : 1 - (i / (n - 1)) * 2
      const r = Math.sqrt(1 - y * y)
      const theta = Math.PI * (3 - Math.sqrt(5)) * i
      return [Math.cos(theta) * r, y, Math.sin(theta) * r]
    })

    let radius = container.offsetWidth / 2 - iconSize * 0.75
    const velocity = { ...base }
    let dragging = false
    let last = null
    let running = true
    let raf = 0

    const render = () => {
      if (dragging) {
        velocity.x *= 0.85
        velocity.y *= 0.85
      } else {
        velocity.x += (base.x - velocity.x) * 0.03
        velocity.y += (base.y - velocity.y) * 0.03
      }
      const cy = Math.cos(velocity.y)
      const sy = Math.sin(velocity.y)
      const cx = Math.cos(velocity.x)
      const sx = Math.sin(velocity.x)

      points.forEach((p, i) => {
        // Rotação em Y e depois em X
        const x1 = p[0] * cy + p[2] * sy
        const z1 = -p[0] * sy + p[2] * cy
        const y1 = p[1] * cx - z1 * sx
        const z2 = p[1] * sx + z1 * cx
        p[0] = x1
        p[1] = y1
        p[2] = z2

        const el = itemRefs.current[i]
        if (!el) return
        const depth = (z2 + 1) / 2 // 0 = fundo, 1 = frente
        el.style.transform = `translate(-50%, -50%) translate3d(${x1 * radius}px, ${y1 * radius}px, 0) scale(${0.55 + depth * 0.6})`
        el.style.opacity = String(0.25 + depth * 0.75)
        el.style.zIndex = String(Math.round(depth * 100))
        el.style.filter = depth < 0.4 ? 'blur(1px)' : 'none'
      })

      if (running) raf = requestAnimationFrame(render)
    }

    const start = () => {
      if (!raf) {
        running = true
        raf = requestAnimationFrame(render)
      }
    }
    const stop = () => {
      running = false
      cancelAnimationFrame(raf)
      raf = 0
    }

    // Só anima quando o globo está visível.
    const visibility = new IntersectionObserver(([entry]) => (entry.isIntersecting ? start() : stop()))
    visibility.observe(container)

    const resize = new ResizeObserver(() => {
      radius = container.offsetWidth / 2 - iconSize * 0.75
    })
    resize.observe(container)

    const onDown = (e) => {
      dragging = true
      last = { x: e.clientX, y: e.clientY }
      container.setPointerCapture(e.pointerId)
    }
    const onMove = (e) => {
      if (!dragging || !last) return
      const dx = e.clientX - last.x
      const dy = e.clientY - last.y
      last = { x: e.clientX, y: e.clientY }
      velocity.y = dx * 0.006
      velocity.x = -dy * 0.006
    }
    const onUp = () => {
      dragging = false
      last = null
    }

    container.addEventListener('pointerdown', onDown)
    container.addEventListener('pointermove', onMove)
    container.addEventListener('pointerup', onUp)
    container.addEventListener('pointercancel', onUp)

    return () => {
      stop()
      visibility.disconnect()
      resize.disconnect()
      container.removeEventListener('pointerdown', onDown)
      container.removeEventListener('pointermove', onMove)
      container.removeEventListener('pointerup', onUp)
      container.removeEventListener('pointercancel', onUp)
    }
  }, [items, iconSize])

  return (
    <div
      ref={containerRef}
      role="img"
      aria-label={items.map((i) => i.name).join(', ')}
      className="relative aspect-square w-full cursor-grab touch-pan-y select-none active:cursor-grabbing"
      style={{ maxWidth: size }}
    >
      <div className="absolute inset-[12%] rounded-full bg-accent/5 blur-3xl" aria-hidden />
      {items.map(({ name, icon: Icon, color }, i) => (
        <div
          key={name}
          ref={(el) => (itemRefs.current[i] = el)}
          className="absolute top-1/2 left-1/2 will-change-transform"
          title={name}
        >
          <Icon style={{ width: iconSize, height: iconSize, color: color ?? 'var(--fg)' }} aria-hidden />
        </div>
      ))}
    </div>
  )
}

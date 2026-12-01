import { useCallback, useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Play, AudioLines } from 'lucide-react'
import { works, type Work as WorkItem } from '@/data/portfolio'
import { useMediaQuery } from '@/lib/hooks'
import { cn } from '@/lib/utils'
import { SectionLabel } from './Brief'
import Lightbox from './Lightbox'

// Karya yang dibuka di lightbox (bukan tautan keluar)
const viewable = works.filter((w) => w.kind !== 'link')

function KindIcon({ w }: { w: WorkItem }) {
  if (w.kind === 'video') return <Play className="size-4" />
  if (w.kind === 'audio') return <AudioLines className="size-4" />
  if (w.kind === 'link') return <ArrowUpRight className="size-4" />
  return null
}

/** Pratinjau yang mengikuti kursor (hanya perangkat dengan mouse). */
function CursorPreview({ active }: { active: WorkItem | null }) {
  const box = useRef<HTMLDivElement>(null)
  const target = useRef({ x: 0, y: 0 })
  const pos = useRef({ x: 0, y: 0 })
  const [shown, setShown] = useState<WorkItem | null>(null)

  useEffect(() => {
    if (active) setShown(active)
  }, [active])

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      target.current = { x: e.clientX, y: e.clientY }
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    let raf = 0
    const loop = () => {
      pos.current.x += (target.current.x - pos.current.x) * 0.14
      pos.current.y += (target.current.y - pos.current.y) * 0.14
      const vx = target.current.x - pos.current.x
      if (box.current) {
        box.current.style.transform = `translate3d(${pos.current.x}px, ${pos.current.y}px, 0) translate(48px, -50%) rotate(${Math.max(-8, Math.min(8, vx * 0.06))}deg)`
      }
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)
    return () => {
      window.removeEventListener('pointermove', onMove)
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <div
      ref={box}
      aria-hidden
      className="pointer-events-none fixed top-0 left-0 z-40 w-[min(26vw,340px)]"
    >
      <div
        className={cn(
          'overflow-hidden shadow-[0_30px_80px_rgba(0,0,0,0.6)] transition-[opacity,scale] duration-300 ease-out',
          active ? 'scale-100 opacity-100' : 'scale-75 opacity-0',
        )}
      >
        {shown?.image && <img src={shown.image} alt="" className="block w-full" />}
        {shown?.kind === 'video' && shown.media && (
          <video src={`${shown.media}#t=1`} muted autoPlay loop playsInline className="block w-full" />
        )}
        {(shown?.kind === 'audio' || shown?.kind === 'link') && (
          <div className="flex aspect-[4/3] flex-col justify-between bg-paper p-6 text-ink">
            <span className="font-mono text-[10px] tracking-[0.25em] text-signal uppercase">
              {shown.kind === 'audio' ? '● On air' : 'Terbit di Kumparan'}
            </span>
            <span className="font-serif text-4xl leading-none italic">{shown.title}</span>
          </div>
        )}
      </div>
    </div>
  )
}

export default function Work() {
  const finePointer = useMediaQuery('(hover: hover) and (pointer: fine)')
  const [hovered, setHovered] = useState<WorkItem | null>(null)
  const [open, setOpen] = useState<number | null>(null)

  const onOpen = useCallback((w: WorkItem) => {
    if (w.kind === 'link' && w.href) {
      window.open(w.href, '_blank', 'noopener')
      return
    }
    setOpen(viewable.findIndex((v) => v.slug === w.slug))
  }, [])

  const close = useCallback(() => setOpen(null), [])

  return (
    <section id="work" className="mx-auto max-w-[1400px] px-4 py-28 md:px-8 md:py-40">
      <SectionLabel n="02">The Work</SectionLabel>

      <div className="mb-16 flex flex-wrap items-end justify-between gap-6">
        <h2 className="reveal font-serif text-[clamp(3rem,8vw,7.5rem)] leading-[0.9] tracking-tight">
          Karya <em className="text-signal">terpilih</em>
        </h2>
        <p className="reveal max-w-xs text-sm leading-relaxed text-muted [--d:120ms]">
          Print ad, foto iklan, film, animasi, radio, dan tulisan. Klik salah satu untuk melihat versi lengkapnya.
        </p>
      </div>

      <ul className="border-t border-line" onPointerLeave={() => setHovered(null)}>
        {works.map((w, i) => (
          <li key={w.slug} className="reveal" style={{ ['--d' as string]: `${(i % 4) * 60}ms` }}>
            <button
              type="button"
              onClick={() => onOpen(w)}
              onPointerEnter={() => finePointer && setHovered(w)}
              onFocus={() => finePointer && setHovered(w)}
              onBlur={() => setHovered(null)}
              className={cn(
                'group grid w-full grid-cols-[2.5rem_1fr_auto] items-center gap-4 border-b border-line py-6 text-left transition-colors duration-300 md:grid-cols-[4rem_1fr_16rem_5rem] md:py-8',
                hovered && hovered.slug !== w.slug && 'md:opacity-35',
              )}
            >
              <span className="font-mono text-xs text-muted">{String(i + 1).padStart(2, '0')}</span>

              <span className="min-w-0">
                <span className="flex items-center gap-3">
                  <span className="font-serif text-[clamp(1.9rem,4.4vw,3.8rem)] leading-[0.95] md:truncate md:leading-none transition-transform duration-500 group-hover:translate-x-3 group-hover:italic">
                    {w.title}
                  </span>
                  <span className="text-muted transition-colors group-hover:text-signal">
                    <KindIcon w={w} />
                  </span>
                </span>
                <span className="mt-2 block font-mono text-[10px] tracking-[0.16em] text-muted uppercase md:hidden">
                  {w.category} · {w.year}
                </span>
                {w.badge && (
                  <span className="mt-3 inline-block rounded-full border border-signal/40 px-2.5 py-0.5 font-mono text-[10px] tracking-[0.14em] text-signal uppercase">
                    {w.badge}
                  </span>
                )}
              </span>

              <span className="hidden font-mono text-[11px] leading-relaxed tracking-[0.14em] text-muted uppercase md:block">
                {w.category}
              </span>

              {/* Desktop: tahun. Mobile: thumbnail */}
              <span className="hidden text-right font-mono text-xs text-muted md:block">{w.year}</span>
              <span className="md:hidden">
                {w.texture ? (
                  <img src={w.texture} alt="" loading="lazy" className="h-16 w-12 object-cover" />
                ) : (
                  <span className="flex h-16 w-12 items-center justify-center bg-ink-2 text-muted ring-1 ring-line">
                    <KindIcon w={w} />
                  </span>
                )}
              </span>
            </button>
          </li>
        ))}
      </ul>

      {finePointer && <CursorPreview active={hovered} />}
      <Lightbox items={viewable} index={open} onClose={close} onNavigate={setOpen} />
    </section>
  )
}

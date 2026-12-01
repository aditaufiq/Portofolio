import { useEffect, useRef } from 'react'
import { ArrowLeft, ArrowRight, X } from 'lucide-react'
import type { Work } from '@/data/portfolio'

interface Props {
  items: Work[]
  index: number | null
  onClose: () => void
  onNavigate: (i: number) => void
}

export default function Lightbox({ items, index, onClose, onNavigate }: Props) {
  const closeRef = useRef<HTMLButtonElement>(null)
  const open = index !== null
  const work = open ? items[index] : null

  useEffect(() => {
    if (!open) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') onNavigate((index! + 1) % items.length)
      if (e.key === 'ArrowLeft') onNavigate((index! - 1 + items.length) % items.length)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKey)
    }
  }, [open, index, items.length, onClose, onNavigate])

  if (!work) return null

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={work.title}
      className="fixed inset-0 z-[70] flex animate-[rise_0.5s_cubic-bezier(0.2,0.7,0.1,1)_both] flex-col bg-ink/95 backdrop-blur-md"
      onClick={onClose}
    >
      <div className="flex h-16 shrink-0 items-center justify-between px-4 font-mono text-[11px] tracking-[0.2em] text-muted uppercase md:px-8">
        <span>
          {String(index! + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
        </span>
        <button
          ref={closeRef}
          onClick={onClose}
          className="flex items-center gap-2 text-paper/80 transition-colors hover:text-paper"
          aria-label="Tutup"
        >
          Tutup <X className="size-4" />
        </button>
      </div>

      <div
        className="grid min-h-0 flex-1 gap-8 overflow-y-auto px-4 pb-8 md:px-8 lg:grid-cols-12 lg:overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex min-h-0 items-center justify-center lg:col-span-8">
          {work.kind === 'image' && work.image && (
            <img src={work.image} alt={work.title} className="max-h-[78vh] w-auto max-w-full object-contain shadow-2xl" />
          )}
          {work.kind === 'video' && work.media && (
            <video src={work.media} controls autoPlay playsInline className="max-h-[78vh] w-full max-w-4xl bg-black" />
          )}
          {work.kind === 'audio' && work.media && (
            <div className="flex aspect-square w-full max-w-md flex-col justify-between bg-ink-2 p-8 ring-1 ring-line">
              <span className="font-mono text-[11px] tracking-[0.25em] text-signal uppercase">On air</span>
              <p className="font-serif text-5xl leading-none italic">{work.title}</p>
              <audio src={work.media} controls className="w-full" />
            </div>
          )}
        </div>

        <div className="flex flex-col justify-end gap-5 lg:col-span-4 lg:pb-10">
          {work.badge && (
            <span className="w-fit rounded-full border border-signal/50 px-3 py-1 font-mono text-[10px] tracking-[0.18em] text-signal uppercase">
              {work.badge}
            </span>
          )}
          <h3 className="font-serif text-5xl leading-[0.95] md:text-6xl">{work.title}</h3>
          <p className="font-mono text-[11px] tracking-[0.18em] text-muted uppercase">
            {work.category} · {work.year}
          </p>
          <p className="max-w-prose text-[15px] leading-relaxed text-paper/75">{work.description}</p>

          {work.honors && (
            <ul className="divide-y divide-line border-y border-line">
              {work.honors.map((h) => (
                <li key={h.name} className="flex items-baseline gap-4 py-2.5">
                  <span
                    className={
                      h.type === 'award'
                        ? 'w-32 shrink-0 whitespace-nowrap font-mono text-[10px] tracking-[0.16em] text-signal uppercase'
                        : 'w-32 shrink-0 whitespace-nowrap font-mono text-[10px] tracking-[0.16em] text-muted uppercase'
                    }
                  >
                    {h.type === 'award' ? '★ Penghargaan' : 'Seleksi resmi'}
                  </span>
                  <span className="flex-1 text-sm leading-snug text-paper/85">{h.name}</span>
                  {h.year && <span className="font-mono text-[10px] text-muted">{h.year}</span>}
                </li>
              ))}
            </ul>
          )}

          <div className="mt-4 flex gap-3">
            <button
              onClick={() => onNavigate((index! - 1 + items.length) % items.length)}
              className="flex size-12 items-center justify-center rounded-full border border-line transition-colors hover:border-paper"
              aria-label="Karya sebelumnya"
            >
              <ArrowLeft className="size-4" />
            </button>
            <button
              onClick={() => onNavigate((index! + 1) % items.length)}
              className="flex size-12 items-center justify-center rounded-full border border-line transition-colors hover:border-paper"
              aria-label="Karya berikutnya"
            >
              <ArrowRight className="size-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

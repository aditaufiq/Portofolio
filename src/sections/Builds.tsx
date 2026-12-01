import { useEffect, useState } from 'react'
import { cove, taskboard } from '@/data/portfolio'
import { cn } from '@/lib/utils'
import { SectionLabel } from './Brief'

type Shot = (typeof taskboard.shots)[number]

/** Bingkai jendela browser untuk screenshot desktop. */
function BrowserFrame({ shot }: { shot: Shot }) {
  return (
    <div className="overflow-hidden rounded-xl bg-ink-2 shadow-[0_40px_120px_rgba(0,0,0,0.55)] ring-1 ring-line">
      <div className="flex h-9 items-center gap-1.5 border-b border-line px-4">
        <span className="size-2.5 rounded-full bg-paper/15" />
        <span className="size-2.5 rounded-full bg-paper/15" />
        <span className="size-2.5 rounded-full bg-paper/15" />
        <span className="ml-4 hidden h-5 flex-1 max-w-xs rounded-full bg-paper/[0.06] sm:block" />
      </div>
      <img
        key={shot.key}
        src={shot.src}
        alt={`Task Board: ${shot.label}`}
        loading="lazy"
        className="block aspect-[16/10] w-full animate-[rise_0.6s_cubic-bezier(0.2,0.7,0.1,1)_both] object-cover object-top"
      />
    </div>
  )
}

/** Mockup iPhone modern (bingkai titanium, Dynamic Island, status bar) dari CSS. */
function IPhone({ src, alt, className }: { src: string; alt: string; className?: string }) {
  return (
    <div className={cn('relative aspect-[9/19.5] h-full', className)}>
      {/* tombol samping */}
      <span className="absolute top-[18%] -left-[1.5%] h-[5%] w-[1.6%] rounded-l-sm bg-[#8d8f94]" />
      <span className="absolute top-[26%] -left-[1.5%] h-[9%] w-[1.6%] rounded-l-sm bg-[#8d8f94]" />
      <span className="absolute top-[37%] -left-[1.5%] h-[9%] w-[1.6%] rounded-l-sm bg-[#8d8f94]" />
      <span className="absolute top-[30%] -right-[1.5%] h-[13%] w-[1.6%] rounded-r-sm bg-[#8d8f94]" />
      {/* bingkai titanium */}
      <div className="h-full rounded-[17%/8%] bg-[linear-gradient(145deg,#d9dade,#7b7d82_35%,#c4c6cb_60%,#6d6f74)] p-[1.6%] shadow-[0_40px_80px_rgba(0,0,0,0.65)]">
        <div className="h-full rounded-[15.5%/7.2%] bg-black p-[3.2%]">
          <div className="relative flex h-full flex-col overflow-hidden rounded-[12.5%/5.8%] bg-[#eef4f6]">
            {/* status bar */}
            <div className="flex h-[6.5%] shrink-0 items-center justify-between px-[9%] pt-[1%] text-[clamp(5px,0.8vw,10px)] font-semibold text-black">
              <span>9:41</span>
              <span className="flex items-center gap-[0.35em]">
                <svg viewBox="0 0 18 12" className="h-[1em]" fill="currentColor"><rect x="0" y="8" width="3" height="4" rx="1" /><rect x="5" y="5.5" width="3" height="6.5" rx="1" /><rect x="10" y="3" width="3" height="9" rx="1" /><rect x="15" y="0" width="3" height="12" rx="1" /></svg>
                <svg viewBox="0 0 16 12" className="h-[1em]" fill="currentColor"><path d="M8 2.5c2.3 0 4.4.9 6 2.4l1.3-1.4A10.6 10.6 0 0 0 8 .5 10.6 10.6 0 0 0 .7 3.5L2 4.9a8.6 8.6 0 0 1 6-2.4Zm0 4c1.2 0 2.3.5 3.2 1.2l1.3-1.4A6.6 6.6 0 0 0 8 4.5c-1.7 0-3.3.7-4.5 1.8l1.3 1.4A4.6 4.6 0 0 1 8 6.5ZM8 8.5a2 2 0 0 0-1.5.6L8 11l1.5-1.9A2 2 0 0 0 8 8.5Z" /></svg>
                <span className="relative flex h-[1em] w-[2.1em] items-center rounded-[0.3em] border border-black/40 p-[0.1em]">
                  <span className="h-full w-[75%] rounded-[0.15em] bg-black" />
                </span>
              </span>
            </div>
            {/* Dynamic Island */}
            <span className="absolute top-[1.6%] left-1/2 h-[3.6%] w-[33%] -translate-x-1/2 rounded-full bg-black" />
            <img src={src} alt={alt} loading="lazy" className="block min-h-0 w-full flex-1 object-cover object-top" />
            {/* home indicator */}
            <span className="absolute bottom-[1%] left-1/2 h-[0.6%] w-[35%] -translate-x-1/2 rounded-full bg-black/80" />
          </div>
        </div>
      </div>
    </div>
  )
}

/** Tiga iPhone berjejer untuk versi HP. */
function PhoneTrio({ shot }: { shot: Shot }) {
  const [left, mid, right] = shot.mobile as string[]
  return (
    <div className="relative flex aspect-[4/3] items-center justify-center overflow-hidden rounded-xl bg-[radial-gradient(70%_60%_at_50%_45%,rgba(255,75,43,0.16),transparent_70%)] ring-1 ring-line sm:aspect-[16/10]">
      <div key={shot.key} className="flex h-[84%] animate-[rise_0.7s_cubic-bezier(0.2,0.7,0.1,1)_both] items-center gap-[4%]">
        <IPhone src={left} alt="Task Board versi HP: Dashboard" />
        <IPhone src={mid} alt="Task Board versi HP: Board" />
        <IPhone src={right} alt="Task Board versi HP: Detail task" />
      </div>
    </div>
  )
}

function TaskBoardCase() {
  const [active, setActive] = useState(0)
  const shot = taskboard.shots[active]

  return (
    <article className="grid gap-12 lg:grid-cols-12 lg:gap-16">
      <div className="reveal order-2 flex flex-col gap-8 lg:order-1 lg:col-span-5">
        <div>
          <p className="font-mono text-[11px] tracking-[0.2em] text-signal uppercase">{taskboard.kind}</p>
          <h3 className="mt-4 font-serif text-[clamp(3rem,6vw,5.5rem)] leading-[0.9]">
            Task <em>Board</em>
          </h3>
          <p className="mt-4 text-lg leading-snug text-paper/85">{taskboard.tagline}</p>
        </div>

        <dl className="grid gap-5 text-[15px] leading-relaxed">
          <div>
            <dt className="font-mono text-[10px] tracking-[0.2em] text-muted uppercase">Masalah</dt>
            <dd className="mt-1.5 text-paper/70">{taskboard.problem}</dd>
          </div>
          <div>
            <dt className="font-mono text-[10px] tracking-[0.2em] text-muted uppercase">Solusi</dt>
            <dd className="mt-1.5 text-paper/70">{taskboard.solution}</dd>
          </div>
          <div>
            <dt className="font-mono text-[10px] tracking-[0.2em] text-muted uppercase">Peran saya</dt>
            <dd className="mt-1.5 text-paper/90">{taskboard.role}</dd>
          </div>
        </dl>

        <ul className="divide-y divide-line border-y border-line">
          {taskboard.features.map((f) => (
            <li key={f} className="flex gap-3 py-2.5 text-sm text-paper/80">
              <span className="text-signal">→</span>
              {f}
            </li>
          ))}
        </ul>

        <div className="flex flex-wrap gap-2">
          {taskboard.stack.map((s) => (
            <span key={s} className="rounded-full border border-line px-3 py-1 font-mono text-[10px] tracking-[0.14em] text-paper/70 uppercase">
              {s}
            </span>
          ))}
        </div>
      </div>

      <div className="reveal order-1 lg:order-2 lg:col-span-7 [--d:120ms]">
        <div className="lg:sticky lg:top-24">
          {shot.mobile ? <PhoneTrio shot={shot} /> : <BrowserFrame shot={shot} />}

          <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
            <div role="tablist" aria-label="Tampilan Task Board" className="flex flex-wrap gap-1 rounded-full border border-line p-1">
              {taskboard.shots.map((s, i) => (
                <button
                  key={s.key}
                  role="tab"
                  aria-selected={i === active}
                  onClick={() => setActive(i)}
                  className={cn(
                    'rounded-full px-4 py-2 font-mono text-[10px] tracking-[0.16em] uppercase transition-colors',
                    i === active ? 'bg-paper text-ink' : 'text-paper/60 hover:text-paper',
                  )}
                >
                  {s.label}
                </button>
              ))}
            </div>
            <p className="font-mono text-[10px] tracking-[0.14em] text-muted uppercase">Screenshot memakai data contoh</p>
          </div>

          <div className="mt-10 grid grid-cols-3 border-t border-line pt-6">
            {taskboard.stats.map((s) => (
              <div key={s.label}>
                <p className="font-serif text-5xl leading-none md:text-6xl">{s.value}</p>
                <p className="mt-2 font-mono text-[10px] tracking-[0.16em] text-muted uppercase">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </article>
  )
}

/** Ilustrasi notch Cove: pil hitam yang membuka-tutup sendiri, dan tetap terbuka saat di-hover. */
function NotchDemo() {
  const [auto, setAuto] = useState(false)
  const [hover, setHover] = useState(false)
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const id = window.setInterval(() => setAuto((v) => !v), 2600)
    return () => window.clearInterval(id)
  }, [])
  const open = hover || auto
  const spring = 'transition-all duration-700 ease-[cubic-bezier(.3,1.3,.45,1)]'

  return (
    <div
      onPointerEnter={() => setHover(true)}
      onPointerLeave={() => setHover(false)}
      aria-hidden
      className="relative h-64 overflow-hidden rounded-xl bg-[radial-gradient(120%_90%_at_15%_110%,#ff9a6b_0%,#e0567a_28%,#5b3b8c_55%,#1d2a55_80%,#0f1530_100%)] md:h-72"
    >
      {/* jendela samar & taskbar: kesan layar desktop */}
      <div className="absolute top-[34%] left-[8%] h-[42%] w-[46%] rounded-lg border border-white/10 bg-white/[0.06] backdrop-blur-sm" />
      <div className="absolute top-[46%] right-[7%] h-[30%] w-[32%] rounded-lg border border-white/10 bg-white/[0.05] backdrop-blur-sm" />
      <div className="absolute inset-x-0 bottom-0 flex h-8 items-center justify-center gap-2 bg-black/35 backdrop-blur-md">
        {[0, 1, 2, 3, 4].map((i) => (
          <span key={i} className="size-4 rounded-[5px] bg-white/25" />
        ))}
      </div>

      {/* notch */}
      <div
        className={cn(
          'absolute top-0 left-1/2 -translate-x-1/2 overflow-hidden bg-black shadow-[0_12px_40px_rgba(0,0,0,0.45)]',
          spring,
          open ? 'h-[9.5rem] w-[min(90%,360px)] rounded-b-[26px]' : 'h-8 w-36 rounded-b-[16px]',
        )}
      >
        {/* tertutup: artwork kecil + equalizer */}
        <div
          className={cn(
            'absolute inset-x-0 top-0 flex h-8 items-center justify-between px-3.5 transition-opacity duration-200',
            open ? 'opacity-0' : 'opacity-100 delay-300',
          )}
        >
          <span className="size-[18px] rounded-[5px] bg-gradient-to-br from-signal to-[#e0567a]" />
          <span className="flex h-3.5 items-end gap-[2.5px]">
            <i className="block h-1.5 w-[2.5px] animate-pulse rounded-full bg-[#30d158]" />
            <i className="block h-3.5 w-[2.5px] animate-pulse rounded-full bg-[#30d158] [animation-delay:150ms]" />
            <i className="block h-2.5 w-[2.5px] animate-pulse rounded-full bg-[#30d158] [animation-delay:300ms]" />
          </span>
        </div>

        {/* terbuka: panel musik */}
        <div
          className={cn(
            'absolute inset-0 flex flex-col justify-center gap-3 px-5 transition-opacity',
            open ? 'opacity-100 delay-200 duration-500' : 'pointer-events-none opacity-0 duration-150',
          )}
        >
          <div className="flex items-center gap-3">
            <span className="size-12 shrink-0 rounded-xl bg-gradient-to-br from-signal to-[#e0567a]" />
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold text-white">Lagu favoritmu</p>
              <p className="truncate text-xs text-white/50">Penyanyi · Spotify</p>
            </div>
            <span className="flex h-4 items-end gap-[2.5px]">
              <i className="block h-2 w-[2.5px] animate-pulse rounded-full bg-[#30d158]" />
              <i className="block h-4 w-[2.5px] animate-pulse rounded-full bg-[#30d158] [animation-delay:150ms]" />
              <i className="block h-3 w-[2.5px] animate-pulse rounded-full bg-[#30d158] [animation-delay:300ms]" />
            </span>
          </div>
          <div className="flex items-center gap-2 font-mono text-[9px] text-white/50">
            <span>1:12</span>
            <div className="h-1 flex-1 overflow-hidden rounded-full bg-white/15">
              <div className="h-full w-2/5 rounded-full bg-white/85" />
            </div>
            <span>3:24</span>
          </div>
          <div className="flex items-center justify-center gap-7 text-white">
            <svg viewBox="0 0 24 24" className="size-4" fill="currentColor"><path d="M6 6h2v12H6zM9.5 12 18 6v12z" /></svg>
            <svg viewBox="0 0 24 24" className="size-5" fill="currentColor"><path d="M7 5h4v14H7zM13 5h4v14h-4z" /></svg>
            <svg viewBox="0 0 24 24" className="size-4" fill="currentColor"><path d="M16 6h2v12h-2zM6 18V6l8.5 6z" /></svg>
          </div>
        </div>
      </div>
    </div>
  )
}

function CoveCard() {
  return (
    <article className="reveal grid gap-10 border border-line bg-ink-2/60 p-6 md:p-10 lg:grid-cols-12 lg:gap-14">
      <div className="lg:col-span-6">
        <NotchDemo />
        <p className="mt-3 font-mono text-[10px] tracking-[0.14em] text-muted uppercase">Ilustrasi interaksi, bukan rekaman aplikasi</p>
      </div>
      <div className="flex flex-col gap-6 lg:col-span-6">
        <div className="flex items-center gap-4">
          <img src={cove.icon} alt="" className="size-14 rounded-2xl" loading="lazy" />
          <div>
            <p className="font-mono text-[11px] tracking-[0.2em] text-muted uppercase">{cove.kind}</p>
            <span className="mt-1 inline-block rounded-full border border-signal/50 px-2.5 py-0.5 font-mono text-[10px] tracking-[0.16em] text-signal uppercase">
              ● {cove.status}
            </span>
          </div>
        </div>
        <div>
          <h3 className="font-serif text-[clamp(2.6rem,5vw,4.5rem)] leading-[0.9] italic">{cove.name}</h3>
          <p className="mt-3 text-lg text-paper/85">{cove.tagline}</p>
        </div>
        <p className="text-[15px] leading-relaxed text-paper/70">{cove.description}</p>
        <div className="grid grid-cols-3 border-t border-line pt-5">
          {cove.facts.map((f) => (
            <div key={f.label}>
              <p className="font-serif text-4xl leading-none">{f.value}</p>
              <p className="mt-2 font-mono text-[10px] tracking-[0.14em] text-muted uppercase">{f.label}</p>
            </div>
          ))}
        </div>
        <div className="flex flex-wrap gap-2">
          {cove.stack.map((s) => (
            <span key={s} className="rounded-full border border-line px-3 py-1 font-mono text-[10px] tracking-[0.14em] text-paper/70 uppercase">
              {s}
            </span>
          ))}
        </div>
      </div>
    </article>
  )
}

export default function Builds() {
  return (
    <section id="builds" className="mx-auto max-w-[1400px] px-4 py-28 md:px-8 md:py-36">
      <SectionLabel n="03">Built by Me</SectionLabel>
      <div className="reveal mb-16 grid gap-6 md:mb-24 lg:grid-cols-12">
        <h2 className="font-serif text-[clamp(2.8rem,7vw,6.5rem)] leading-[0.92] lg:col-span-8">
          Anak komunikasi
          <br />
          yang juga <em className="text-signal">ngoding.</em>
        </h2>
        <p className="self-end text-[15px] leading-relaxed text-paper/65 lg:col-span-4">
          Saya tidak hanya merancang pesan untuk produk, tapi juga membangun produknya. Dua proyek ini saya kerjakan sendiri,
          dari ide sampai kode.
        </p>
      </div>
      <TaskBoardCase />
      <div className="mt-24 md:mt-32">
        <CoveCard />
      </div>
    </section>
  )
}

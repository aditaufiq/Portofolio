import { useEffect, useState, type ReactNode } from 'react'
import { proof } from '@/data/portfolio'
import { useSeenOnce } from '@/lib/hooks'

function SectionLabel({ n, children }: { n: string; children: ReactNode }) {
  return (
    <div className="reveal mb-10 flex items-center gap-4 font-mono text-[11px] tracking-[0.25em] text-muted uppercase">
      <span className="text-signal">{n}</span>
      <span className="h-px w-10 bg-line" />
      {children}
    </div>
  )
}
export { SectionLabel }

function Counter({ value, decimals = 0, run }: { value: number; decimals?: number; run: boolean }) {
  const [v, setV] = useState(0)
  useEffect(() => {
    if (!run) return
    let raf = 0
    const start = performance.now()
    const dur = 1600
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / dur)
      const eased = 1 - Math.pow(1 - p, 4)
      setV(value * eased)
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [run, value])
  return <>{v.toFixed(decimals).replace('.', ',')}</>
}

export default function Brief() {
  const [ref, seen] = useSeenOnce<HTMLDivElement>(0.4)

  return (
    <section id="about" className="mx-auto max-w-[1400px] px-4 py-28 md:px-8 md:py-40">
      <SectionLabel n="01">The Brief</SectionLabel>

      <div className="grid gap-14 lg:grid-cols-12">
        <h2 className="reveal font-serif text-[clamp(2.4rem,5.6vw,5.2rem)] leading-[1.02] tracking-tight lg:col-span-8">
          Lulusan Ilmu Komunikasi yang bisa <em className="text-signal">memikirkan</em> ide, <em>membuat</em>{' '}
          visualnya, lalu <em>menyampaikannya</em> ke publik.
        </h2>

        <div className="reveal space-y-5 text-[15px] leading-relaxed text-paper/70 [--d:150ms] lg:col-span-4 lg:pt-4">
          <p>
            Saya Aditya Taufiq, fresh graduate S1 Ilmu Komunikasi Universitas Muhammadiyah Yogyakarta dengan peminatan
            Advertising. Sekarang saya magang sebagai Product Innovation & Research Intern di InJourney Destination Management.
          </p>
          <p>
            Saya terbiasa bekerja di dua sisi: di studio membuat print ad dan foto iklan, dan di lapangan meliput event,
            menulis siaran pers, serta mengurus press conference di Dinas Pariwisata DIY.
          </p>
          <p className="text-paper/50">Di sela itu, saya juga suka ngoprek kode: saya membangun web app Task Board untuk tim marketing, dan sekarang sedang mengerjakan aplikasi desktop Cove.</p>
        </div>
      </div>

      {/* The Proof */}
      <div ref={ref} className="mt-24 grid grid-cols-2 border-t border-line lg:grid-cols-4">
        {proof.map((p, i) => (
          <div
            key={p.label}
            className="reveal border-b border-line py-8 pr-4 lg:border-r lg:border-b-0 lg:px-6 lg:first:pl-0 lg:last:border-r-0"
            style={{ ['--d' as string]: `${i * 100}ms` }}
          >
            <div className="font-serif text-6xl leading-none md:text-8xl">
              <Counter value={p.value} decimals={p.decimals} run={seen} />
            </div>
            <p className="mt-4 max-w-[16ch] text-sm leading-snug text-muted">{p.label}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

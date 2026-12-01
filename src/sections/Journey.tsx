import { ArrowUpRight } from 'lucide-react'
import { capabilities, journey, tools, writing } from '@/data/portfolio'
import { SectionLabel } from './Brief'

export function Writing() {
  return (
    <section className="mx-auto max-w-[1400px] px-4 pb-28 md:px-8 md:pb-40">
      <SectionLabel n="04">Published</SectionLabel>
      <div className="grid gap-px overflow-hidden border border-line bg-line md:grid-cols-3">
        {writing.map((w, i) => {
          const Tag = w.href ? 'a' : 'div'
          return (
            <Tag
              key={w.title}
              {...(w.href ? { href: w.href, target: '_blank', rel: 'noopener noreferrer' } : {})}
              className="reveal group flex min-h-48 flex-col md:min-h-64 justify-between bg-ink p-7 transition-colors hover:bg-ink-2"
              style={{ ['--d' as string]: `${i * 100}ms` }}
            >
              <span className="flex items-center justify-between font-mono text-[10px] tracking-[0.2em] text-muted uppercase">
                {w.venue} · {w.year}
                {w.href && <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-signal" />}
              </span>
              <p className="mt-10 font-serif text-2xl leading-snug md:text-[1.7rem]">{w.title}</p>
            </Tag>
          )
        })}
      </div>
    </section>
  )
}

export default function Journey() {
  return (
    <section id="journey" className="bg-paper text-ink">
      <div className="mx-auto max-w-[1400px] px-4 py-28 md:px-8 md:py-40">
        <div className="reveal mb-10 flex items-center gap-4 font-mono text-[11px] tracking-[0.25em] text-ink/50 uppercase">
          <span className="text-signal">05</span>
          <span className="h-px w-10 bg-ink/15" />
          The Campaign Trail
        </div>

        <h2 className="reveal mb-20 max-w-4xl font-serif text-[clamp(2.6rem,6vw,5.5rem)] leading-[0.95] tracking-tight">
          Dari studio iklan, ke ruang humas, ke <em>situs warisan dunia</em>.
        </h2>

        <ol className="border-t border-ink/15">
          {journey.map((j, i) => (
            <li
              key={j.role}
              className="reveal grid gap-4 border-b border-ink/15 py-10 md:grid-cols-12 md:gap-8"
              style={{ ['--d' as string]: `${i * 80}ms` }}
            >
              <div className="flex items-start gap-3 font-mono text-[11px] tracking-[0.16em] text-ink/55 uppercase md:col-span-3">
                {j.current && <span className="mt-1 size-2 shrink-0 animate-pulse rounded-full bg-signal" />}
                {j.period}
              </div>
              <div className="md:col-span-5">
                <h3 className="font-serif text-3xl leading-tight md:text-4xl">{j.role}</h3>
                <p className="mt-2 text-sm text-ink/60">{j.org}</p>
              </div>
              <p className="text-[15px] leading-relaxed text-ink/75 md:col-span-4">{j.body}</p>
            </li>
          ))}
        </ol>

        {/* Kapabilitas */}
        <div className="mt-24 grid gap-12 md:grid-cols-12">
          <h3 className="reveal font-serif text-4xl italic md:col-span-4">How I can help</h3>
          <div className="md:col-span-8">
            <ul className="reveal flex flex-wrap gap-2.5">
              {capabilities.map((c) => (
                <li key={c} className="rounded-full border border-ink/20 px-4 py-2 text-sm">
                  {c}
                </li>
              ))}
            </ul>
            <p className="reveal mt-8 font-mono text-[11px] tracking-[0.16em] text-ink/55 uppercase">
              Tools — {tools.join(' · ')}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

import { ArrowUpRight, Mail } from 'lucide-react'
import { contact } from '@/data/portfolio'
import { SectionLabel } from './Brief'

export default function Contact() {
  return (
    <footer id="contact" className="relative overflow-hidden border-t border-line">
      <div className="mx-auto max-w-[1400px] px-4 pt-28 pb-10 md:px-8 md:pt-40">
        <SectionLabel n="06">Call to Action</SectionLabel>

        <h2 className="reveal font-serif text-[clamp(3rem,10vw,10rem)] leading-[0.88] tracking-tight">
          Let’s make something
          <br />
          worth <em className="text-signal">stopping for.</em>
        </h2>

        <div className="reveal mt-14 flex flex-wrap items-center gap-4 [--d:150ms]">
          <a
            href={`mailto:${contact.email}`}
            className="group inline-flex items-center gap-3 rounded-full bg-paper px-7 py-4 text-ink transition-transform hover:scale-[1.03]"
          >
            <Mail className="size-4" />
            <span className="font-medium">{contact.email}</span>
            <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
          <a
            href={contact.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-line px-6 py-4 transition-colors hover:border-paper"
          >
            LinkedIn <ArrowUpRight className="size-4" />
          </a>
          <a
            href={contact.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-line px-6 py-4 transition-colors hover:border-paper"
          >
            GitHub <ArrowUpRight className="size-4" />
          </a>
          <a
            href={contact.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-line px-6 py-4 transition-colors hover:border-paper"
          >
            Instagram <ArrowUpRight className="size-4" />
          </a>
        </div>

        <div className="mt-32 flex flex-wrap items-end justify-between gap-6 border-t border-line pt-8 font-mono text-[11px] tracking-[0.18em] text-muted uppercase">
          <span>© {new Date().getFullYear()} Aditya Taufiq</span>
          <span>Yogyakarta, Indonesia</span>
          <a href="#top" className="transition-colors hover:text-paper">
            Back to top ↑
          </a>
        </div>
      </div>

      {/* Nama raksasa di dasar halaman */}
      <div aria-hidden className="pointer-events-none overflow-hidden pb-[2vw] text-center font-serif text-[19vw] leading-[1.1] whitespace-nowrap text-paper/[0.04] italic select-none">
        Aditya Taufiq
      </div>
    </footer>
  )
}

import { useEffect, useState } from 'react'
import { cn } from '@/lib/utils'

const links = [
  { href: '#work', label: 'Work' },
  { href: '#builds', label: 'Builds' },
  { href: '#about', label: 'About' },
  { href: '#journey', label: 'Journey' },
  { href: '#contact', label: 'Contact' },
]

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > window.innerHeight * 0.6)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-all duration-500',
        scrolled ? 'border-b border-line bg-ink/70 backdrop-blur-xl' : 'bg-transparent',
      )}
    >
      <nav className="mx-auto flex h-16 max-w-[1400px] items-center justify-between px-4 md:px-8">
        <a href="#top" className="group flex items-center gap-2" aria-label="Back to top">
          <span className="font-serif text-2xl italic">A.</span>
          <span className="size-1.5 rounded-full bg-signal transition-transform group-hover:scale-150" />
        </a>
        <ul className="flex items-center gap-5 font-mono text-[11px] tracking-[0.18em] uppercase md:gap-8">
          {links.map((l, i) => (
            <li key={l.href} className={cn((i === 2 || i === 3) && 'hidden sm:block')}>
              <a href={l.href} className="text-paper/70 transition-colors hover:text-paper">
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}

import { lazy, Suspense } from 'react'
import { ArrowDown } from 'lucide-react'
import { heroImages, works } from '@/data/portfolio'
import { useInView, useMediaQuery } from '@/lib/hooks'

// Three.js cukup besar → dimuat terpisah supaya teks hero tampil duluan.
const InfiniteGallery = lazy(() => import('@/components/ui/3d-gallery-photography'))

function StaticCollage() {
  return (
    <div className="absolute inset-0 flex items-center justify-center gap-6 opacity-50">
      {heroImages.slice(0, 3).map((img, i) => (
        <img
          key={img.src}
          src={img.src}
          alt=""
          className="h-[52vh] w-auto rounded-sm object-cover shadow-2xl"
          style={{ transform: `rotate(${(i - 1) * 5}deg) translateY(${i === 1 ? -3 : 3}%)` }}
        />
      ))}
    </div>
  )
}

export default function Hero() {
  const [ref, inView] = useInView<HTMLElement>({ rootMargin: '100px' })
  const reduced = useMediaQuery('(prefers-reduced-motion: reduce)')
  const mobile = useMediaQuery('(max-width: 767px)')

  return (
    <section ref={ref} id="top" className="relative h-[100svh] w-full overflow-hidden bg-ink">
      {/* Galeri 3D */}
      <div className="absolute inset-0">
        {reduced ? (
          <StaticCollage />
        ) : (
          <Suspense fallback={null}>
            <InfiniteGallery
              images={heroImages}
              speed={1.2}
              visibleCount={mobile ? 8 : 12}
              active={inView}
              className="h-full w-full"
            />
          </Suspense>
        )}
      </div>

      {/* Vignette supaya teks selalu terbaca */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,rgba(10,10,11,0.75)_100%)]" />

      {/* Judul */}
      <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-4 text-center mix-blend-difference">
        <p className="animate-rise font-mono text-[11px] tracking-[0.3em] text-white uppercase [animation-delay:150ms]">
          Creative Communicator — Yogyakarta
        </p>
        <h1 className="mt-5 font-serif leading-[0.85] tracking-tight text-white">
          <span className="block animate-rise text-[clamp(5.2rem,15vw,13rem)] [animation-delay:300ms]">Aditya</span>
          <span className="block animate-rise text-[clamp(5.2rem,15vw,13rem)] italic [animation-delay:450ms]">Taufiq</span>
        </h1>
        <p className="mt-7 max-w-md animate-rise text-[15px] leading-relaxed text-white/80 [animation-delay:650ms] md:text-base">
          Aku merancang ide, visual, dan pesan yang membuat orang berhenti scroll.
        </p>
      </div>

      {/* Bar atas & bawah */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between px-4 pb-6 font-mono text-[11px] tracking-[0.2em] text-paper/70 uppercase md:px-8">
        <a href="#work" className="pointer-events-auto flex items-center gap-2 transition-colors hover:text-paper">
          <ArrowDown className="size-3.5 animate-bounce" /> Explore the work
        </a>
        <span className="hidden sm:block">{works.length} works · 2022 — 2026</span>
      </div>
    </section>
  )
}

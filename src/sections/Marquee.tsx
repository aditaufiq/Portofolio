const items = ['Print ad', 'Foto iklan', 'Film', 'Iklan radio', 'Humas', 'Siaran pers', 'Strategi kampanye', 'Konten digital']

export default function Marquee() {
  const row = [...items, ...items]
  return (
    <div className="relative overflow-hidden border-y border-line py-5" aria-hidden>
      <div className="flex w-max animate-marquee">
        {row.map((t, i) => (
          <span key={i} className="flex items-center font-serif text-4xl whitespace-nowrap md:text-6xl">
            <span className={i % 2 ? 'outline-text italic' : ''}>{t}</span>
            <span className="mx-8 inline-block size-2.5 rounded-full bg-signal md:mx-12" />
          </span>
        ))}
      </div>
    </div>
  )
}

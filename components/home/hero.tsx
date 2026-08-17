import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { site } from '@/lib/content'

export function Hero() {
  return (
    <section className="relative flex min-h-[100svh] items-center justify-center overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src="/images/hero.png"
          alt="Paisagem do Hotel Fazenda Búfalos ao amanhecer, com montanhas e área verde"
          fill
          priority
          sizes="100vw"
          className="slow-zoom object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/30 to-black/70" />
      </div>

      <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center px-5 pt-24 text-center text-white">
        <span
          className="hero-in mb-6 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.35em] text-white/80"
          style={{ animationDelay: '150ms' }}
        >
          <span className="h-px w-8 bg-accent" />
          {site.city} — {site.state}
          <span className="h-px w-8 bg-accent" />
        </span>

        <h1
          className="hero-in text-balance font-serif text-4xl font-medium leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl"
          style={{ animationDelay: '300ms' }}
        >
          Hotel Fazenda Búfalos
        </h1>

        <p
          className="hero-in mt-6 max-w-2xl text-balance font-serif text-xl italic text-white/90 sm:text-2xl"
          style={{ animationDelay: '500ms' }}
        >
          “Onde a natureza encontra o conforto.”
        </p>

        <p
          className="hero-in mt-4 max-w-xl text-pretty text-sm leading-relaxed text-white/75 sm:text-base"
          style={{ animationDelay: '650ms' }}
        >
          Uma experiência autêntica de hospedagem no coração de Minas Gerais.
        </p>

        <div
          className="hero-in mt-10 flex flex-col items-center gap-4 sm:flex-row"
          style={{ animationDelay: '800ms' }}
        >
          <Link
            href="/reservas"
            className="flex w-full items-center justify-center gap-2 rounded-sm bg-accent px-8 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-accent-foreground transition-transform hover:scale-[1.02] sm:w-auto"
          >
            Reserve sua estadia
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/o-hotel"
            className="flex w-full items-center justify-center rounded-sm border border-white/50 px-8 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-white backdrop-blur-sm transition-colors hover:bg-white/10 sm:w-auto"
          >
            Conheça o hotel
          </Link>
        </div>
      </div>

      <Link
        href="#experiencia"
        className="hero-in absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 text-xs uppercase tracking-[0.25em] text-white/70 transition-colors hover:text-white"
        style={{ animationDelay: '1000ms' }}
      >
        Explore a experiência
        <span className="bob text-lg" aria-hidden="true">
          ↓
        </span>
      </Link>
    </section>
  )
}

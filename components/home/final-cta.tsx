import Image from 'next/image'
import Link from 'next/link'
import { site } from '@/lib/content'
import { Reveal } from '@/components/reveal'

export function FinalCta() {
  return (
    <section className="relative isolate overflow-hidden">
      <Image
        src="/images/pordosol.png"
        alt="Pôr do sol sobre as montanhas de Minas Gerais"
        fill
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-primary/80" />
      <div className="relative mx-auto flex max-w-3xl flex-col items-center px-6 py-28 text-center md:py-36">
        <Reveal>
          <span className="flex items-center justify-center gap-3 text-xs font-semibold uppercase tracking-[0.3em] text-accent">
            <span className="h-px w-8 bg-accent" />
            Sua estadia começa aqui
            <span className="h-px w-8 bg-accent" />
          </span>
        </Reveal>
        <Reveal delay={100}>
          <h2 className="mt-6 text-balance font-serif text-4xl leading-[1.05] text-primary-foreground md:text-5xl lg:text-6xl">
            {site.tagline}
          </h2>
        </Reveal>
        <Reveal delay={200}>
          <p className="mt-6 max-w-xl text-pretty text-lg leading-relaxed text-primary-foreground/80">
            Reserve seus dias no {site.name} e descubra o ritmo tranquilo do
            campo mineiro, com a hospitalidade de quem recebe como em casa.
          </p>
        </Reveal>
        <Reveal delay={300}>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <Link
              href="/reservas"
              className="inline-flex items-center justify-center rounded-full bg-accent px-8 py-3.5 text-sm font-semibold uppercase tracking-[0.15em] text-accent-foreground transition-transform hover:scale-[1.03]"
            >
              Fazer uma reserva
            </Link>
            <Link
              href="/contato"
              className="inline-flex items-center justify-center rounded-full border border-primary-foreground/40 px-8 py-3.5 text-sm font-semibold uppercase tracking-[0.15em] text-primary-foreground transition-colors hover:bg-primary-foreground/10"
            >
              Falar com a equipe
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { Reveal } from '@/components/reveal'

export function Intro() {
  return (
    <section id="experiencia" className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-28">
      <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        {/* Asymmetric image cluster */}
        <Reveal className="relative">
          <div className="relative aspect-[4/5] overflow-hidden rounded-lg">
            <Image
              src="/images/natureza.png"
              alt="Trilha em meio à mata do hotel"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
          <div className="absolute -bottom-8 -right-4 hidden aspect-square w-2/5 overflow-hidden rounded-lg border-4 border-background shadow-xl sm:block">
            <Image
              src="/images/gastronomia.png"
              alt="Mesa com comida mineira"
              fill
              sizes="30vw"
              className="object-cover"
            />
          </div>
          <div className="absolute -left-4 top-8 hidden h-24 w-24 items-center justify-center rounded-full bg-accent text-center text-accent-foreground shadow-lg lg:flex">
            <span className="font-serif text-sm leading-tight">
              Minas
              <br />
              Gerais
            </span>
          </div>
        </Reveal>

        <div>
          <Reveal>
            <span className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.3em] text-accent">
              <span className="h-px w-8 bg-accent" />
              Uma experiência diferente
            </span>
          </Reveal>
          <Reveal delay={80}>
            <h2 className="mt-5 text-balance font-serif text-3xl leading-[1.1] text-foreground md:text-4xl lg:text-5xl">
              Mais do que uma hospedagem. Uma experiência.
            </h2>
          </Reveal>
          <Reveal delay={160}>
            <p className="mt-6 text-pretty text-base leading-relaxed text-muted-foreground md:text-lg">
              No Hotel Fazenda Búfalos, cada detalhe convida à desaceleração. Aqui, a natureza, a
              gastronomia mineira e a hospitalidade do campo se encontram para criar momentos que
              ficam na memória — do café da manhã ao pôr do sol sobre as montanhas.
            </p>
          </Reveal>
          <Reveal delay={240}>
            <p className="mt-4 text-pretty text-base leading-relaxed text-muted-foreground md:text-lg">
              É a tranquilidade do interior de Minas com o conforto que você merece. Uma pausa
              verdadeira, no seu tempo.
            </p>
          </Reveal>
          <Reveal delay={320}>
            <Link
              href="/o-hotel"
              className="mt-8 inline-flex items-center gap-2 border-b border-accent pb-1 text-xs font-semibold uppercase tracking-[0.15em] text-primary transition-colors hover:text-accent"
            >
              Conheça nossa história
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

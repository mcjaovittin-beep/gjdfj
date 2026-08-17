import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { Reveal } from '@/components/reveal'

const steps = [
  { label: 'Ingredientes', text: 'Produtos regionais e da própria fazenda.' },
  { label: 'Preparo', text: 'Receitas mineiras feitas com tempo e cuidado.' },
  { label: 'À mesa', text: 'Sabores servidos com hospitalidade do campo.' },
  { label: 'Experiência', text: 'Momentos que ficam na memória.' },
]

export function Gastronomy() {
  return (
    <section className="relative overflow-hidden bg-primary text-primary-foreground">
      <div className="grid lg:grid-cols-2">
        <div className="relative min-h-[22rem] lg:min-h-full">
          <Image
            src="/images/gastronomia.png"
            alt="Mesa farta com comida mineira"
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />
        </div>
        <div className="px-5 py-16 md:px-12 md:py-24 lg:px-16">
          <SectionEyebrow />
          <Reveal delay={80}>
            <h2 className="mt-5 text-balance font-serif text-3xl leading-[1.1] md:text-4xl lg:text-5xl">
              O sabor de Minas à mesa.
            </h2>
          </Reveal>
          <Reveal delay={160}>
            <p className="mt-6 max-w-md text-pretty leading-relaxed text-primary-foreground/70">
              Do café da manhã ao jantar, celebramos a culinária mineira e os produtos locais. Uma
              cozinha honesta, feita com ingredientes da região e o carinho de quem cozinha em casa.
            </p>
          </Reveal>

          <div className="mt-10 grid gap-px overflow-hidden rounded-lg border border-primary-foreground/15 bg-primary-foreground/10 sm:grid-cols-2">
            {steps.map((s, i) => (
              <Reveal key={s.label} delay={200 + i * 80} className="bg-primary p-5">
                <span className="font-serif text-2xl text-accent">0{i + 1}</span>
                <p className="mt-1 font-semibold">{s.label}</p>
                <p className="mt-1 text-sm text-primary-foreground/60">{s.text}</p>
              </Reveal>
            ))}
          </div>

          <Reveal delay={520}>
            <Link
              href="/gastronomia"
              className="mt-10 inline-flex items-center gap-2 rounded-sm bg-accent px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.15em] text-accent-foreground transition-transform hover:scale-[1.02]"
            >
              Conheça nossa gastronomia
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

function SectionEyebrow() {
  return (
    <Reveal>
      <span className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.3em] text-accent">
        <span className="h-px w-8 bg-accent" />
        Gastronomia
      </span>
    </Reveal>
  )
}

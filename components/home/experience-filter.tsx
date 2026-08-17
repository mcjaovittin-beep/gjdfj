'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { experiencePillars } from '@/lib/content'
import { SectionHeading } from '@/components/section-heading'
import { Reveal } from '@/components/reveal'
import { cn } from '@/lib/utils'

const filters = [
  { label: 'Descansar', icon: '🌿', pillar: 'descanso' },
  { label: 'Explorar', icon: '🥾', pillar: 'natureza' },
  { label: 'Curtir em família', icon: '👨‍👩‍👧', pillar: 'familia' },
  { label: 'Momentos românticos', icon: '❤️', pillar: 'momentos' },
  { label: 'Conhecer Minas', icon: '🏔️', pillar: 'gastronomia' },
] as const

export function ExperienceFilter() {
  const [active, setActive] = useState<string | null>(null)

  const matched = active
    ? experiencePillars.filter((p) => p.slug === active)
    : []

  return (
    <section className="py-20 md:py-28 bg-primary text-primary-foreground relative overflow-hidden">
      {/* Grain texture */}
      <div className="bg-grain pointer-events-none absolute inset-0 opacity-20" aria-hidden="true" />

      <div className="relative mx-auto max-w-7xl px-5 md:px-8">
        <SectionHeading
          eyebrow="Escolha sua experiência"
          title="O que você veio buscar?"
          description="Selecione o tipo de experiência que mais combina com você e descubra o que o Hotel Fazenda Búfalos tem para oferecer."
          align="center"
          tone="light"
          className="mb-12"
        />

        {/* Filter buttons */}
        <Reveal>
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {filters.map((f) => (
              <button
                key={f.label}
                type="button"
                onClick={() => setActive(active === f.pillar ? null : f.pillar)}
                className={cn(
                  'flex items-center gap-2.5 rounded-full border px-6 py-3 text-sm font-medium transition-all duration-300',
                  active === f.pillar
                    ? 'border-accent bg-accent text-accent-foreground scale-105'
                    : 'border-primary-foreground/30 text-primary-foreground/80 hover:border-accent hover:text-accent',
                )}
              >
                <span aria-hidden="true">{f.icon}</span>
                {f.label}
              </button>
            ))}
          </div>
        </Reveal>

        {/* Result */}
        {active && matched.length > 0 && (
          <Reveal>
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {matched.map((p) => (
                <article
                  key={p.slug}
                  className="group relative overflow-hidden rounded-lg"
                >
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <Image
                      src={p.image}
                      alt={p.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                    <div className="absolute bottom-0 left-0 right-0 p-6">
                      <h3 className="font-serif text-2xl text-white mb-2">{p.title}</h3>
                      <p className="text-sm text-white/80 leading-relaxed">{p.description}</p>
                      <Link
                        href="/experiencias"
                        className="mt-4 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.15em] text-accent hover:text-accent/80 transition-colors"
                      >
                        Saiba mais <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </Reveal>
        )}

        {!active && (
          <Reveal>
            <p className="text-center text-primary-foreground/60 text-sm italic">
              Selecione uma opção acima para descobrir experiências relacionadas.
            </p>
          </Reveal>
        )}

        <Reveal>
          <div className="mt-12 text-center">
            <Link
              href="/experiencias"
              className="inline-flex items-center gap-2 rounded-sm border border-accent px-8 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-accent transition-all hover:bg-accent hover:text-accent-foreground"
            >
              Ver todas as experiências <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

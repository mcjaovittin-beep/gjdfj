import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { accommodations } from '@/lib/content'
import { SectionHeading } from '@/components/section-heading'
import { AccommodationCard } from '@/components/accommodation-card'
import { Reveal } from '@/components/reveal'

export function AccommodationsPreview() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-28">
      <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <SectionHeading
          eyebrow="Acomodações"
          title="Seu refúgio em meio à natureza."
          description="Cada acomodação foi pensada para unir o aconchego do campo ao conforto de um hotel de alto padrão."
        />
        <Reveal>
          <Link
            href="/acomodacoes"
            className="inline-flex shrink-0 items-center gap-2 rounded-sm border border-primary px-6 py-3 text-xs font-semibold uppercase tracking-[0.15em] text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
          >
            Ver todas
            <ArrowRight className="h-4 w-4" />
          </Link>
        </Reveal>
      </div>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {accommodations.map((item, i) => (
          <Reveal key={item.slug} delay={i * 80}>
            <AccommodationCard item={item} />
          </Reveal>
        ))}
      </div>
    </section>
  )
}

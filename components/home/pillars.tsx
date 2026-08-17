import { experiencePillars } from '@/lib/content'
import { SectionHeading } from '@/components/section-heading'
import { ExperienceCard } from '@/components/experience-card'
import { Reveal } from '@/components/reveal'

export function Pillars() {
  return (
    <section className="bg-secondary/60 py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionHeading
          eyebrow="Experiência do hotel"
          title="Viva o ritmo da fazenda."
          description="Seis formas de viver o Búfalos, do contato com a natureza aos momentos mais especiais."
          align="center"
          className="mx-auto mb-14"
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {experiencePillars.map((item, i) => (
            <Reveal key={item.slug} delay={i * 80}>
              <ExperienceCard item={item} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

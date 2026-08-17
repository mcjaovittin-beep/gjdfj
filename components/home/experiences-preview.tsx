import Link from 'next/link'
import { experiencePillars } from '@/lib/content'
import { SectionHeading } from '@/components/section-heading'
import { ExperienceCard } from '@/components/experience-card'
import { Reveal } from '@/components/reveal'
import { ArrowRight } from 'lucide-react'

export function ExperiencesPreview() {
  return (
    <section className="bg-secondary py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            eyebrow="Experiências"
            title="Muito mais do que uma hospedagem"
            description="Cada dia na fazenda é um convite para desacelerar, se reconectar com a natureza e viver o campo com todos os sentidos."
          />
          <Reveal delay={150}>
            <Link
              href="/experiencias"
              className="group inline-flex items-center gap-2 whitespace-nowrap text-sm font-semibold uppercase tracking-[0.2em] text-foreground"
            >
              Ver todas
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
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

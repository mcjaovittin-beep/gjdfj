import Image from 'next/image'
import Link from 'next/link'
import { site } from '@/lib/content'
import { SectionHeading } from '@/components/section-heading'
import { Reveal } from '@/components/reveal'
import { ArrowRight } from 'lucide-react'

export function Region() {
  return (
    <section className="relative overflow-hidden py-24 md:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-2 lg:gap-20">
        <Reveal className="relative order-2 lg:order-1">
          <div className="relative aspect-[4/5] overflow-hidden rounded-lg">
            <Image
              src="/images/regiao.png"
              alt="Vista das montanhas da Serra do Brigadeiro"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
          <div className="absolute -bottom-6 -right-4 hidden max-w-[15rem] rounded-lg border border-border bg-card p-5 shadow-xl lg:block">
            <p className="font-serif text-lg leading-tight text-card-foreground">
              {site.city}, {site.state}
            </p>
            <p className="mt-1 text-sm text-muted-foreground">
              No coração da Zona da Mata mineira.
            </p>
          </div>
        </Reveal>

        <div className="order-1 lg:order-2">
          <SectionHeading
            eyebrow="A Região"
            title="Carangola e a serra ao redor"
            description="Nossa fazenda fica em uma das regiões mais verdes de Minas Gerais, cercada por montanhas, mata preservada e a cultura acolhedora do interior mineiro."
          />
          <Reveal delay={150}>
            <Link
              href="/a-regiao"
              className="group mt-8 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.2em] text-foreground"
            >
              Explorar a região
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

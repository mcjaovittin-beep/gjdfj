import Image from 'next/image'
import Link from 'next/link'
import type { Metadata } from 'next'
import { activities, experiencePillars, site } from '@/lib/content'
import { SectionHeading } from '@/components/section-heading'
import { Reveal } from '@/components/reveal'
import { ExperienceCard } from '@/components/experience-card'
import { ArrowRight, Sparkles } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Experiências & Atividades Rurais',
  description: `Descubra as atividades exclusivas do ${site.name}: vivência com búfalos e laticínio artesanal, trilhas na Mata Atlântica, cavalgadas pelos cafezais, pôr do sol nos mirantes e noites de fogueira com viola em Carangola, MG.`,
}

export default function ExperienciasPage() {
  return (
    <main className="pt-24">
      {/* Hero */}
      <section className="relative flex min-h-[55vh] items-center overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/images/cavalos.png"
            alt="Passeio a cavalo pelos campos do Hotel Fazenda Búfalos ao entardecer em Carangola"
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/45 to-transparent" />
        </div>
        <div className="relative z-10 mx-auto max-w-7xl px-5 md:px-8">
          <span className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.35em] text-white/70 mb-6">
            <span className="h-px w-8 bg-accent" />
            Viva o Ritmo do Campo
          </span>
          <h1 className="font-serif text-4xl font-medium leading-tight text-white sm:text-5xl lg:text-6xl max-w-2xl">
            Há sempre algo inesquecível para viver.
          </h1>
          <p className="mt-5 max-w-xl text-white/85 text-base sm:text-lg leading-relaxed">
            Do canto matinal dos pássaros às noites estreladas ao redor da fogueira, cada momento no Hotel Fazenda Búfalos conecta você à essência de Minas.
          </p>
        </div>
      </section>

      {/* Pilares da Experiência */}
      <section className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-28">
        <SectionHeading
          eyebrow="Os Pilares"
          title="Seis formas de sentir a fazenda."
          description="Atividades desenhadas para proporcionar relaxamento, aprendizado e reconexão com a vida ao ar livre."
          className="mb-14"
        />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {experiencePillars.map((exp, i) => (
            <Reveal key={exp.slug} delay={i * 70}>
              <ExperienceCard item={exp} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* Atividades Específicas */}
      <section className="bg-secondary/30 py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <SectionHeading
            eyebrow="Programação de Lazer"
            title="Atividades disponíveis na fazenda."
            description="Experiências inclusas e roteiros especiais conduzidos por nossos guias e monitores locais."
            className="mb-14"
          />
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {activities.map((act, i) => (
              <Reveal key={act.slug} delay={i * 70}>
                <article className="group flex flex-col overflow-hidden rounded-xl border border-border bg-card hover:shadow-xl transition-all duration-500">
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <Image
                      src={act.image}
                      alt={act.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-6 md:p-7">
                    <h3 className="font-serif text-2xl text-foreground group-hover:text-primary transition-colors">
                      {act.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground flex-1">
                      {act.description}
                    </p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal>
            <div className="mt-14 rounded-2xl bg-card border border-border p-8 md:p-10 text-center shadow-sm max-w-3xl mx-auto">
              <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-accent mb-3">
                <Sparkles className="h-4 w-4" /> Atendimento Personalizado
              </span>
              <h3 className="font-serif text-2xl md:text-3xl text-foreground">
                Deseja um roteiro sob medida para a sua família?
              </h3>
              <p className="mt-3 text-sm md:text-base text-muted-foreground leading-relaxed">
                Organizamos piqueniques privativos nos mirantes, cavalgadas ao nascer do sol, oficinas queijeiras para pequenos grupos e celebrações de datas especiais.
              </p>
              <Link
                href="/contato"
                className="mt-6 inline-flex items-center gap-2 rounded-sm bg-primary px-8 py-4 text-xs font-semibold uppercase tracking-[0.15em] text-primary-foreground transition-all hover:bg-primary/90"
              >
                Conversar com nossa equipe <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Calendário de Experiências por Estação */}
      <section className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-28">
        <SectionHeading
          eyebrow="O Ritmo das Estações"
          title="Cada época do ano revela um encanto especial."
          description="Acompanhe as particularidades do clima e da rotina do campo ao longo dos doze meses."
          className="mb-14"
        />
        <Reveal>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                season: 'Verão',
                period: 'Dezembro a Março',
                icon: '☀️',
                highlight: 'Águas & Cachoeiras',
                desc: 'Banho revigorante nas piscinas naturais e cachoeiras da região, passeios matinais a cavalo e entardeceres com refrescantes drinks com frutas da fazenda.',
              },
              {
                season: 'Outono',
                period: 'Abril a Junho',
                icon: '🍂',
                highlight: 'Colheita do Café',
                desc: 'Época da colheita e secagem nos terreiros dos premiados cafés arábica das Matas de Minas, trilhas com céu límpido e clima agradável na serra.',
              },
              {
                season: 'Inverno',
                period: 'Julho a Setembro',
                icon: '🔥',
                highlight: 'Fogueiras & Vinhos',
                desc: 'Noites frias com lareiras acesas, festival de caldos no fogão a lenha, degustação de queijos curados de búfala e fogueira sob um céu estrelado espetacular.',
              },
              {
                season: 'Primavera',
                period: 'Outubro a Novembro',
                icon: '🌸',
                highlight: 'Flores & Bezerros',
                desc: 'Florescimento exuberante dos cafezais e da Mata Atlântica, nascimento dos bezerrinhos de búfalo e clima perfeito para piqueniques e caminhadas.',
              },
            ].map((s) => (
              <div
                key={s.season}
                className="rounded-xl border border-border bg-card p-6 md:p-7 flex flex-col hover:shadow-md transition-shadow"
              >
                <div className="flex items-center justify-between">
                  <span className="text-3xl" aria-hidden="true">{s.icon}</span>
                  <span className="text-[0.65rem] font-semibold uppercase tracking-[0.15em] text-accent bg-accent/10 px-2.5 py-1 rounded-full">
                    {s.period}
                  </span>
                </div>
                <h3 className="mt-4 font-serif text-2xl text-foreground font-medium">{s.season}</h3>
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-primary mt-1">
                  {s.highlight}
                </p>
                <p className="mt-3 text-sm text-muted-foreground leading-relaxed flex-1">
                  {s.desc}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </section>
    </main>
  )
}

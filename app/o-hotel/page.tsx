import Image from 'next/image'
import Link from 'next/link'
import type { Metadata } from 'next'
import { site, timeline } from '@/lib/content'
import { SectionHeading } from '@/components/section-heading'
import { Reveal } from '@/components/reveal'
import { ArrowRight, Heart, Shield, Award, Leaf } from 'lucide-react'

export const metadata: Metadata = {
  title: 'O Hotel & Nossa História',
  description: `Conheça a história do ${site.name} em Carangola, Minas Gerais: a tradição de uma família rural, o pioneirismo no manejo de búfalos, a preservação da Mata Atlântica e a autêntica hospitalidade mineira.`,
}

export default function OHotelPage() {
  return (
    <main className="pt-24">
      {/* Hero da página */}
      <section className="relative flex min-h-[55vh] items-center overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/images/sobre.png"
            alt="Vista histórica da fazenda com arquitetura tradicional mineira em Carangola"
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
            Nossa Trajetória — Carangola, MG
          </span>
          <h1 className="font-serif text-4xl font-medium leading-tight text-white sm:text-5xl lg:text-6xl max-w-2xl">
            Uma história viva construída no campo.
          </h1>
          <p className="mt-6 max-w-xl text-white/85 text-base sm:text-lg leading-relaxed">
            O Hotel Fazenda Búfalos nasceu da comunhão entre a terra fértil da Zona da Mata mineira, a paixão pelo respeito aos animais e a nobre arte de acolher com o coração.
          </p>
        </div>
      </section>

      {/* Narrativa Histórica */}
      <section className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-28">
        <div className="grid gap-16 lg:grid-cols-2 lg:items-center">
          <Reveal>
            <div>
              <SectionHeading
                eyebrow="Sobre a Fazenda"
                title="Mais do que uma hospedagem. Uma herança viva."
              />
              <div className="mt-8 space-y-5 text-muted-foreground leading-relaxed text-base">
                <p>
                  Erguida entre as colinas verdejantes de Carangola, a fazenda começou sua trajetória na primeira metade do século XX, dedicada aos cafezais de montanha e à agricultura de subsistência. Ao longo de décadas, a família fundadora preservou intactas as matas ciliares, as nascentes de água cristalina e a arquitetura rústica em madeira de peroba e pedra.
                </p>
                <p>
                  Nos anos 1980, a introdução pioneira do rebanho de búfalos da raça Murrah transformou a propriedade em um modelo de pecuária regenerativa e bem-estar animal. Dóceis e adaptados ao relevo montanhoso, os animais tornaram-se o coração da fazenda, dando origem a um premiado laticínio artesanal focado em queijos frescos e iguarias da culinária mineira.
                </p>
                <p>
                  Com o tempo, o desejo de compartilhar essa paz e os sabores do campo motivou a abertura das portas da fazenda. Hoje, o Hotel Fazenda Búfalos alia o charme de um hotel boutique de montanha ao calor humano do interior de Minas, proporcionando aos hóspedes uma imersão genuína na natureza, no silêncio e nas melhores tradições rurais.
                </p>
              </div>

              <div className="mt-8">
                <Link
                  href="/acomodacoes"
                  className="inline-flex items-center gap-2 rounded-sm bg-primary px-8 py-4 text-xs font-semibold uppercase tracking-[0.15em] text-primary-foreground transition-all hover:bg-primary/90"
                >
                  Conhecer nossas acomodações <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </Reveal>
          <Reveal delay={150}>
            <div className="relative">
              <div className="relative aspect-[3/4] overflow-hidden rounded-xl shadow-xl">
                <Image
                  src="/images/sobre.png"
                  alt="Interior aconchegante com madeiramento nobre da sede do Hotel Fazenda Búfalos"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
              {/* Floating accent card */}
              <div className="absolute -bottom-6 -left-6 hidden rounded-xl border border-border bg-card p-6 shadow-2xl lg:block max-w-xs">
                <p className="font-serif text-3xl text-primary font-semibold">1948</p>
                <p className="mt-1 text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                  Ano de fundação da fazenda
                </p>
                <p className="mt-2 text-xs text-muted-foreground/80 leading-snug">
                  Mais de sete décadas preservando as tradições e matas de Carangola.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Linha do Tempo */}
      <section className="bg-secondary/30 py-20 md:py-28">
        <div className="mx-auto max-w-4xl px-5 md:px-8">
          <SectionHeading
            eyebrow="Nossa Linha do Tempo"
            title="Capítulos de uma história de amor à terra."
            align="center"
            className="mb-16"
          />
          <div className="relative">
            {/* Linha central */}
            <div className="absolute left-1/2 top-0 bottom-0 hidden w-px -translate-x-1/2 bg-border md:block" aria-hidden="true" />
            <div className="space-y-12">
              {timeline.map((item, i) => (
                <Reveal key={i} delay={i * 100}>
                  <div
                    className={`relative flex flex-col gap-4 md:flex-row md:items-center ${
                      i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                    }`}
                  >
                    {/* Content */}
                    <div className="flex-1 md:w-[calc(50%-2rem)]">
                      <div
                        className={`rounded-xl border border-border bg-card p-6 md:p-8 shadow-sm transition-shadow hover:shadow-md ${
                          i % 2 === 0 ? 'md:text-right' : 'md:text-left'
                        }`}
                      >
                        <span className="font-serif text-3xl text-accent font-semibold">{item.year}</span>
                        <h3 className="mt-2 font-serif text-2xl text-foreground">{item.title}</h3>
                        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{item.text}</p>
                      </div>
                    </div>
                    {/* Dot */}
                    <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 h-5 w-5 items-center justify-center rounded-full border-2 border-primary bg-background shadow">
                      <span className="h-2.5 w-2.5 rounded-full bg-accent" />
                    </div>
                    {/* Spacer */}
                    <div className="flex-1 hidden md:block" />
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Pilares e Valores */}
      <section className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-28">
        <SectionHeading
          eyebrow="Nossos Compromissos"
          title="Os pilares que sustentam cada detalhe."
          align="center"
          className="mb-14"
        />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              icon: <Leaf className="h-7 w-7 text-accent" />,
              title: 'Sustentabilidade & Mata',
              text: 'Mais de 40% da propriedade é composta por Reserva Particular de Mata Atlântica e nascentes protegidas.',
            },
            {
              icon: <Heart className="h-7 w-7 text-accent" />,
              title: 'Acolhimento Mineiro',
              text: 'Hospitalidade calorosa e personalizada. Cada hóspede é recebido como um amigo de longa data da família.',
            },
            {
              icon: <Shield className="h-7 w-7 text-accent" />,
              title: 'Bem-Estar Animal',
              text: 'Manejo racional, pasto livre e relação de carinho e respeito absoluto com todo o nosso rebanho de búfalos.',
            },
            {
              icon: <Award className="h-7 w-7 text-accent" />,
              title: 'Raiz & Qualidade',
              text: 'Ingredientes de alta procedência, queijos artesanais e respeito inegociável às técnicas tradicionais da gastronomia.',
            },
          ].map((v, i) => (
            <Reveal key={i} delay={i * 80}>
              <div className="rounded-xl border border-border bg-card p-7 text-center hover:shadow-md transition-shadow flex flex-col items-center">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary/10 mb-4">
                  {v.icon}
                </div>
                <h3 className="font-serif text-xl text-foreground">{v.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{v.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Galeria Institucional */}
      <section className="bg-primary py-20 md:py-28 relative overflow-hidden text-primary-foreground">
        <div className="bg-grain pointer-events-none absolute inset-0 opacity-20" aria-hidden="true" />
        <div className="relative mx-auto max-w-7xl px-5 md:px-8">
          <SectionHeading
            eyebrow="O Cenário"
            title="Um pedaço do paraíso mineiro esperando por você."
            align="center"
            tone="light"
            className="mb-14"
          />
          <Reveal>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {[
                { src: '/images/hero.png', caption: 'Amanhecer sereno sobre a sede e os vales' },
                { src: '/images/natureza.png', caption: 'Trilhas ecológicas na Mata Atlântica preservada' },
                { src: '/images/bufalos.png', caption: 'Búfalos pastando livremente nos campos verdes' },
              ].map((item, i) => (
                <div key={i} className="group relative aspect-[4/3] overflow-hidden rounded-xl">
                  <Image
                    src={item.src}
                    alt={item.caption}
                    fill
                    sizes="(max-width: 640px) 100vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />
                  <span className="absolute bottom-4 left-4 right-4 text-xs font-medium text-white/90">
                    {item.caption}
                  </span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  )
}

import Image from 'next/image'
import Link from 'next/link'
import type { Metadata } from 'next'
import { regionSpots, site, contact } from '@/lib/content'
import { SectionHeading } from '@/components/section-heading'
import { Reveal } from '@/components/reveal'
import { MapPin, Clock, ArrowRight, Car, Plane } from 'lucide-react'

export const metadata: Metadata = {
  title: 'A Região de Carangola, Serra do Brigadeiro & Caparaó',
  description: `Descubra os atrativos turísticos de Carangola e da Zona da Mata mineira: Parque Estadual da Serra do Brigadeiro, monumental Cachoeira de Tombos, cachoeiras cristalinas, rota do café especial e Parque Nacional do Caparaó.`,
}

export default function ARegiaoPage() {
  return (
    <main className="pt-24">
      {/* Hero */}
      <section className="relative flex min-h-[55vh] items-center overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/images/regiao.png"
            alt="Paisagem deslumbrante das montanhas da Serra do Brigadeiro e Zona da Mata em Carangola, MG"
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
            Zona da Mata Mineira
          </span>
          <h1 className="font-serif text-4xl font-medium leading-tight text-white sm:text-5xl lg:text-6xl max-w-2xl">
            Descubra Carangola e os encantos da serra.
          </h1>
          <p className="mt-5 max-w-xl text-white/85 text-base sm:text-lg leading-relaxed">
            O Hotel Fazenda Búfalos é o ponto de partida perfeito para explorar cachoeiras monumentais, trilhas em parques preservados e a premiada rota dos cafés de montanha.
          </p>
        </div>
      </section>

      {/* Introdução da Região */}
      <section className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-28">
        <div className="grid gap-16 lg:grid-cols-2 lg:items-center">
          <Reveal>
            <SectionHeading
              eyebrow="O Destino"
              title="Entre as montanhas e as águas mais puras de Minas."
            />
            <div className="mt-8 space-y-5 text-muted-foreground leading-relaxed text-base">
              <p>
                Carangola está cravada em uma das regiões mais cênicas e preservadas de Minas Gerais: a Zona da Mata, aos pés do <strong>Parque Estadual da Serra do Brigadeiro</strong> e a curta distância do imponente maciço do <strong>Caparaó</strong>. A cidade destaca-se pelo clima ameno de montanha, pelo relevo recortado em mares de morros e pela riqueza de suas bacias hidrográficas.
              </p>
              <p>
                A região é famosa mundialmente pela produção dos <strong>Cafés Especiais das Matas de Minas</strong> — grãos 100% arábica cultivados artesanalmente em altas altitudes —, por suas cachoeiras caudalosas com poços de água cristalina e pela hospitalidade histórica do povo mineiro.
              </p>
              <p>
                Hospedar-se no Hotel Fazenda Búfalos permite combinar o repouso absoluto no campo com passeios revigorantes por trilhas ecológicas, mirantes de tirar o fôlego e visitas a propriedades rurais históricas.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/reservas"
                className="inline-flex items-center gap-2 rounded-sm bg-primary px-8 py-4 text-xs font-semibold uppercase tracking-[0.15em] text-primary-foreground transition-all hover:bg-primary/90"
              >
                Planejar minha viagem <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/experiencias"
                className="inline-flex items-center gap-2 rounded-sm border border-border px-8 py-4 text-xs font-semibold uppercase tracking-[0.15em] text-foreground transition-colors hover:border-accent hover:text-accent"
              >
                Ver experiências da fazenda
              </Link>
            </div>
          </Reveal>
          <Reveal delay={150}>
            <div className="relative aspect-[4/3] overflow-hidden rounded-xl shadow-xl">
              <Image
                src="/images/pordosol.png"
                alt="Pôr do sol dourado sobre o vale de montanhas em Carangola"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Pontos Turísticos da Região */}
      <section className="bg-secondary/30 py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <SectionHeading
            eyebrow="Roteiros & Atrativos"
            title="O que conhecer durante a sua estadia."
            description="Reunimos os principais pontos turísticos, cachoeiras e parques nas proximidades do hotel."
            className="mb-14"
          />
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {regionSpots.map((spot, i) => (
              <Reveal key={spot.name} delay={i * 70}>
                <article className="group flex flex-col overflow-hidden rounded-xl border border-border bg-card shadow-sm hover:shadow-xl transition-all duration-500">
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <Image
                      src={spot.image}
                      alt={spot.name}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-6 md:p-7">
                    <h3 className="font-serif text-2xl text-foreground group-hover:text-primary transition-colors">
                      {spot.name}
                    </h3>
                    <div className="mt-3 flex flex-wrap gap-4 text-xs font-medium text-muted-foreground">
                      <span className="flex items-center gap-1.5 text-accent">
                        <MapPin className="h-4 w-4 shrink-0" />
                        {spot.distance}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <Clock className="h-4 w-4 shrink-0 text-accent" />
                        {spot.time}
                      </span>
                    </div>
                    <p className="mt-4 text-sm leading-relaxed text-muted-foreground flex-1">
                      {spot.description}
                    </p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Como Chegar & Mapa */}
      <section className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-28">
        <div className="grid gap-16 lg:grid-cols-2 lg:items-start">
          <div>
            <SectionHeading
              eyebrow="Acesso & Localização"
              title="Seu caminho até o refúgio."
              description="A fazenda possui acesso fácil e seguro a partir das principais capitais e cidades de Minas e do Sudeste."
              className="mb-10"
            />
            <Reveal>
              <div className="space-y-6">
                <div className="flex items-start gap-4 rounded-lg border border-border bg-card p-5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground text-base">Endereço Oficial</h3>
                    <p className="mt-1 text-sm text-muted-foreground">
                      {contact.address}
                    </p>
                    <p className="text-xs text-accent font-medium mt-1">Carangola — Minas Gerais · CEP 36800-000</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 rounded-lg border border-border bg-card p-5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <Car className="h-5 w-5" />
                  </div>
                  <div className="space-y-2 text-sm text-muted-foreground">
                    <h3 className="font-semibold text-foreground text-base">De Carro</h3>
                    <p>
                      <strong>De Belo Horizonte (~360 km · aprox. 5h):</strong> Acesso pela BR-040 até Barbacena ou pela BR-262 / MG-111 via Manhuaçu e Espera Feliz até Carangola.
                    </p>
                    <p>
                      <strong>Do Rio de Janeiro (~320 km · aprox. 4h30):</strong> Pela BR-040 / BR-116 sentido Muriaé, seguindo pela BR-482 direto a Carangola.
                    </p>
                    <p>
                      <strong>De Juiz de Fora (~180 km · aprox. 2h45):</strong> Pela BR-267 e BR-116 até o entroncamento para a BR-482.
                    </p>
                    <p>
                      <strong>De Vitória (~270 km · aprox. 4h15):</strong> Pela BR-262 até Manhuaçu e MG-111 sentido Carangola.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 rounded-lg border border-border bg-card p-5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <Plane className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground text-base">Aeroportos Próximos</h3>
                    <p className="mt-1 text-sm text-muted-foreground leading-relaxed">
                      Aeroporto Regional da Zona da Mata (IZA - Juiz de Fora) a 190 km, Aeroporto de Vitória (VIX) a 270 km ou Aeroporto Internacional de Confins (CNF - Belo Horizonte).
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>

            <Reveal delay={100}>
              <div className="mt-8 flex flex-wrap gap-4">
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent('Hotel Fazenda Búfalos Carangola MG')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-sm bg-primary px-8 py-4 text-xs font-semibold uppercase tracking-[0.15em] text-primary-foreground transition-all hover:bg-primary/90"
                >
                  Abrir no Google Maps <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href={`https://waze.com/ul?q=${encodeURIComponent('Carangola Minas Gerais')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-sm border border-border px-8 py-4 text-xs font-semibold uppercase tracking-[0.15em] text-foreground transition-colors hover:border-accent hover:text-accent"
                >
                  Abrir no Waze
                </a>
              </div>
            </Reveal>
          </div>

          {/* Mapa embed */}
          <Reveal delay={150}>
            <div className="overflow-hidden rounded-2xl border border-border shadow-xl aspect-[4/3] relative bg-muted">
              <iframe
                title="Localização Hotel Fazenda Búfalos — Carangola MG"
                src="https://www.google.com/maps?q=Carangola,+Minas+Gerais&output=embed"
                className="absolute inset-0 h-full w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  )
}

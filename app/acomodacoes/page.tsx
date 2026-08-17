import type { Metadata } from 'next'
import Image from 'next/image'
import { accommodations, site } from '@/lib/content'
import { AccommodationCard } from '@/components/accommodation-card'
import { SectionHeading } from '@/components/section-heading'
import { Reveal } from '@/components/reveal'
import { BookingBar } from '@/components/booking-bar'

export const metadata: Metadata = {
  title: 'Acomodações & Suítes de Charme',
  description: `Conheça as suítes e chalés rústicos de alto padrão do ${site.name}. Ambientes exclusivos com vista panorâmica para a serra, banheiras de imersão, lareiras e café da manhã da roça em Carangola, MG.`,
}

export default function AcomodacoesPage() {
  return (
    <main className="pt-24">
      {/* Hero */}
      <section className="relative flex min-h-[50vh] items-center overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/images/quarto-1.png"
            alt="Suíte de alto padrão com vista para a natureza no Hotel Fazenda Búfalos em Carangola"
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
            Hospedagem de Alto Padrão
          </span>
          <h1 className="font-serif text-4xl font-medium leading-tight text-white sm:text-5xl lg:text-6xl max-w-2xl">
            Seu refúgio de conforto em meio à natureza.
          </h1>
          <p className="mt-5 max-w-xl text-white/85 text-base sm:text-lg leading-relaxed">
            Acomodações pensadas para quem valoriza silêncio, privacidade, materiais nobres e a atmosfera acolhedora do campo mineiro.
          </p>
        </div>
      </section>

      {/* Booking bar */}
      <div className="relative z-10 mx-auto -mt-8 max-w-7xl px-5 md:px-8">
        <BookingBar floating />
      </div>

      {/* Listagem de Acomodações */}
      <section className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-28">
        <SectionHeading
          eyebrow="Nossos Quartos & Chalés"
          title="Escolha o espaço ideal para os seus dias de descanso."
          description="Do romantismo das suítes de casal com banheira à amplitude dos chalés familiares com varanda e lareira."
          className="mb-14"
        />
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {accommodations.map((item, i) => (
            <Reveal key={item.slug} delay={i * 80}>
              <AccommodationCard item={item} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* Diferenciais das Acomodações */}
      <section className="bg-secondary/30 py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <SectionHeading
            eyebrow="Comodidades Inclusas"
            title="Conforto impecável em cada detalhe da sua estadia."
            align="center"
            className="mb-12"
          />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: '☕',
                title: 'Café da Manhã da Fazenda',
                text: 'Farto banquete matinal incluso com queijos de búfala frescos, pão de queijo da roça e café especial coado na hora.',
              },
              {
                icon: '🛎️',
                title: 'Recepção 24h & Concierge',
                text: 'Atendimento atencioso e personalizado para apoiar seu roteiro, reservas de passeios e pedidos especiais.',
              },
              {
                icon: '🚗',
                title: 'Estacionamento Privativo',
                text: 'Estacionamento seguro e gratuito na fazenda, com vagas ao lado dos chalés e facilidade de embarque e desembarque.',
              },
              {
                icon: '📶',
                title: 'Wi-Fi Starlink de Alta Velocidade',
                text: 'Internet via satélite ultrarrápida e estável em todos os quartos e áreas sociais da fazenda.',
              },
            ].map((d, i) => (
              <Reveal key={i} delay={i * 70}>
                <div className="rounded-xl border border-border bg-card p-6 text-center hover:shadow-md transition-shadow flex flex-col items-center">
                  <span className="text-3xl mb-3" aria-hidden="true">{d.icon}</span>
                  <h3 className="font-serif text-lg text-foreground font-medium">{d.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground flex-1">{d.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}

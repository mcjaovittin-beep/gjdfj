import { notFound } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import type { Metadata } from 'next'
import { accommodations, contact } from '@/lib/content'
import { Reveal } from '@/components/reveal'
import { Users, Bed, Bath, Eye, Check, ArrowLeft, ArrowRight } from 'lucide-react'

type Params = { slug: string }

export async function generateStaticParams() {
  return accommodations.map((a) => ({ slug: a.slug }))
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params
  const acc = accommodations.find((a) => a.slug === slug)
  if (!acc) return {}
  return {
    title: acc.name,
    description: acc.short,
  }
}

export default async function AcomodacaoPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params
  const acc = accommodations.find((a) => a.slug === slug)
  if (!acc) notFound()

  const waMsg = encodeURIComponent(
    `Olá! Tenho interesse na ${acc.name} do Hotel Fazenda Búfalos. Podem me informar disponibilidade e valores?`,
  )
  const waHref = `https://wa.me/${contact.whatsapp}?text=${waMsg}`

  return (
    <main className="pt-24">
      {/* Back link */}
      <div className="mx-auto max-w-7xl px-5 py-4 md:px-8">
        <Link
          href="/acomodacoes"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          Todas as acomodações
        </Link>
      </div>

      {/* Galeria de fotos */}
      <section className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="grid gap-3 md:grid-cols-3 md:grid-rows-2">
          {acc.images.map((src, i) => (
            <div
              key={i}
              className={`relative overflow-hidden rounded-lg ${
                i === 0 ? 'md:col-span-2 md:row-span-2 aspect-[4/3]' : 'aspect-square'
              }`}
            >
              <Image
                src={src}
                alt={`${acc.name} — foto ${i + 1}`}
                fill
                sizes={i === 0 ? '(max-width: 768px) 100vw, 66vw' : '(max-width: 768px) 100vw, 33vw'}
                className="object-cover transition-transform duration-700 hover:scale-105"
                priority={i === 0}
              />
            </div>
          ))}
        </div>
      </section>

      {/* Conteúdo */}
      <section className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-20">
        <div className="grid gap-16 lg:grid-cols-3">
          {/* Descrição */}
          <div className="lg:col-span-2">
            <Reveal>
              <h1 className="font-serif text-4xl font-medium text-foreground sm:text-5xl">{acc.name}</h1>
              <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{acc.short}</p>
            </Reveal>

            {/* Specs */}
            <Reveal delay={80}>
              <ul className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
                {[
                  { icon: <Users className="h-5 w-5 text-accent" />, label: 'Capacidade', value: acc.capacity },
                  { icon: <Bed className="h-5 w-5 text-accent" />, label: 'Camas', value: acc.beds },
                  { icon: <Bath className="h-5 w-5 text-accent" />, label: 'Banheiro', value: acc.bathroom },
                  { icon: <Eye className="h-5 w-5 text-accent" />, label: 'Vista', value: acc.view },
                ].map((s, i) => (
                  <li key={i} className="flex flex-col gap-2 rounded-lg border border-border bg-card p-4">
                    {s.icon}
                    <span className="text-[0.65rem] font-semibold uppercase tracking-[0.15em] text-muted-foreground">{s.label}</span>
                    <span className="text-sm font-medium text-foreground">{s.value}</span>
                  </li>
                ))}
              </ul>
            </Reveal>

            {/* Descrição completa */}
            <Reveal delay={150}>
              <div className="mt-10">
                <h2 className="font-serif text-2xl text-foreground">Sobre a acomodação</h2>
                <p className="mt-4 leading-relaxed text-muted-foreground">{acc.description}</p>
              </div>
            </Reveal>

            {/* Comodidades */}
            <Reveal delay={200}>
              <div className="mt-10">
                <h2 className="font-serif text-2xl text-foreground">Comodidades</h2>
                <ul className="mt-5 grid grid-cols-2 gap-3">
                  {acc.amenities.map((a, i) => (
                    <li key={i} className="flex items-center gap-3 text-sm text-foreground/80">
                      <Check className="h-4 w-4 shrink-0 text-accent" />
                      {a}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            {/* Regras */}
            <Reveal delay={250}>
              <div className="mt-10">
                <h2 className="font-serif text-2xl text-foreground">Regras e informações</h2>
                <ul className="mt-5 space-y-3">
                  {acc.rules.map((r, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm text-muted-foreground">
                      <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                      {r}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>

          {/* Sidebar de reserva */}
          <Reveal delay={100}>
            <aside className="sticky top-28 rounded-xl border border-border bg-card p-7 shadow-lg">
              <p className="font-serif text-2xl text-foreground">{acc.price}</p>
              <p className="mt-1 text-xs text-muted-foreground">por noite · café da manhã incluso</p>

              <Link
                href={`/reservas?type=${encodeURIComponent(acc.name)}`}
                className="mt-6 flex w-full items-center justify-center gap-2 rounded-sm bg-primary px-6 py-4 text-xs font-semibold uppercase tracking-[0.15em] text-primary-foreground transition-colors hover:bg-primary/90"
              >
                Reservar esta acomodação
                <ArrowRight className="h-4 w-4" />
              </Link>

              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 flex w-full items-center justify-center gap-2 rounded-sm border border-border bg-background px-6 py-4 text-xs font-semibold uppercase tracking-[0.15em] text-foreground transition-colors hover:border-accent hover:text-accent"
              >
                Consultar pelo WhatsApp
              </a>

              <div className="mt-6 border-t border-border pt-5 space-y-3">
                {[
                  { label: 'Check-in', value: 'A partir das 14h' },
                  { label: 'Check-out', value: 'Até as 12h' },
                  { label: 'Cancelamento', value: 'Consulte nossa política' },
                ].map((info) => (
                  <div key={info.label} className="flex justify-between text-sm">
                    <span className="text-muted-foreground">{info.label}</span>
                    <span className="font-medium text-foreground">{info.value}</span>
                  </div>
                ))}
              </div>
            </aside>
          </Reveal>
        </div>
      </section>

      {/* Outras acomodações */}
      <section className="bg-secondary/30 py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <h2 className="font-serif text-2xl text-foreground mb-8">Outras acomodações</h2>
          <div className="grid gap-6 md:grid-cols-2">
            {accommodations
              .filter((a) => a.slug !== acc.slug)
              .slice(0, 2)
              .map((other, i) => (
                <Reveal key={other.slug} delay={i * 80}>
                  <Link
                    href={`/acomodacoes/${other.slug}`}
                    className="group flex gap-5 overflow-hidden rounded-lg border border-border bg-card p-4 transition-shadow hover:shadow-md"
                  >
                    <div className="relative h-24 w-28 shrink-0 overflow-hidden rounded-md">
                      <Image
                        src={other.images[0]}
                        alt={other.name}
                        fill
                        sizes="112px"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div>
                      <h3 className="font-serif text-lg text-foreground">{other.name}</h3>
                      <p className="mt-1 text-sm text-muted-foreground line-clamp-2">{other.short}</p>
                      <p className="mt-2 text-xs font-semibold uppercase tracking-[0.12em] text-primary">
                        {other.price}
                      </p>
                    </div>
                  </Link>
                </Reveal>
              ))}
          </div>
        </div>
      </section>
    </main>
  )
}

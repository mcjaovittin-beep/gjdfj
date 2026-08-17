import { Suspense } from 'react'
import type { Metadata } from 'next'
import { site } from '@/lib/content'
import { BookingPageClient } from './booking-form'

export const metadata: Metadata = {
  title: 'Reservas',
  description: `Faça sua reserva no ${site.name} em Carangola, Minas Gerais. Escolha as datas, acomodação e finalize com facilidade.`,
}

export default function ReservasPage() {
  return (
    <main className="pt-24">
      {/* Header */}
      <section className="bg-secondary/30 py-14 md:py-16">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <span className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.3em] text-accent mb-4">
            <span className="h-px w-8 bg-accent" />
            Reservas
          </span>
          <h1 className="font-serif text-4xl font-medium text-foreground sm:text-5xl">
            Reserve sua estadia.
          </h1>
          <p className="mt-4 max-w-xl text-muted-foreground leading-relaxed">
            Preencha o formulário abaixo e nossa equipe confirmará a disponibilidade em até 24h. Sem complicações.
          </p>
        </div>
      </section>

      {/* Formulário */}
      <section className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-20">
        <Suspense fallback={<div className="h-96 animate-pulse rounded-xl bg-muted" />}>
          <BookingPageClient />
        </Suspense>
      </section>
    </main>
  )
}

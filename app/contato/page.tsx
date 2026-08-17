import type { Metadata } from 'next'
import { site } from '@/lib/content'
import { ContactPageClient } from './contact-form'

export const metadata: Metadata = {
  title: 'Contato',
  description: `Entre em contato com o ${site.name}. WhatsApp, telefone, e-mail, formulário de contato e localização em Carangola, Minas Gerais.`,
}

export default function ContatoPage() {
  return (
    <main className="pt-24">
      {/* Header */}
      <section className="bg-secondary/30 py-14 md:py-16">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <span className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.3em] text-accent mb-4">
            <span className="h-px w-8 bg-accent" />
            Contato
          </span>
          <h1 className="font-serif text-4xl font-medium text-foreground sm:text-5xl">
            Estamos à sua disposição.
          </h1>
          <p className="mt-4 max-w-xl text-muted-foreground leading-relaxed">
            Tire suas dúvidas, solicite informações ou inicie o planejamento da sua estadia. Respondemos com o carinho mineiro que nos define.
          </p>
        </div>
      </section>

      {/* Conteúdo */}
      <section className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-20">
        <ContactPageClient />
      </section>
    </main>
  )
}

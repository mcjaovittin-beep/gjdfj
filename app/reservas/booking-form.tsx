'use client'

import { useActionState, useEffect, useRef } from 'react'
import { useSearchParams } from 'next/navigation'
import Link from 'next/link'
import { ArrowRight, Check } from 'lucide-react'
import { accommodations, contact } from '@/lib/content'
import { sendBookingForm, type BookingFormState } from '@/app/actions'
import { Reveal } from '@/components/reveal'
import { cn } from '@/lib/utils'

const today = new Date().toISOString().split('T')[0]
const initialState: BookingFormState = { status: 'idle', message: '' }

export function BookingPageClient() {
  const searchParams = useSearchParams()
  const [state, action, isPending] = useActionState(sendBookingForm, initialState)
  const formRef = useRef<HTMLFormElement>(null)

  const defaultCheckin = searchParams.get('checkin') ?? ''
  const defaultCheckout = searchParams.get('checkout') ?? ''
  const defaultGuests = searchParams.get('guests') ?? '2'
  const defaultType = searchParams.get('type') ?? ''

  useEffect(() => {
    if (state.status === 'success') {
      formRef.current?.reset()
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }, [state.status])

  if (state.status === 'success') {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center text-center px-5">
        <div className="flex h-20 w-20 items-center justify-center rounded-full bg-primary/10">
          <Check className="h-10 w-10 text-primary" />
        </div>
        <h2 className="mt-8 font-serif text-3xl text-foreground">Solicitação enviada!</h2>
        <p className="mt-4 max-w-md text-muted-foreground leading-relaxed">{state.message}</p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link
            href="/"
            className="rounded-sm border border-border px-8 py-3.5 text-xs font-semibold uppercase tracking-[0.15em] text-foreground transition-colors hover:bg-muted"
          >
            Voltar ao início
          </Link>
          <Link
            href="/acomodacoes"
            className="rounded-sm bg-primary px-8 py-3.5 text-xs font-semibold uppercase tracking-[0.15em] text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Ver acomodações
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="grid gap-16 lg:grid-cols-3">
      {/* Formulário — 2/3 */}
      <div className="lg:col-span-2">
        <Reveal>
          <form ref={formRef} action={action} className="space-y-8">
            {/* Step 1: Dados da estadia */}
            <fieldset className="rounded-xl border border-border bg-card p-7">
              <legend className="flex items-center gap-3 px-2">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">1</span>
                <span className="font-serif text-xl text-foreground">Dados da estadia</span>
              </legend>
              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                <Field label="Check-in *" id="checkin" name="checkin" type="date" required min={today} defaultValue={defaultCheckin} />
                <Field label="Check-out *" id="checkout" name="checkout" type="date" required min={today} defaultValue={defaultCheckout} />
                <div>
                  <label htmlFor="guests" className={labelClass}>Hóspedes adultos *</label>
                  <select id="guests" name="guests" required defaultValue={defaultGuests} className={inputClass}>
                    {[1,2,3,4,5,6,7,8].map(n => (
                      <option key={n} value={n}>{n} {n === 1 ? 'hóspede' : 'hóspedes'}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="children" className={labelClass}>Crianças</label>
                  <select id="children" name="children" className={inputClass}>
                    {[0,1,2,3,4].map(n => (
                      <option key={n} value={n}>{n} {n === 1 ? 'criança' : 'crianças'}</option>
                    ))}
                  </select>
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="type" className={labelClass}>Tipo de acomodação</label>
                  <select id="type" name="type" defaultValue={defaultType} className={inputClass}>
                    <option value="">Sem preferência</option>
                    {accommodations.map(a => (
                      <option key={a.slug} value={a.name}>{a.name}</option>
                    ))}
                  </select>
                </div>
              </div>
            </fieldset>

            {/* Step 2: Dados do hóspede */}
            <fieldset className="rounded-xl border border-border bg-card p-7">
              <legend className="flex items-center gap-3 px-2">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">2</span>
                <span className="font-serif text-xl text-foreground">Seus dados</span>
              </legend>
              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                <Field label="Nome completo *" id="name" name="name" required placeholder="Seu nome" />
                <Field label="WhatsApp / Telefone *" id="phone" name="phone" required placeholder="(00) 00000-0000" />
                <Field label="E-mail" id="email" name="email" type="email" placeholder="seu@email.com" className="sm:col-span-2" />
              </div>
            </fieldset>

            {/* Step 3: Preferências */}
            <fieldset className="rounded-xl border border-border bg-card p-7">
              <legend className="flex items-center gap-3 px-2">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">3</span>
                <span className="font-serif text-xl text-foreground">Preferências e observações</span>
              </legend>
              <div className="mt-6 space-y-5">
                <div>
                  <label htmlFor="preferences" className={labelClass}>Preferências especiais</label>
                  <input
                    id="preferences"
                    name="preferences"
                    type="text"
                    placeholder="Ex: aniversário, lua de mel, necessidades especiais..."
                    className={inputClass}
                  />
                </div>
                <div>
                  <label htmlFor="notes" className={labelClass}>Observações</label>
                  <textarea
                    id="notes"
                    name="notes"
                    rows={4}
                    placeholder="Alguma informação adicional que possa ajudar no planejamento da sua estadia?"
                    className={cn(inputClass, 'resize-none')}
                  />
                </div>
              </div>
            </fieldset>

            {state.status === 'error' && (
              <p className="rounded-sm bg-destructive/10 px-4 py-3 text-sm text-destructive">{state.message}</p>
            )}

            <button
              type="submit"
              disabled={isPending}
              className="flex w-full items-center justify-center gap-2 rounded-sm bg-primary px-8 py-5 text-xs font-semibold uppercase tracking-[0.18em] text-primary-foreground transition-all hover:bg-primary/90 disabled:opacity-60"
            >
              {isPending ? 'Enviando solicitação...' : 'Solicitar reserva'}
              {!isPending && <ArrowRight className="h-4 w-4" />}
            </button>

            <p className="text-center text-xs text-muted-foreground">
              Após o envio, nossa equipe confirmará a disponibilidade e retornará por WhatsApp ou e-mail em até 24h.
            </p>
          </form>
        </Reveal>
      </div>

      {/* Sidebar */}
      <Reveal delay={100}>
        <aside className="sticky top-28 space-y-6">
          <div className="rounded-xl border border-border bg-card p-6">
            <h3 className="font-serif text-xl text-foreground">Por que reservar direto?</h3>
            <ul className="mt-5 space-y-3">
              {[
                'Melhor tarifa garantida',
                'Atendimento personalizado',
                'Flexibilidade em pedidos especiais',
                'Comunicação direta com a equipe',
                'Sem intermediários',
              ].map((item) => (
                <li key={item} className="flex items-center gap-3 text-sm text-muted-foreground">
                  <Check className="h-4 w-4 shrink-0 text-accent" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl border border-border bg-card p-6">
            <h3 className="font-serif text-xl text-foreground">Informações úteis</h3>
            <ul className="mt-5 space-y-4 text-sm text-muted-foreground">
              {[
                { label: 'Check-in', value: 'A partir das 14h' },
                { label: 'Check-out', value: 'Até as 12h' },
                { label: 'Café da manhã', value: 'Incluso na diária' },
                { label: 'Estacionamento', value: 'Gratuito e privativo' },
                { label: 'Cancelamento', value: 'Flexível até 7 dias' },
                { label: 'Pagamento', value: 'PIX (-5%) ou até 6x no cartão' },
              ].map((info) => (
                <li key={info.label} className="flex items-center justify-between gap-4 border-b border-border pb-3 last:border-0 last:pb-0">
                  <span className="font-medium text-foreground">{info.label}</span>
                  <span>{info.value}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl bg-primary p-6 text-primary-foreground">
            <p className="font-serif text-lg">Prefere falar antes de reservar?</p>
            <p className="mt-2 text-sm text-primary-foreground/80 leading-relaxed">Nossa equipe está disponível para ajudar.</p>
            <a
              href={`https://wa.me/${contact.whatsapp}?text=${encodeURIComponent('Olá! Gostaria de fazer uma reserva no Hotel Fazenda Búfalos.')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 flex items-center justify-center gap-2 rounded-sm bg-[#25D366] px-5 py-3 text-xs font-semibold text-white transition-opacity hover:opacity-90"
            >
              Falar pelo WhatsApp
            </a>
          </div>
        </aside>
      </Reveal>
    </div>
  )
}

const labelClass = 'block text-xs font-semibold uppercase tracking-[0.12em] text-muted-foreground mb-2'
const inputClass = 'w-full rounded-sm border border-border bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:ring-1 focus:ring-primary'

function Field({
  label, id, name, type = 'text', required, placeholder, min, defaultValue, className,
}: {
  label: string; id: string; name: string; type?: string; required?: boolean
  placeholder?: string; min?: string; defaultValue?: string; className?: string
}) {
  return (
    <div className={className}>
      <label htmlFor={id} className={labelClass}>{label}</label>
      <input
        id={id} name={name} type={type} required={required}
        placeholder={placeholder} min={min} defaultValue={defaultValue}
        className={inputClass}
      />
    </div>
  )
}

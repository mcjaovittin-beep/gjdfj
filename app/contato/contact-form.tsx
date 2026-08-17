'use client'

import { useActionState, useEffect, useRef } from 'react'
import Link from 'next/link'
import { MapPin, Phone, Mail, Clock } from 'lucide-react'
import { contact } from '@/lib/content'
import { InstagramIcon } from '@/components/icons'
import { sendContactForm, type ContactFormState } from '@/app/actions'
import { Reveal } from '@/components/reveal'

const initialState: ContactFormState = { status: 'idle', message: '' }

export function ContactPageClient() {
  const [state, action, isPending] = useActionState(sendContactForm, initialState)
  const formRef = useRef<HTMLFormElement>(null)

  useEffect(() => {
    if (state.status === 'success') {
      formRef.current?.reset()
    }
  }, [state.status])

  const waMsg = encodeURIComponent('Olá! Gostaria de entrar em contato com o Hotel Fazenda Búfalos.')
  const waHref = `https://wa.me/${contact.whatsapp}?text=${waMsg}`

  return (
    <div className="grid gap-16 lg:grid-cols-2 lg:items-start">
      {/* Info de contato */}
      <Reveal>
        <div className="space-y-8">
          <div>
            <h2 className="font-serif text-3xl text-foreground">Fale com a gente.</h2>
            <p className="mt-3 text-muted-foreground leading-relaxed">
              Nossa equipe está à disposição para tirar dúvidas, ajudar no planejamento e garantir a melhor estadia possível.
            </p>
          </div>

          {/* Contatos */}
          <ul className="space-y-5">
            <li className="flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                <MapPin className="h-5 w-5" />
              </div>
              <div>
                <p className="font-semibold text-foreground">Endereço</p>
                <p className="mt-1 text-sm text-muted-foreground">{contact.address}</p>
                <p className="text-sm text-muted-foreground">{contact.cep}</p>
              </div>
            </li>
            <li className="flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                <Phone className="h-5 w-5" />
              </div>
              <div>
                <p className="font-semibold text-foreground">Telefone</p>
                <a href={`tel:${contact.phone}`} className="mt-1 text-sm text-muted-foreground hover:text-primary transition-colors">
                  {contact.phone}
                </a>
                <br />
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  WhatsApp: {contact.whatsappDisplay}
                </a>
              </div>
            </li>
            <li className="flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                <Mail className="h-5 w-5" />
              </div>
              <div>
                <p className="font-semibold text-foreground">E-mail</p>
                <a href={`mailto:${contact.email}`} className="mt-1 text-sm text-muted-foreground hover:text-primary transition-colors">
                  {contact.email}
                </a>
              </div>
            </li>
            <li className="flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                <Clock className="h-5 w-5" />
              </div>
              <div>
                <p className="font-semibold text-foreground">Atendimento</p>
                <p className="mt-1 text-sm text-muted-foreground">{contact.hours}</p>
              </div>
            </li>
            <li className="flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                <InstagramIcon className="h-5 w-5" />
              </div>
              <div>
                <p className="font-semibold text-foreground">Instagram</p>
                <a
                  href={contact.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  {contact.instagramHandle}
                </a>
              </div>
            </li>
          </ul>

          {/* Botão WhatsApp */}
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-3 rounded-sm bg-[#25D366] px-8 py-4 text-xs font-semibold uppercase tracking-[0.15em] text-white transition-opacity hover:opacity-90"
          >
            <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51l-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.887 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
            </svg>
            Falar pelo WhatsApp
          </a>

          {/* Mapa */}
          <div className="overflow-hidden rounded-xl border border-border aspect-video relative bg-muted">
            <iframe
              title="Mapa — Hotel Fazenda Búfalos, Carangola MG"
              src="https://www.google.com/maps?q=Carangola,+Minas+Gerais&output=embed"
              className="absolute inset-0 h-full w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </Reveal>

      {/* Formulário */}
      <Reveal delay={100}>
        <div className="rounded-xl border border-border bg-card p-8 shadow-sm">
          <h2 className="font-serif text-2xl text-foreground">Envie uma mensagem</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Respondemos em até 24h úteis.
          </p>

          {state.status === 'success' ? (
            <div className="mt-8 rounded-lg bg-primary/10 p-6 text-center">
              <p className="font-serif text-xl text-primary">✓ Mensagem enviada!</p>
              <p className="mt-2 text-sm text-muted-foreground">{state.message}</p>
              <button
                type="button"
                onClick={() => window.location.reload()}
                className="mt-4 text-xs font-semibold uppercase tracking-[0.12em] text-primary hover:underline"
              >
                Enviar outra mensagem
              </button>
            </div>
          ) : (
            <form ref={formRef} action={action} className="mt-6 space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <Field label="Nome *" id="name" name="name" required placeholder="Seu nome completo" />
                <Field label="WhatsApp" id="whatsapp" name="whatsapp" placeholder="(00) 00000-0000" />
              </div>
              <Field label="E-mail" id="email" name="email" type="email" placeholder="seu@email.com" />
              <Field label="Assunto" id="subject" name="subject" placeholder="Sobre o que você quer falar?" />
              <div>
                <label htmlFor="message" className="block text-xs font-semibold uppercase tracking-[0.12em] text-muted-foreground mb-2">
                  Mensagem *
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  placeholder="Escreva sua mensagem aqui..."
                  className="w-full rounded-sm border border-border bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:ring-1 focus:ring-primary resize-none"
                />
              </div>

              {state.status === 'error' && (
                <p className="text-sm text-destructive">{state.message}</p>
              )}

              <button
                type="submit"
                disabled={isPending}
                className="w-full rounded-sm bg-primary px-8 py-4 text-xs font-semibold uppercase tracking-[0.15em] text-primary-foreground transition-all hover:bg-primary/90 disabled:opacity-60"
              >
                {isPending ? 'Enviando...' : 'Enviar mensagem'}
              </button>
            </form>
          )}
        </div>
      </Reveal>
    </div>
  )
}

function Field({
  label, id, name, type = 'text', required, placeholder,
}: {
  label: string; id: string; name: string; type?: string; required?: boolean; placeholder?: string
}) {
  return (
    <div>
      <label htmlFor={id} className="block text-xs font-semibold uppercase tracking-[0.12em] text-muted-foreground mb-2">
        {label}
      </label>
      <input
        id={id}
        name={name}
        type={type}
        required={required}
        placeholder={placeholder}
        className="w-full rounded-sm border border-border bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:ring-1 focus:ring-primary"
      />
    </div>
  )
}

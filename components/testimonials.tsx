'use client'

import { useState } from 'react'
import { Star, ArrowLeft, ArrowRight, Quote } from 'lucide-react'
import { testimonials } from '@/lib/content'

export function Testimonials() {
  const [index, setIndex] = useState(0)

  if (testimonials.length === 0) {
    return (
      <div className="rounded-lg border border-dashed border-border bg-card p-10 text-center">
        <Quote className="mx-auto h-8 w-8 text-accent" />
        <p className="mt-4 font-serif text-xl text-foreground">
          Em breve, as histórias de quem viveu o Búfalos.
        </p>
        <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-muted-foreground">
          Esta área está pronta para receber avaliações reais dos hóspedes. Adicione os depoimentos
          verdadeiros no arquivo de conteúdo — nenhuma avaliação fictícia é exibida aqui.
        </p>
      </div>
    )
  }

  const t = testimonials[index]

  return (
    <div className="relative rounded-lg border border-border bg-card p-8 md:p-12">
      <Quote className="h-10 w-10 text-accent/40" />
      <blockquote className="mt-4 text-balance font-serif text-2xl leading-snug text-foreground md:text-3xl">
        {t.text}
      </blockquote>
      <div className="mt-8 flex items-center justify-between">
        <div>
          <p className="font-semibold text-foreground text-lg">{t.name}</p>
          <p className="text-xs text-accent font-medium">{t.city}</p>
          <p className="text-xs text-muted-foreground mt-0.5">{t.date}</p>
          <div className="mt-2 flex gap-0.5">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                className={`h-4 w-4 ${i < t.rating ? 'fill-accent text-accent' : 'text-border'}`}
              />
            ))}
          </div>
        </div>
        {testimonials.length > 1 && (
          <div className="flex gap-2">
            <button
              type="button"
              aria-label="Anterior"
              onClick={() => setIndex((i) => (i - 1 + testimonials.length) % testimonials.length)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border text-foreground transition-colors hover:bg-primary hover:text-primary-foreground"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              aria-label="Próximo"
              onClick={() => setIndex((i) => (i + 1) % testimonials.length)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border text-foreground transition-colors hover:bg-primary hover:text-primary-foreground"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

'use client'

import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { faq } from '@/lib/content'
import { SectionHeading } from '@/components/section-heading'
import { Reveal } from '@/components/reveal'
import { cn } from '@/lib/utils'

export function FaqSection() {
  const [activeCategory, setActiveCategory] = useState(0)
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  const current = faq[activeCategory]

  return (
    <section className="bg-secondary/30 py-20 md:py-28">
      <div className="mx-auto max-w-4xl px-5 md:px-8">
        <SectionHeading
          eyebrow="FAQ"
          title="Perguntas frequentes"
          description="Respondemos as dúvidas mais comuns para que você possa planejar sua estadia com tranquilidade."
          align="center"
          className="mb-12"
        />

        {/* Category tabs */}
        <Reveal>
          <div className="mb-8 flex flex-wrap justify-center gap-2">
            {faq.map((cat, i) => (
              <button
                key={cat.category}
                type="button"
                onClick={() => { setActiveCategory(i); setOpenIndex(null) }}
                className={cn(
                  'rounded-full border px-5 py-2 text-xs font-semibold uppercase tracking-[0.12em] transition-all duration-300',
                  activeCategory === i
                    ? 'border-primary bg-primary text-primary-foreground'
                    : 'border-border bg-card text-foreground/70 hover:border-accent hover:text-accent',
                )}
              >
                {cat.category}
              </button>
            ))}
          </div>
        </Reveal>

        {/* Accordion */}
        <Reveal>
          <div className="divide-y divide-border rounded-lg border border-border bg-card overflow-hidden">
            {current.items.map((item, i) => {
              const isOpen = openIndex === i
              return (
                <div key={i}>
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : i)}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left transition-colors hover:bg-muted/50"
                    aria-expanded={isOpen}
                  >
                    <span className="font-serif text-lg text-foreground leading-snug">{item.q}</span>
                    <ChevronDown
                      className={cn(
                        'h-5 w-5 shrink-0 text-accent transition-transform duration-300',
                        isOpen && 'rotate-180',
                      )}
                    />
                  </button>
                  <div
                    className={cn(
                      'overflow-hidden transition-all duration-500',
                      isOpen ? 'max-h-96' : 'max-h-0',
                    )}
                  >
                    <p className="px-6 pb-6 text-sm leading-relaxed text-muted-foreground">{item.a}</p>
                  </div>
                </div>
              )
            })}
          </div>
        </Reveal>
      </div>
    </section>
  )
}

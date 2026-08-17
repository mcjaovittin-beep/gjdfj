'use client'

import { useState } from 'react'
import { Check } from 'lucide-react'

export function NewsletterForm() {
  const [done, setDone] = useState(false)

  if (done) {
    return (
      <p className="mt-4 flex items-center gap-2 text-sm text-accent">
        <Check className="h-4 w-4" />
        Obrigado! Em breve você receberá nossas novidades.
      </p>
    )
  }

  return (
    <form
      className="mt-4 flex flex-col gap-3"
      onSubmit={(e) => {
        e.preventDefault()
        setDone(true)
      }}
    >
      <input
        type="email"
        required
        placeholder="Seu melhor e-mail"
        aria-label="Seu melhor e-mail"
        className="rounded-sm border border-primary-foreground/20 bg-primary-foreground/5 px-4 py-3 text-sm text-primary-foreground placeholder:text-primary-foreground/40 focus:border-accent focus:outline-none"
      />
      <button
        type="submit"
        className="rounded-sm bg-accent px-4 py-3 text-xs font-semibold uppercase tracking-[0.15em] text-accent-foreground transition-opacity hover:opacity-90"
      >
        Quero receber
      </button>
    </form>
  )
}

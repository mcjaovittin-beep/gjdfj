'use client'

import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { Calendar, Users, Bed, ArrowRight } from 'lucide-react'
import { accommodations } from '@/lib/content'
import { cn } from '@/lib/utils'

const today = new Date().toISOString().split('T')[0]

export function BookingBar({ floating = false }: { floating?: boolean }) {
  const router = useRouter()
  const [checkin, setCheckin] = useState('')
  const [checkout, setCheckout] = useState('')
  const [guests, setGuests] = useState('2')
  const [rooms, setRooms] = useState('1')
  const [type, setType] = useState('')

  function submit(e: React.FormEvent) {
    e.preventDefault()
    const params = new URLSearchParams()
    if (checkin) params.set('checkin', checkin)
    if (checkout) params.set('checkout', checkout)
    if (guests) params.set('guests', guests)
    if (rooms) params.set('rooms', rooms)
    if (type) params.set('type', type)
    router.push(`/reservas?${params.toString()}`)
  }

  return (
    <form
      onSubmit={submit}
      className={cn(
        'grid grid-cols-1 gap-4 rounded-lg border border-border bg-card p-5 shadow-lg sm:grid-cols-2 lg:grid-cols-6 lg:items-end',
        floating && 'shadow-2xl',
      )}
    >
      <Field label="Check-in" icon={<Calendar className="h-4 w-4" />}>
        <input
          type="date"
          min={today}
          value={checkin}
          onChange={(e) => setCheckin(e.target.value)}
          className="w-full bg-transparent text-sm text-foreground focus:outline-none"
        />
      </Field>
      <Field label="Check-out" icon={<Calendar className="h-4 w-4" />}>
        <input
          type="date"
          min={checkin || today}
          value={checkout}
          onChange={(e) => setCheckout(e.target.value)}
          className="w-full bg-transparent text-sm text-foreground focus:outline-none"
        />
      </Field>
      <Field label="Hóspedes" icon={<Users className="h-4 w-4" />}>
        <select
          value={guests}
          onChange={(e) => setGuests(e.target.value)}
          className="w-full bg-transparent text-sm text-foreground focus:outline-none"
        >
          {[1, 2, 3, 4, 5, 6].map((n) => (
            <option key={n} value={n}>
              {n} {n === 1 ? 'hóspede' : 'hóspedes'}
            </option>
          ))}
        </select>
      </Field>
      <Field label="Quartos" icon={<Bed className="h-4 w-4" />}>
        <select
          value={rooms}
          onChange={(e) => setRooms(e.target.value)}
          className="w-full bg-transparent text-sm text-foreground focus:outline-none"
        >
          {[1, 2, 3, 4].map((n) => (
            <option key={n} value={n}>
              {n} {n === 1 ? 'quarto' : 'quartos'}
            </option>
          ))}
        </select>
      </Field>
      <Field label="Acomodação" icon={<Bed className="h-4 w-4" />}>
        <select
          value={type}
          onChange={(e) => setType(e.target.value)}
          className="w-full bg-transparent text-sm text-foreground focus:outline-none"
        >
          <option value="">Qualquer</option>
          {accommodations.map((a) => (
            <option key={a.slug} value={a.name}>
              {a.name}
            </option>
          ))}
        </select>
      </Field>
      <button
        type="submit"
        className="flex h-[52px] items-center justify-center gap-2 rounded-sm bg-primary px-6 text-xs font-semibold uppercase tracking-[0.15em] text-primary-foreground transition-colors hover:bg-primary/90"
      >
        Ver disponibilidade
        <ArrowRight className="h-4 w-4" />
      </button>
    </form>
  )
}

function Field({
  label,
  icon,
  children,
}: {
  label: string
  icon: React.ReactNode
  children: React.ReactNode
}) {
  return (
    <label className="flex flex-col gap-1.5">
      <span className="text-[0.7rem] font-semibold uppercase tracking-[0.12em] text-muted-foreground">
        {label}
      </span>
      <span className="flex items-center gap-2 rounded-sm border border-border bg-background px-3 py-3 text-accent">
        {icon}
        {children}
      </span>
    </label>
  )
}

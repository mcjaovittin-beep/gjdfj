import Image from 'next/image'
import Link from 'next/link'
import { Users, Bed, Bath, Eye, ArrowRight } from 'lucide-react'
import type { Accommodation } from '@/lib/content'

export function AccommodationCard({ item }: { item: Accommodation }) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-lg border border-border bg-card transition-shadow duration-500 hover:shadow-xl">
      <Link href={`/acomodacoes/${item.slug}`} className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={item.images[0] || '/placeholder.svg'}
          alt={item.name}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
        <span className="absolute right-4 top-4 rounded-sm bg-background/90 px-3 py-1 text-xs font-medium text-foreground backdrop-blur-sm">
          {item.price}
        </span>
      </Link>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-serif text-2xl text-foreground">{item.name}</h3>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.short}</p>

        <ul className="mt-5 grid grid-cols-2 gap-3 text-sm text-foreground/80">
          <li className="flex items-center gap-2">
            <Users className="h-4 w-4 text-accent" />
            {item.capacity}
          </li>
          <li className="flex items-center gap-2">
            <Bed className="h-4 w-4 text-accent" />
            {item.beds}
          </li>
          <li className="flex items-center gap-2">
            <Bath className="h-4 w-4 text-accent" />
            {item.bathroom}
          </li>
          <li className="flex items-center gap-2">
            <Eye className="h-4 w-4 text-accent" />
            {item.view}
          </li>
        </ul>

        <Link
          href={`/acomodacoes/${item.slug}`}
          className="mt-6 inline-flex items-center gap-2 self-start border-b border-accent pb-1 text-xs font-semibold uppercase tracking-[0.15em] text-primary transition-colors hover:text-accent"
        >
          Conhecer acomodação
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </article>
  )
}

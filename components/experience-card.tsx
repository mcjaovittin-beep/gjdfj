import Image from 'next/image'
import type { Experience } from '@/lib/content'
import { experienceIcons } from '@/components/icons'

export function ExperienceCard({ item }: { item: Experience }) {
  const Icon = experienceIcons[item.icon]
  return (
    <article className="group relative flex min-h-[22rem] flex-col justify-end overflow-hidden rounded-lg">
      <Image
        src={item.image || '/placeholder.svg'}
        alt={item.title}
        fill
        sizes="(max-width: 768px) 100vw, 33vw"
        className="object-cover transition-transform duration-700 group-hover:scale-110"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent transition-opacity duration-500 group-hover:from-black/90" />

      <div className="relative z-10 p-6 text-white">
        <span className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/30 bg-white/10 backdrop-blur-sm transition-colors duration-500 group-hover:border-accent group-hover:bg-accent group-hover:text-accent-foreground">
          <Icon className="h-5 w-5" />
        </span>
        <h3 className="font-serif text-2xl">{item.title}</h3>
        <p className="mt-1 max-h-0 overflow-hidden text-sm leading-relaxed text-white/80 opacity-0 transition-all duration-500 group-hover:max-h-24 group-hover:opacity-100">
          {item.description}
        </p>
        <p className="mt-1 text-sm text-white/70 transition-opacity duration-500 group-hover:opacity-0 group-hover:hidden">
          {item.short}
        </p>
      </div>
    </article>
  )
}

'use client'

import Image from 'next/image'
import { useEffect, useState } from 'react'
import { X, ArrowLeft, ArrowRight } from 'lucide-react'
import { galleryCategories, galleryImages, type GalleryImage } from '@/lib/content'
import { cn } from '@/lib/utils'

export function GalleryGrid({ withFilter = true }: { withFilter?: boolean }) {
  const [active, setActive] = useState<(typeof galleryCategories)[number]>('Todos')
  const [lightbox, setLightbox] = useState<number | null>(null)

  const filtered: GalleryImage[] =
    active === 'Todos' ? galleryImages : galleryImages.filter((g) => g.category === active)

  useEffect(() => {
    if (lightbox === null) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightbox(null)
      if (e.key === 'ArrowRight') setLightbox((i) => (i === null ? i : (i + 1) % filtered.length))
      if (e.key === 'ArrowLeft')
        setLightbox((i) => (i === null ? i : (i - 1 + filtered.length) % filtered.length))
    }
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [lightbox, filtered.length])

  return (
    <div>
      {withFilter && (
        <div className="mb-8 flex flex-wrap gap-2">
          {galleryCategories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActive(cat)}
              className={cn(
                'rounded-full border px-4 py-2 text-xs font-medium uppercase tracking-[0.1em] transition-colors',
                active === cat
                  ? 'border-primary bg-primary text-primary-foreground'
                  : 'border-border bg-card text-foreground/70 hover:border-accent hover:text-accent',
              )}
            >
              {cat}
            </button>
          ))}
        </div>
      )}

      <div className="columns-1 gap-4 sm:columns-2 lg:columns-3 [&>*]:mb-4">
        {filtered.map((img, i) => (
          <button
            key={img.src + i}
            type="button"
            onClick={() => setLightbox(i)}
            className={cn(
              'group relative block w-full overflow-hidden rounded-lg break-inside-avoid',
              img.span === 'tall' ? 'aspect-[3/4]' : img.span === 'wide' ? 'aspect-[16/10]' : 'aspect-square',
            )}
          >
            <Image
              src={img.src || '/placeholder.svg'}
              alt={img.alt}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-black/0 transition-colors duration-500 group-hover:bg-black/40" />
            <span className="absolute bottom-4 left-4 translate-y-2 text-xs font-semibold uppercase tracking-[0.2em] text-white opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
              {img.category}
            </span>
          </button>
        ))}
      </div>

      {lightbox !== null && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/95 p-4"
          onClick={() => setLightbox(null)}
        >
          <button
            type="button"
            aria-label="Fechar"
            className="absolute right-5 top-5 text-white/80 hover:text-white"
            onClick={() => setLightbox(null)}
          >
            <X className="h-7 w-7" />
          </button>
          <button
            type="button"
            aria-label="Anterior"
            className="absolute left-4 text-white/70 hover:text-white"
            onClick={(e) => {
              e.stopPropagation()
              setLightbox((i) => (i === null ? i : (i - 1 + filtered.length) % filtered.length))
            }}
          >
            <ArrowLeft className="h-8 w-8" />
          </button>
          <div
            className="relative h-[80vh] w-full max-w-5xl"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={filtered[lightbox].src || '/placeholder.svg'}
              alt={filtered[lightbox].alt}
              fill
              sizes="100vw"
              className="object-contain"
            />
            <p className="absolute -bottom-8 left-0 right-0 text-center text-sm text-white/70">
              {filtered[lightbox].alt}
            </p>
          </div>
          <button
            type="button"
            aria-label="Próxima"
            className="absolute right-4 text-white/70 hover:text-white"
            onClick={(e) => {
              e.stopPropagation()
              setLightbox((i) => (i === null ? i : (i + 1) % filtered.length))
            }}
          >
            <ArrowRight className="h-8 w-8" />
          </button>
        </div>
      )}
    </div>
  )
}

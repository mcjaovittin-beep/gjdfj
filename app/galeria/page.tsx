import type { Metadata } from 'next'
import { site } from '@/lib/content'
import { GalleryGrid } from '@/components/gallery-grid'
import { SectionHeading } from '@/components/section-heading'
import { Reveal } from '@/components/reveal'

export const metadata: Metadata = {
  title: 'Galeria',
  description: `Galeria de fotos do ${site.name}: hotel, natureza, gastronomia, acomodações, animais e experiências em Carangola, Minas Gerais.`,
}

export default function GaleriaPage() {
  return (
    <main className="pt-24">
      {/* Header da página */}
      <section className="mx-auto max-w-7xl px-5 py-14 md:px-8 md:py-16">
        <Reveal>
          <SectionHeading
            eyebrow="Galeria"
            title="Cada foto conta uma história."
            description="Imagens que capturam a essência do Hotel Fazenda Búfalos — a natureza, a hospitalidade e os momentos especiais vividos aqui."
            align="center"
          />
        </Reveal>
      </section>

      {/* Galeria imersiva */}
      <section className="mx-auto max-w-7xl px-5 pb-28 md:px-8">
        <GalleryGrid withFilter />
      </section>
    </main>
  )
}

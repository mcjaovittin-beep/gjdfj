import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Cormorant_Garamond, Jost } from 'next/font/google'
import { site } from '@/lib/content'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { WhatsappFloat } from '@/components/whatsapp-float'
import { HotelSchema } from '@/components/hotel-schema'
import './globals.css'

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-cormorant',
  display: 'swap',
})

const jost = Jost({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  variable: '--font-jost',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — Hotel Fazenda em Carangola, Minas Gerais`,
    template: `%s — ${site.name}`,
  },
  description: site.description,
  keywords: [
    'Hotel Fazenda em Carangola',
    'Hotel Fazenda Carangola MG',
    'Hotel em Carangola',
    'Hotel Fazenda em Minas Gerais',
    'Hospedagem em Carangola',
    'Hotel fazenda perto de Carangola',
  ],
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    url: site.url,
    siteName: site.name,
    title: `${site.name} — Onde a natureza encontra o conforto`,
    description: site.description,
    images: [{ url: '/images/hero.png', width: 1200, height: 630, alt: site.name }],
  },
  twitter: {
    card: 'summary_large_image',
    title: site.name,
    description: site.description,
    images: ['/images/hero.png'],
  },
  icons: {
    icon: '/logo.png',
    apple: '/logo.png',
  },
  generator: 'v0.app',
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#1f3a2b',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="pt-BR" className={`${cormorant.variable} ${jost.variable} bg-background`}>
      <head>
        <HotelSchema />
      </head>
      <body className="antialiased">
        <Header />
        {children}
        <Footer />
        <WhatsappFloat />
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}

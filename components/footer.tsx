import Image from 'next/image'
import Link from 'next/link'
import { MapPin, Phone, Mail } from 'lucide-react'
import { contact, nav, site } from '@/lib/content'
import { InstagramIcon } from '@/components/icons'
import { ReduceMotionToggle } from '@/components/reduce-motion-toggle'
import { NewsletterForm } from '@/components/newsletter-form'

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-primary text-primary-foreground">
      <div className="bg-grain pointer-events-none absolute inset-0 opacity-30" aria-hidden="true" />
      <div className="relative mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-20">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3.5">
              <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full border-2 border-accent/40 bg-white shadow-lg">
                <Image
                  src="/images/logo.png"
                  alt="Hotel Fazenda Búfalos"
                  fill
                  sizes="56px"
                  className="object-contain p-0.5"
                />
              </div>
              <span className="flex flex-col leading-tight">
                <span className="font-serif text-2xl font-medium">Hotel Fazenda</span>
                <span className="text-xs uppercase tracking-[0.3em] text-accent font-semibold">Búfalos</span>
              </span>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-primary-foreground/70">
              {site.city} — {site.state}
            </p>
            <p className="mt-2 max-w-xs text-sm leading-relaxed text-primary-foreground/60">
              {site.tagline}
            </p>
            <a
              href={contact.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 text-sm text-primary-foreground/80 transition-colors hover:text-accent"
            >
              <InstagramIcon className="h-5 w-5" />
              {contact.instagramHandle}
            </a>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">Navegação</h4>
            <ul className="mt-5 space-y-3">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-primary-foreground/70 transition-colors hover:text-primary-foreground"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contato */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">Contato</h4>
            <ul className="mt-5 space-y-4 text-sm text-primary-foreground/70">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                <span>
                  {contact.address}
                  <br />
                  {contact.cep}
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 shrink-0 text-accent" />
                <a href={`tel:${contact.phone}`} className="hover:text-primary-foreground">
                  {contact.phone}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 shrink-0 text-accent" />
                <a href={`mailto:${contact.email}`} className="hover:text-primary-foreground">
                  {contact.email}
                </a>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">Newsletter</h4>
            <p className="mt-5 text-sm leading-relaxed text-primary-foreground/70">
              Receba novidades e experiências do {site.name}.
            </p>
            <NewsletterForm />
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-primary-foreground/15 pt-6 text-xs text-primary-foreground/50 md:flex-row md:items-center md:justify-between">
          <p>
            © {new Date().getFullYear()} {site.name}. Todos os direitos reservados.
          </p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <ReduceMotionToggle />
            <Link href="/politica-de-privacidade" className="transition-colors hover:text-primary-foreground/80">
              Política de Privacidade
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}

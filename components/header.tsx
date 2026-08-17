'use client'

import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { nav, site } from '@/lib/content'
import { cn } from '@/lib/utils'

export function Header() {
  const pathname = usePathname()
  const isHome = pathname === '/'
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setOpen(false)
  }, [pathname])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  const solid = scrolled || !isHome
  const onDark = isHome && !scrolled

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-all duration-500',
        solid
          ? 'bg-background/92 shadow-[0_1px_0_0_var(--color-border)] backdrop-blur-md'
          : 'bg-gradient-to-b from-black/40 to-transparent',
      )}
    >
      <div
        className={cn(
          'mx-auto flex max-w-7xl items-center justify-between px-5 transition-all duration-500 md:px-8',
          solid ? 'h-16' : 'h-20 md:h-24',
        )}
      >
        <Link
          href="/"
          className={cn(
            'flex items-center gap-3 transition-colors group',
            onDark ? 'text-white' : 'text-foreground',
          )}
        >
          <div className="relative h-10 w-10 md:h-12 md:w-12 shrink-0 overflow-hidden rounded-full border border-white/30 bg-white shadow-md transition-transform duration-300 group-hover:scale-105">
            <Image
              src="/images/logo.png"
              alt="Hotel Fazenda Búfalos"
              fill
              sizes="48px"
              priority
              className="object-contain p-0.5"
            />
          </div>
          <span className="flex flex-col leading-none">
            <span className="font-serif text-lg md:text-xl font-semibold tracking-wide">Hotel Fazenda</span>
            <span
              className={cn(
                'text-[0.65rem] font-medium uppercase tracking-[0.32em]',
                onDark ? 'text-white/80' : 'text-accent',
              )}
            >
              Búfalos
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-7 lg:flex">
          {nav.map((item) => {
            const active = pathname === item.href
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'relative text-sm font-medium tracking-wide transition-colors',
                  onDark ? 'text-white/90 hover:text-white' : 'text-foreground/80 hover:text-primary',
                  active && (onDark ? 'text-white' : 'text-primary'),
                )}
              >
                {item.label}
                {active && (
                  <span
                    className={cn(
                      'absolute -bottom-1.5 left-0 h-px w-full',
                      onDark ? 'bg-white' : 'bg-accent',
                    )}
                  />
                )}
              </Link>
            )
          })}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="/reservas"
            className={cn(
              'hidden rounded-sm px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.15em] transition-all sm:inline-flex',
              onDark
                ? 'bg-white/95 text-primary hover:bg-white'
                : 'bg-primary text-primary-foreground hover:bg-primary/90',
            )}
          >
            Reserve agora
          </Link>
          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label="Abrir menu"
            className={cn(
              'inline-flex h-11 w-11 items-center justify-center rounded-sm transition-colors lg:hidden',
              onDark ? 'text-white hover:bg-white/10' : 'text-foreground hover:bg-muted',
            )}
          >
            <Menu className="h-6 w-6" />
          </button>
        </div>
      </div>

      {/* Mobile fullscreen menu */}
      <div
        className={cn(
          'fixed inset-0 z-50 flex flex-col bg-primary text-primary-foreground transition-all duration-500 lg:hidden',
          open ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0',
        )}
      >
        <div className="flex h-20 items-center justify-between px-5">
          <Link href="/" onClick={() => setOpen(false)} className="flex items-center gap-3">
            <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full border border-white/30 bg-white shadow-md">
              <Image
                src="/images/logo.png"
                alt="Hotel Fazenda Búfalos"
                fill
                sizes="40px"
                className="object-contain p-0.5"
              />
            </div>
            <span className="font-serif text-xl font-medium">{site.name}</span>
          </Link>
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Fechar menu"
            className="inline-flex h-11 w-11 items-center justify-center rounded-sm text-white hover:bg-white/10"
          >
            <X className="h-6 w-6" />
          </button>
        </div>
        <nav className="flex flex-1 flex-col justify-center gap-1 px-6">
          {nav.map((item, i) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                'border-b border-white/10 py-4 font-serif text-3xl transition-transform duration-500',
                open ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0',
              )}
              style={{ transitionDelay: open ? `${120 + i * 60}ms` : '0ms' }}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="px-6 pb-10">
          <Link
            href="/reservas"
            className="flex w-full items-center justify-center rounded-sm bg-accent px-6 py-4 text-sm font-semibold uppercase tracking-[0.15em] text-accent-foreground"
          >
            Reserve agora
          </Link>
        </div>
      </div>
    </header>
  )
}

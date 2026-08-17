import { cn } from '@/lib/utils'
import { Reveal } from '@/components/reveal'

type Props = {
  eyebrow?: string
  title: string
  description?: string
  align?: 'left' | 'center'
  tone?: 'default' | 'light'
  className?: string
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  tone = 'default',
  className,
}: Props) {
  return (
    <Reveal
      className={cn(
        'flex flex-col gap-4',
        align === 'center' && 'items-center text-center',
        className,
      )}
    >
      {eyebrow && (
        <span
          className={cn(
            'flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.3em]',
            tone === 'light' ? 'text-accent' : 'text-accent',
          )}
        >
          <span className="h-px w-8 bg-accent" />
          {eyebrow}
        </span>
      )}
      <h2
        className={cn(
          'max-w-3xl text-balance font-serif text-3xl leading-[1.1] md:text-4xl lg:text-5xl',
          tone === 'light' ? 'text-primary-foreground' : 'text-foreground',
        )}
      >
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            'max-w-2xl text-pretty text-base leading-relaxed md:text-lg',
            tone === 'light' ? 'text-primary-foreground/70' : 'text-muted-foreground',
          )}
        >
          {description}
        </p>
      )}
    </Reveal>
  )
}

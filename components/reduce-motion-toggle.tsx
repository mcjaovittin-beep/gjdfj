'use client'

import { useEffect, useState } from 'react'

export function ReduceMotionToggle() {
  const [reduced, setReduced] = useState(false)

  useEffect(() => {
    const stored = localStorage.getItem('reduce-motion') === 'true'
    setReduced(stored)
    document.documentElement.dataset.reduceMotion = stored ? 'true' : 'false'
  }, [])

  function toggle() {
    const next = !reduced
    setReduced(next)
    localStorage.setItem('reduce-motion', String(next))
    document.documentElement.dataset.reduceMotion = next ? 'true' : 'false'
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={reduced}
      className="inline-flex items-center gap-2 text-xs text-primary-foreground/60 transition-colors hover:text-primary-foreground/90"
    >
      <span
        className={`relative h-4 w-8 rounded-full transition-colors ${
          reduced ? 'bg-accent' : 'bg-primary-foreground/25'
        }`}
      >
        <span
          className={`absolute top-0.5 h-3 w-3 rounded-full bg-white transition-all ${
            reduced ? 'left-[18px]' : 'left-0.5'
          }`}
        />
      </span>
      Reduzir animações
    </button>
  )
}

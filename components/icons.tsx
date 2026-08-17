import {
  Leaf,
  PawPrint,
  Utensils,
  Moon,
  Users,
  Heart,
  Mountain,
  Sun,
  Flame,
  Fish,
  type LucideIcon,
} from 'lucide-react'
import type { Experience } from '@/lib/content'

export const experienceIcons: Record<Experience['icon'], LucideIcon> = {
  leaf: Leaf,
  paw: PawPrint,
  utensils: Utensils,
  moon: Moon,
  users: Users,
  heart: Heart,
  mountain: Mountain,
  sun: Sun,
  flame: Flame,
  fish: Fish,
  horse: PawPrint,
}

export function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  )
}

export function BuffaloMark({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 48 48"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M10 16c-3 0-5-2-6-5 4-1 7 0 9 2" />
      <path d="M38 16c3 0 5-2 6-5-4-1-7 0-9 2" />
      <path d="M14 15c2-2 5-3 10-3s8 1 10 3c2 2 3 5 3 9 0 6-5 11-13 11S11 30 11 24c0-4 1-7 3-9z" />
      <path d="M20 26c1 1 2 1.5 4 1.5s3-.5 4-1.5" />
      <circle cx="19" cy="21" r="1" fill="currentColor" stroke="none" />
      <circle cx="29" cy="21" r="1" fill="currentColor" stroke="none" />
    </svg>
  )
}

import { Hero } from '@/components/home/hero'
import { BookingBar } from '@/components/booking-bar'
import { Intro } from '@/components/home/intro'
import { ExperienceFilter } from '@/components/home/experience-filter'
import { AccommodationsPreview } from '@/components/home/accommodations-preview'
import { ExperiencesPreview } from '@/components/home/experiences-preview'
import { Gastronomy } from '@/components/home/gastronomy'
import { Region } from '@/components/home/region'
import { Testimonials } from '@/components/testimonials'
import { FaqSection } from '@/components/home/faq-section'
import { FinalCta } from '@/components/home/final-cta'

export default function HomePage() {
  return (
    <>
      <Hero />
      {/* Booking bar flutuante logo abaixo do hero */}
      <div className="relative z-10 mx-auto -mt-8 max-w-7xl px-5 md:px-8">
        <BookingBar floating />
      </div>
      <Intro />
      <ExperiencesPreview />
      <ExperienceFilter />
      <AccommodationsPreview />
      <Gastronomy />
      <Region />
      <Testimonials />
      <FaqSection />
      <FinalCta />
    </>
  )
}

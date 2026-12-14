import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react'
import Container from '@/components/ui/Container'
import SectionHeading from '@/components/ui/SectionHeading'
import { testimonials } from '@/data/team'

export default function Testimonials() {
  const [index, setIndex] = useState(0)
  const item = testimonials[index]

  const go = (dir: 1 | -1) => {
    setIndex((prev) => (prev + dir + testimonials.length) % testimonials.length)
  }

  return (
    <section className="bg-white py-24 sm:py-32">
      <Container>
        <SectionHeading align="center" eyebrow="Client Voices" title="Trusted by clients across the world" />

        <div className="relative mx-auto mt-14 max-w-3xl">
          <Quote className="mx-auto size-10 text-gold-500/40" />
          <div className="relative mt-6 min-h-[180px] text-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.4 }}
              >
                <p className="text-balance text-xl font-medium leading-relaxed text-navy-950 sm:text-2xl">
                  &ldquo;{item.quote}&rdquo;
                </p>
                <p className="mt-6 text-sm font-semibold text-navy-950">{item.name}</p>
                <p className="text-sm text-navy-900/50">{item.role}</p>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="mt-10 flex items-center justify-center gap-4">
            <button
              onClick={() => go(-1)}
              aria-label="Previous testimonial"
              className="flex size-11 items-center justify-center rounded-full border border-navy-900/15 text-navy-900 transition-colors hover:border-gold-500 hover:text-gold-600"
            >
              <ChevronLeft className="size-5" />
            </button>
            <div className="flex gap-2">
              {testimonials.map((t, i) => (
                <button
                  key={t.id}
                  onClick={() => setIndex(i)}
                  aria-label={`Go to testimonial ${i + 1}`}
                  className={`h-1.5 rounded-full transition-all ${i === index ? 'w-8 bg-gold-500' : 'w-1.5 bg-navy-900/15'}`}
                />
              ))}
            </div>
            <button
              onClick={() => go(1)}
              aria-label="Next testimonial"
              className="flex size-11 items-center justify-center rounded-full border border-navy-900/15 text-navy-900 transition-colors hover:border-gold-500 hover:text-gold-600"
            >
              <ChevronRight className="size-5" />
            </button>
          </div>
        </div>
      </Container>
    </section>
  )
}

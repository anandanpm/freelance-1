import { motion } from 'framer-motion'
import Container from '@/components/ui/Container'
import Button from '@/components/ui/Button'
import Reveal from '@/components/ui/Reveal'
import { fadeUp } from '@/lib/motion'

export default function CTASection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-navy-900 via-navy-950 to-navy-950 py-24">
      <motion.div
        aria-hidden
        animate={{ rotate: 360 }}
        transition={{ duration: 60, repeat: Infinity, ease: 'linear' }}
        className="pointer-events-none absolute -right-40 -top-40 size-[32rem] rounded-full border border-gold-400/10"
      />
      <motion.div
        aria-hidden
        animate={{ rotate: -360 }}
        transition={{ duration: 80, repeat: Infinity, ease: 'linear' }}
        className="pointer-events-none absolute -bottom-52 -left-32 size-[28rem] rounded-full border border-white/5"
      />

      <Container className="relative">
        <div className="flex flex-col items-center gap-8 text-center">
          <Reveal variants={fadeUp}>
            <h2 className="text-balance text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
              Let&apos;s build the track infrastructure of tomorrow, together
            </h2>
          </Reveal>
          <Reveal variants={fadeUp} delay={0.1}>
            <p className="max-w-2xl text-lg leading-relaxed text-white/65">
              Whether you need bridge approach sleeper works, track renovation, brush cutting or a new line and
              platform built from scratch — our team is ready to mobilise from day one.
            </p>
          </Reveal>
          <Reveal variants={fadeUp} delay={0.2} className="flex flex-wrap justify-center gap-4">
            <Button to="/contact">Start a Conversation</Button>
          </Reveal>
        </div>
      </Container>
    </section>
  )
}

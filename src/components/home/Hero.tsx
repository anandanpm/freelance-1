import { motion } from 'framer-motion'
import { ArrowDown } from 'lucide-react'
import Container from '@/components/ui/Container'
import Button from '@/components/ui/Button'
import PhotoImage from '@/components/ui/PhotoImage'
import { images } from '@/data/images'
import { staggerContainer, fadeUp } from '@/lib/motion'

export default function Hero() {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden bg-navy-950">
      <motion.div
        initial={{ scale: 1.12, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-0"
      >
        <PhotoImage
          src={images.heroConstruction}
          seed="hero-main"
          alt="Large infrastructure bridge at dusk"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/75 to-navy-950/40" />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-950/90 via-navy-950/40 to-transparent" />
      </motion.div>

      <div className="bg-grid pointer-events-none absolute inset-0 opacity-30" />

      <Container className="relative pt-32 pb-24">
        <motion.div
          variants={staggerContainer(0.14, 0.2)}
          initial="hidden"
          animate="visible"
          className="max-w-3xl"
        >
          <motion.span
            variants={fadeUp}
            className="inline-flex items-center gap-2 rounded-full border border-gold-400/30 bg-gold-400/10 px-5 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-gold-400"
          >
            Engineering &middot; Infrastructure &middot; Consultancy
          </motion.span>

          <motion.h1
            variants={fadeUp}
            className="mt-8 text-balance text-5xl font-bold leading-[1.05] text-white sm:text-6xl lg:text-7xl"
          >
            Engineering Infrastructure, <span className="text-gold-400">Advancing Nations</span>
          </motion.h1>

          <motion.p variants={fadeUp} className="mt-7 max-w-xl text-lg leading-relaxed text-white/70 sm:text-xl">
            {`Veridian delivers railways, highways, ports and urban infrastructure across six continents — from first feasibility study to final commissioning.`}
          </motion.p>

          <motion.div variants={fadeUp} className="mt-10 flex flex-wrap items-center gap-4">
            <Button to="/projects">Explore Our Projects</Button>
            <Button to="/about" variant="outline-light">
              About Veridian
            </Button>
          </motion.div>
        </motion.div>
      </Container>

      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute bottom-10 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-white/50 sm:flex"
      >
        <span className="text-[11px] font-semibold uppercase tracking-[0.2em]">Scroll</span>
        <ArrowDown className="size-4" />
      </motion.div>
    </section>
  )
}

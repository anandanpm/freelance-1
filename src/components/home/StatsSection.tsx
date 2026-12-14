import { motion } from 'framer-motion'
import Container from '@/components/ui/Container'
import PhotoImage from '@/components/ui/PhotoImage'
import AnimatedCounter from '@/components/ui/AnimatedCounter'
import { stats } from '@/data/stats'
import { images } from '@/data/images'
import { staggerContainer, fadeUp } from '@/lib/motion'

export default function StatsSection() {
  return (
    <section className="relative overflow-hidden bg-navy-950 py-24">
      <motion.div
        initial={{ scale: 1.1 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.5 }}
        className="absolute inset-0"
      >
        <PhotoImage src={images.constructionSiteAerial} seed="stats-bg" alt="" className="h-full w-full object-cover opacity-20" />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-b from-navy-950 via-navy-950/95 to-navy-950" />

      <Container className="relative">
        <motion.div
          variants={staggerContainer(0.12)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="grid grid-cols-2 gap-10 divide-navy-700 lg:grid-cols-4 lg:divide-x"
        >
          {stats.map((stat) => (
            <motion.div key={stat.label} variants={fadeUp} className="text-center lg:px-6">
              <p className="font-display text-4xl font-bold text-gold-400 sm:text-5xl">
                <AnimatedCounter value={stat.value} suffix={stat.suffix ?? ''} />
              </p>
              <p className="mt-3 text-sm leading-relaxed text-white/60">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>
      </Container>
    </section>
  )
}

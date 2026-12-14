import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { iconMap } from '@/lib/iconMap'
import Container from '@/components/ui/Container'
import SectionHeading from '@/components/ui/SectionHeading'
import Button from '@/components/ui/Button'
import PhotoImage from '@/components/ui/PhotoImage'
import { industries } from '@/data/industries'
import { staggerContainer, fadeUp } from '@/lib/motion'

export default function IndustriesGrid() {
  return (
    <section className="bg-navy-950 py-24 sm:py-32">
      <Container>
        <SectionHeading
          light
          eyebrow="Our Expertise"
          title="Specialised capability across every stage of track work"
          description="Hands-on capability across sleeper, track and platform works, built by an experienced core team of engineers and site staff."
          action={
            <Button to="/expertise" variant="outline-light">
              All Expertise
            </Button>
          }
        />

        <motion.div
          variants={staggerContainer(0.08)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="mt-14 grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-6"
        >
          {industries.map((ind) => {
            const Icon = iconMap[ind.icon]
            return (
              <motion.div key={ind.id} variants={fadeUp}>
                <Link
                  to="/expertise"
                  className="group relative flex aspect-[3/4] flex-col justify-end overflow-hidden rounded-2xl"
                >
                  <PhotoImage
                    src={ind.image}
                    seed={ind.id}
                    alt={ind.title}
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/40 to-transparent transition-opacity group-hover:from-navy-950/95" />
                  <div className="relative p-4">
                    <span className="flex size-9 items-center justify-center rounded-lg bg-white/10 text-gold-400 backdrop-blur-sm">
                      {Icon && <Icon className="size-4" />}
                    </span>
                    <p className="mt-3 text-sm font-semibold leading-tight text-white">{ind.title}</p>
                  </div>
                </Link>
              </motion.div>
            )
          })}
        </motion.div>
      </Container>
    </section>
  )
}

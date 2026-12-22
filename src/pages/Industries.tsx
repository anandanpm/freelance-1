import { motion } from 'framer-motion'
import { Check } from 'lucide-react'
import { iconMap } from '@/lib/iconMap'
import PageHero from '@/components/layout/PageHero'
import Container from '@/components/ui/Container'
import PhotoImage from '@/components/ui/PhotoImage'
import Button from '@/components/ui/Button'
import { industries } from '@/data/industries'
import { images } from '@/data/images'
import { staggerContainer, fadeUp } from '@/lib/motion'
import Seo from '@/components/shared/Seo'

export default function Industries() {
  return (
    <>
      <Seo
        title="Our Expertise"
        description="Apex Infra & Co.'s core expertise spans bridge approach sleeper works, track renovation, Permanent Way maintenance and new track & platform construction for Indian Railways."
        path="/expertise"
      />
      <PageHero
        breadcrumb="Our Expertise"
        eyebrow="What We Specialise In"
        title="Deep, hands-on expertise across every stage of track work"
        description="A core team of expert engineers, supervisors and skilled employees, built for hands-on work on Indian Railways track, bridge and platform projects."
        image={images.railTrackAerial}
      />

      <section className="bg-white py-24 sm:py-32">
        <Container>
          <motion.div
            variants={staggerContainer(0.1)}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
          >
            {industries.map((industry) => {
              const Icon = iconMap[industry.icon]
              return (
                <motion.div
                  key={industry.id}
                  variants={fadeUp}
                  className="group overflow-hidden rounded-2xl bg-white shadow-sm shadow-navy-900/5 ring-1 ring-navy-900/5 transition-shadow hover:shadow-xl hover:shadow-navy-900/10"
                >
                  <div className="relative h-48 overflow-hidden">
                    <PhotoImage
                      src={industry.image}
                      seed={industry.id}
                      alt={industry.title}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy-950/80 to-transparent" />
                    <span className="absolute bottom-4 left-4 flex size-11 items-center justify-center rounded-xl bg-gold-500 text-navy-950">
                      {Icon && <Icon className="size-5" />}
                    </span>
                  </div>
                  <div className="p-6">
                    <h3 className="text-lg font-semibold text-navy-950">{industry.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-navy-900/60">{industry.summary}</p>
                    <ul className="mt-5 flex flex-col gap-2.5">
                      {industry.points.map((point) => (
                        <li key={point} className="flex items-start gap-2 text-sm text-navy-900/70">
                          <Check className="mt-0.5 size-4 shrink-0 text-gold-600" />
                          {point}
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              )
            })}
          </motion.div>

          <div className="mt-20 flex flex-col items-center gap-6 rounded-[1.75rem] bg-navy-950 p-12 text-center">
            <h2 className="text-balance text-2xl font-bold text-white sm:text-3xl">
              Have a track, bridge or platform requirement not listed here? Talk to us.
            </h2>
            <Button to="/contact">Talk to Our Experts</Button>
          </div>
        </Container>
      </section>
    </>
  )
}

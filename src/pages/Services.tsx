import { motion } from 'framer-motion'
import { iconMap } from '@/lib/iconMap'
import PageHero from '@/components/layout/PageHero'
import Container from '@/components/ui/Container'
import Button from '@/components/ui/Button'
import PhotoImage from '@/components/ui/PhotoImage'
import Reveal from '@/components/ui/Reveal'
import { services } from '@/data/services'
import { images } from '@/data/images'
import { slideInLeft, slideInRight } from '@/lib/motion'
import Seo from '@/components/shared/Seo'

export default function Services() {
  return (
    <>
      <Seo
        title="Railway Construction Services"
        description="Bridge approach sleeper works, track renovation, Permanent Way (P-Way) Maintenance, new track & platform construction and brush cutting — railway construction services from Apex Infra & Co."
        path="/services"
      />
      <PageHero
        breadcrumb="Services"
        eyebrow="What We Do"
        title="Railway construction services, built to run safely for years"
        description="From bridge approach sleeper works to full track renovation, Permanent Way (P-Way) Maintenance, new line & platform construction and brush cutting, Apex Infra & Co. delivers every stage of the job on site."
        image={images.railTrackConstruction}
      />

      <section className="bg-white py-24 sm:py-32">
        <Container>
          <div className="flex flex-col gap-24">
            {services.map((service, i) => {
              const Icon = iconMap[service.icon]
              const reversed = i % 2 === 1
              return (
                <div
                  key={service.id}
                  className={`grid items-center gap-12 lg:grid-cols-2 ${reversed ? 'lg:[&>*:first-child]:order-2' : ''}`}
                >
                  <Reveal variants={reversed ? slideInRight : slideInLeft}>
                    <div className="relative aspect-[4/3] overflow-hidden rounded-[1.75rem]">
                      <PhotoImage src={service.image} seed={service.id} alt={service.title} className="h-full w-full object-cover" />
                    </div>
                  </Reveal>

                  <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <span className="flex size-12 items-center justify-center rounded-xl bg-gold-500/10 text-gold-600">
                      {Icon && <Icon className="size-6" />}
                    </span>
                    <h2 className="mt-6 text-3xl font-bold text-navy-950">{service.title}</h2>
                    <p className="mt-4 text-lg leading-relaxed text-navy-900/65">{service.description}</p>
                    <div className="mt-8">
                      <Button to="/contact" variant="secondary">
                        Discuss This Service
                      </Button>
                    </div>
                  </motion.div>
                </div>
              )
            })}
          </div>
        </Container>
      </section>
    </>
  )
}

import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { iconMap } from '@/lib/iconMap'
import Container from '@/components/ui/Container'
import SectionHeading from '@/components/ui/SectionHeading'
import Button from '@/components/ui/Button'
import PhotoImage from '@/components/ui/PhotoImage'
import { services } from '@/data/services'
import { staggerContainer, fadeUp } from '@/lib/motion'

export default function ServicesGrid() {
  return (
    <section className="bg-slate-50 py-24 sm:py-32">
      <Container>
        <SectionHeading
          eyebrow="What We Do"
          title="Full-lifecycle consultancy across every mode of infrastructure"
          description="From early-stage feasibility through to construction supervision and asset management, our specialists deliver every stage of the project lifecycle."
          action={
            <Button to="/services" variant="secondary">
              All Services
            </Button>
          }
        />

        <motion.div
          variants={staggerContainer(0.1)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {services.map((service) => {
            const Icon = iconMap[service.icon]
            return (
              <motion.div key={service.id} variants={fadeUp}>
                <Link
                  to="/services"
                  className="group relative flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-sm shadow-navy-900/5 ring-1 ring-navy-900/5 transition-all duration-500 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-navy-900/10"
                >
                  <div className="relative h-48 overflow-hidden">
                    <PhotoImage
                      src={service.image}
                      seed={service.id}
                      alt={service.title}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy-950/70 to-transparent" />
                    <span className="absolute bottom-4 left-4 flex size-11 items-center justify-center rounded-xl bg-gold-500 text-navy-950 shadow-lg">
                      {Icon && <Icon className="size-5" />}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="text-lg font-semibold text-navy-950 transition-colors group-hover:text-navy-700">
                      {service.title}
                    </h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-navy-900/60">{service.summary}</p>
                    <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-gold-600">
                      Learn More
                      <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
                    </span>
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

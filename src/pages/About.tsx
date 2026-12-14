import { motion } from 'framer-motion'
import PageHero from '@/components/layout/PageHero'
import Container from '@/components/ui/Container'
import SectionHeading from '@/components/ui/SectionHeading'
import Reveal from '@/components/ui/Reveal'
import PhotoImage from '@/components/ui/PhotoImage'
import AnimatedCounter from '@/components/ui/AnimatedCounter'
import { images } from '@/data/images'
import { company, valueProps } from '@/data/company'
import { leadership } from '@/data/team'
import { stats } from '@/data/stats'
import { staggerContainer, fadeUp } from '@/lib/motion'
import { iconMap } from '@/lib/iconMap'

export default function About() {
  return (
    <>
      <PageHero
        breadcrumb="About Us"
        eyebrow="Our Story"
        title="Six decades of engineering nations forward"
        description={company.shortDescription}
        image={images.citySkylineDusk}
      />

      <section className="bg-white py-24 sm:py-32">
        <Container>
          <div className="grid items-center gap-16 lg:grid-cols-2">
            <Reveal variants={fadeUp} className="relative">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem]">
                <PhotoImage src={images.engineerBlueprintDesk} seed="about-main" alt="Engineer reviewing blueprints" className="h-full w-full object-cover" />
              </div>
            </Reveal>
            <div>
              <SectionHeading
                eyebrow="Our Mission"
                title="Building the infrastructure that moves nations forward"
                description={`Founded in ${company.founded}, Veridian began as a small team of railway engineers and has grown into a full-spectrum infrastructure consultancy spanning rail, roads, ports, aviation, urban development and energy. Our mission remains unchanged: engineer infrastructure that is safe, sustainable and built to last generations.`}
              />
              <div className="mt-10 grid grid-cols-2 gap-6 sm:grid-cols-4">
                {stats.map((s) => (
                  <div key={s.label}>
                    <p className="font-display text-2xl font-bold text-navy-950 sm:text-3xl">
                      <AnimatedCounter value={s.value} suffix={s.suffix ?? ''} />
                    </p>
                    <p className="mt-1 text-xs leading-snug text-navy-900/55">{s.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-slate-50 py-24 sm:py-32">
        <Container>
          <SectionHeading align="center" eyebrow="Our Values" title="What guides every project we deliver" />
          <motion.div
            variants={staggerContainer(0.1)}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
          >
            {valueProps.map((v) => {
              const Icon = iconMap[v.icon]
              return (
                <motion.div
                  key={v.title}
                  variants={fadeUp}
                  className="rounded-2xl bg-white p-7 text-center shadow-sm shadow-navy-900/5 ring-1 ring-navy-900/5"
                >
                  <span className="mx-auto flex size-12 items-center justify-center rounded-xl bg-navy-900/5 text-navy-800">
                    {Icon && <Icon className="size-6" />}
                  </span>
                  <h3 className="mt-5 text-base font-semibold text-navy-950">{v.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-navy-900/60">{v.description}</p>
                </motion.div>
              )
            })}
          </motion.div>
        </Container>
      </section>

      <section className="bg-white py-24 sm:py-32">
        <Container>
          <SectionHeading align="center" eyebrow="Leadership" title="Meet the people steering Veridian forward" />
          <motion.div
            variants={staggerContainer(0.1)}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="mt-14 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4"
          >
            {leadership.map((person) => (
              <motion.div key={person.id} variants={fadeUp} className="group text-center">
                <div className="relative mx-auto aspect-square w-full max-w-[220px] overflow-hidden rounded-2xl">
                  <PhotoImage
                    src={person.image}
                    seed={person.id}
                    alt={person.name}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                </div>
                <h3 className="mt-5 text-base font-semibold text-navy-950">{person.name}</h3>
                <p className="text-sm font-medium text-gold-600">{person.role}</p>
                <p className="mt-2 text-sm leading-relaxed text-navy-900/55">{person.bio}</p>
              </motion.div>
            ))}
          </motion.div>
        </Container>
      </section>
    </>
  )
}

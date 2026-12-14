import { motion } from 'framer-motion'
import Container from '@/components/ui/Container'
import SectionHeading from '@/components/ui/SectionHeading'
import Reveal from '@/components/ui/Reveal'
import PhotoImage from '@/components/ui/PhotoImage'
import Button from '@/components/ui/Button'
import { images } from '@/data/images'
import { valueProps } from '@/data/company'
import { staggerContainer, fadeUp } from '@/lib/motion'
import { iconMap } from '@/lib/iconMap'

export default function Intro() {
  return (
    <section className="relative overflow-hidden bg-white py-24 sm:py-32">
      <Container>
        <div className="grid items-center gap-16 lg:grid-cols-2">
          <Reveal variants={fadeUp} className="relative">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem]">
              <PhotoImage
                src={images.lookingUpSkyscrapers}
                seed="intro-building"
                alt="Modern infrastructure building"
                className="h-full w-full object-cover"
              />
            </div>
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="absolute -bottom-8 -right-6 w-52 rounded-2xl bg-navy-950 p-6 text-white shadow-2xl sm:-right-10 sm:w-60"
            >
              <p className="font-display text-3xl font-bold text-gold-400">59+</p>
              <p className="mt-1 text-xs leading-relaxed text-white/60">
                Years delivering engineering excellence worldwide
              </p>
            </motion.div>
          </Reveal>

          <div>
            <SectionHeading
              eyebrow="Who We Are"
              title="A trusted engineering partner for nation-scale infrastructure"
              description="For nearly six decades, Veridian has planned, designed and delivered the infrastructure that moves people, goods and energy — combining deep technical expertise with disciplined project execution."
            />

            <motion.div
              variants={staggerContainer(0.1)}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2"
            >
              {valueProps.map((v) => {
                const Icon = iconMap[v.icon]
                return (
                  <motion.div
                    key={v.title}
                    variants={fadeUp}
                    className="group rounded-2xl border border-navy-900/10 p-5 transition-colors hover:border-gold-500/40 hover:bg-slate-50"
                  >
                    <span className="flex size-10 items-center justify-center rounded-xl bg-navy-900/5 text-navy-800 transition-colors group-hover:bg-gold-500/15 group-hover:text-gold-600">
                      {Icon && <Icon className="size-5" />}
                    </span>
                    <h3 className="mt-4 text-base font-semibold text-navy-950">{v.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-navy-900/60">{v.description}</p>
                  </motion.div>
                )
              })}
            </motion.div>

            <Reveal delay={0.2} className="mt-10">
              <Button to="/about">Learn More About Us</Button>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  )
}

import { motion } from 'framer-motion'
import PageHero from '@/components/layout/PageHero'
import Container from '@/components/ui/Container'
import SectionHeading from '@/components/ui/SectionHeading'
import Reveal from '@/components/ui/Reveal'
import PhotoImage from '@/components/ui/PhotoImage'
import AnimatedCounter from '@/components/ui/AnimatedCounter'
import { images } from '@/data/images'
import { company, valueProps } from '@/data/company'
import { stats } from '@/data/stats'
import { staggerContainer, fadeUp } from '@/lib/motion'
import { iconMap } from '@/lib/iconMap'
import Seo from '@/components/shared/Seo'

export default function About() {
  return (
    <>
      <Seo
        title="About Us"
        description="Apex Infra & Co. is a railway infrastructure firm founded by experienced engineers, delivering safe, reliable and durable track, bridge and platform works for Indian Railways."
        path="/about"
      />
      <PageHero
        breadcrumb="About Us"
        eyebrow="Our Story"
        title="A new railway contractor, built on experienced hands"
        description={company.shortDescription}
        image={images.railTrackConstruction}
      />

      <section className="bg-white py-24 sm:py-32">
        <Container>
          <div className="grid items-center gap-16 lg:grid-cols-2">
            <Reveal variants={fadeUp} className="relative">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem]">
                <PhotoImage src={images.railwaySleepersClose} seed="about-main" alt="Close-up of railway sleepers and track" className="h-full w-full object-cover" />
              </div>
            </Reveal>
            <div>
              <SectionHeading
                eyebrow="Our Mission"
                title="Building the track infrastructure Indian Railways runs on"
                description={`Founded in ${company.founded}, Apex Infra & Co. specializes in Indian Railway infrastructure development and execution. Our mission remains unchanged: to deliver railway infrastructure that is safe, reliable, durable, and built to last.`}
              />
              <p className="mt-6 max-w-xl text-base leading-relaxed text-navy-900/65 sm:text-lg">
                Backed by a dedicated team of experienced engineers, supervisors, and skilled professionals, we are
                committed to executing every project with precision, quality, and professionalism. Our team brings
                practical industry knowledge and hands-on expertise to ensure that every project entrusted to us is
                completed to the highest standards of workmanship and within the committed timelines.
              </p>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-navy-900/65 sm:text-lg">
                At Apex Infra &amp; Co., we believe in building strong foundations for India&apos;s railway
                infrastructure through commitment, expertise, and excellence in execution.
              </p>
              <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2">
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
    </>
  )
}

import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { Briefcase, MapPin, Clock } from 'lucide-react'
import { iconMap } from '@/lib/iconMap'
import PageHero from '@/components/layout/PageHero'
import Container from '@/components/ui/Container'
import SectionHeading from '@/components/ui/SectionHeading'
import Button from '@/components/ui/Button'
import PhotoImage from '@/components/ui/PhotoImage'
import { jobOpenings, cultureValues } from '@/data/careers'
import { images } from '@/data/images'
import { staggerContainer, fadeUp } from '@/lib/motion'

const departments = ['All Departments', ...Array.from(new Set(jobOpenings.map((j) => j.department)))]

export default function Careers() {
  const [filter, setFilter] = useState('All Departments')

  const filtered = useMemo(
    () => (filter === 'All Departments' ? jobOpenings : jobOpenings.filter((j) => j.department === filter)),
    [filter],
  )

  return (
    <>
      <PageHero
        breadcrumb="Careers"
        eyebrow="Join Our Team"
        title="Build a career engineering what matters"
        description="Join over 4,200 engineers and specialists delivering infrastructure that shapes how nations move, grow and connect."
        image={images.teamHighFiveSuccess}
      />

      <section className="bg-white py-24 sm:py-32">
        <Container>
          <SectionHeading align="center" eyebrow="Our Culture" title="A culture built on craftsmanship and growth" />
          <motion.div
            variants={staggerContainer(0.1)}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
          >
            {cultureValues.map((v) => {
              const Icon = iconMap[v.icon]
              return (
                <motion.div key={v.title} variants={fadeUp} className="rounded-2xl bg-slate-50 p-7 text-center">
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

      <section className="bg-slate-50 py-24 sm:py-32">
        <Container>
          <SectionHeading eyebrow="Open Positions" title="Current opportunities at Veridian" />

          <div className="mt-10 flex flex-wrap gap-3">
            {departments.map((d) => (
              <button
                key={d}
                onClick={() => setFilter(d)}
                className={`rounded-full px-5 py-2.5 text-sm font-semibold transition-colors ${
                  filter === d ? 'bg-navy-950 text-white' : 'bg-white text-navy-900/60 ring-1 ring-navy-900/10 hover:bg-navy-900/5'
                }`}
              >
                {d}
              </button>
            ))}
          </div>

          <motion.div
            key={filter}
            variants={staggerContainer(0.06)}
            initial="hidden"
            animate="visible"
            className="mt-8 flex flex-col gap-4"
          >
            {filtered.map((job) => (
              <motion.div
                key={job.id}
                variants={fadeUp}
                className="group flex flex-col gap-4 rounded-2xl bg-white p-6 ring-1 ring-navy-900/5 transition-all hover:shadow-lg hover:shadow-navy-900/5 sm:flex-row sm:items-center sm:justify-between"
              >
                <div>
                  <h3 className="text-base font-semibold text-navy-950">{job.title}</h3>
                  <div className="mt-2 flex flex-wrap gap-x-5 gap-y-1.5 text-sm text-navy-900/55">
                    <span className="flex items-center gap-1.5">
                      <Briefcase className="size-3.5" /> {job.department}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <MapPin className="size-3.5" /> {job.location}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Clock className="size-3.5" /> {job.type} &middot; {job.experience}
                    </span>
                  </div>
                </div>
                <Button to="/contact" variant="secondary" className="shrink-0">
                  Apply Now
                </Button>
              </motion.div>
            ))}
          </motion.div>
        </Container>
      </section>

      <section className="relative overflow-hidden bg-navy-950 py-24">
        <PhotoImage src={images.teamStickyNotes} seed="careers-cta" alt="" className="absolute inset-0 h-full w-full object-cover opacity-20" />
        <div className="absolute inset-0 bg-navy-950/80" />
        <Container className="relative flex flex-col items-center gap-6 text-center">
          <h2 className="text-balance text-3xl font-bold text-white sm:text-4xl">Don&apos;t see the right role?</h2>
          <p className="max-w-xl text-lg leading-relaxed text-white/65">
            We&apos;re always looking for talented engineers and planners. Send us your profile and we&apos;ll reach out when a fit opens up.
          </p>
          <Button to="/contact">Submit Your Profile</Button>
        </Container>
      </section>
    </>
  )
}

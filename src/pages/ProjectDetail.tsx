import { Link, Navigate, useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { MapPin, CalendarDays, ArrowLeft } from 'lucide-react'
import Container from '@/components/ui/Container'
import Button from '@/components/ui/Button'
import PhotoImage from '@/components/ui/PhotoImage'
import Reveal from '@/components/ui/Reveal'
import { projects } from '@/data/projects'
import { fadeUp } from '@/lib/motion'

export default function ProjectDetail() {
  const { id } = useParams()
  const project = projects.find((p) => p.id === id)

  if (!project) return <Navigate to="/projects" replace />

  const related = projects.filter((p) => p.id !== project.id && p.sector === project.sector).slice(0, 3)

  return (
    <>
      <section className="relative flex min-h-[60vh] items-end overflow-hidden bg-navy-950 pb-16 pt-44">
        <div className="absolute inset-0">
          <PhotoImage src={project.image} seed={project.id} alt={project.title} className="h-full w-full object-cover opacity-50" />
          <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/70 to-navy-950/40" />
        </div>
        <Container className="relative">
          <Link to="/projects" className="inline-flex items-center gap-2 text-sm font-semibold text-white/60 hover:text-gold-400">
            <ArrowLeft className="size-4" /> Back to Projects
          </Link>
          <span className="mt-6 inline-flex rounded-full bg-gold-500 px-4 py-1.5 text-xs font-semibold uppercase tracking-wide text-navy-950">
            {project.sector}
          </span>
          <h1 className="mt-5 max-w-3xl text-balance text-4xl font-bold leading-tight text-white sm:text-5xl">
            {project.title}
          </h1>
          <div className="mt-5 flex flex-wrap gap-6 text-sm text-white/70">
            <span className="flex items-center gap-1.5">
              <MapPin className="size-4" /> {project.location}
            </span>
            <span className="flex items-center gap-1.5">
              <CalendarDays className="size-4" /> {project.year}
            </span>
          </div>
        </Container>
      </section>

      <section className="bg-white py-24">
        <Container>
          <div className="grid gap-16 lg:grid-cols-[1.5fr_1fr]">
            <Reveal variants={fadeUp}>
              <h2 className="text-2xl font-bold text-navy-950">Project Overview</h2>
              <p className="mt-5 text-lg leading-relaxed text-navy-900/65">{project.description}</p>
            </Reveal>

            <Reveal variants={fadeUp} delay={0.1}>
              <div className="rounded-2xl bg-slate-50 p-8 ring-1 ring-navy-900/5">
                <h3 className="text-sm font-semibold uppercase tracking-[0.14em] text-navy-900/50">Key Figures</h3>
                <div className="mt-6 flex flex-col gap-5">
                  {project.stats.map((s) => (
                    <div key={s.label} className="flex items-center justify-between border-b border-navy-900/10 pb-4 last:border-0">
                      <span className="text-sm text-navy-900/60">{s.label}</span>
                      <span className="font-display text-lg font-bold text-navy-950">{s.value}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-8">
                  <Button to="/contact" className="w-full justify-center">
                    Discuss a Similar Project
                  </Button>
                </div>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {project.workItems && project.workItems.length > 0 && (
        <section className="bg-slate-50 py-24">
          <Container>
            <Reveal variants={fadeUp}>
              <h2 className="text-2xl font-bold text-navy-950">Scope of Work</h2>
              <div className="mt-8 overflow-x-auto rounded-2xl bg-white ring-1 ring-navy-900/5">
                <table className="w-full min-w-[640px] text-left text-sm">
                  <thead>
                    <tr className="border-b border-navy-900/10 text-xs font-semibold uppercase tracking-[0.1em] text-navy-900/50">
                      <th className="px-6 py-4">No.</th>
                      <th className="px-6 py-4">Work</th>
                      <th className="px-6 py-4">Quantity</th>
                    </tr>
                  </thead>
                  <tbody>
                    {project.workItems.map((item) => (
                      <tr key={item.no} className="border-b border-navy-900/5 last:border-0">
                        <td className="px-6 py-4 align-top text-navy-900/60">{item.no}</td>
                        <td className="px-6 py-4 align-top text-navy-900/80">{item.work}</td>
                        <td className="px-6 py-4 align-top font-semibold text-navy-950">{item.quantity}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Reveal>
          </Container>
        </section>
      )}

      {related.length > 0 && (
        <section className="bg-slate-50 py-24">
          <Container>
            <h2 className="text-2xl font-bold text-navy-950">More in {project.sector}</h2>
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-3"
            >
              {related.map((p) => (
                <Link
                  key={p.id}
                  to={`/projects/${p.id}`}
                  className="group overflow-hidden rounded-2xl bg-white ring-1 ring-navy-900/5 transition-all hover:-translate-y-1 hover:shadow-lg"
                >
                  <div className="relative h-44 overflow-hidden">
                    <PhotoImage src={p.image} seed={p.id} alt={p.title} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
                  </div>
                  <div className="p-5">
                    <h3 className="text-sm font-semibold text-navy-950">{p.title}</h3>
                    <p className="mt-1 text-xs text-navy-900/50">{p.location}</p>
                  </div>
                </Link>
              ))}
            </motion.div>
          </Container>
        </section>
      )}
    </>
  )
}

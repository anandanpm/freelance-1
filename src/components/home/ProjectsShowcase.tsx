import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link } from 'react-router-dom'
import { MapPin } from 'lucide-react'
import Container from '@/components/ui/Container'
import SectionHeading from '@/components/ui/SectionHeading'
import Button from '@/components/ui/Button'
import PhotoImage from '@/components/ui/PhotoImage'
import { projects } from '@/data/projects'

const featured = projects.filter((p) => p.featured)

export default function ProjectsShowcase() {
  const [active, setActive] = useState(0)
  const project = featured[active]

  return (
    <section className="bg-white py-24 sm:py-32">
      <Container>
        <SectionHeading
          eyebrow="Our Work"
          title="Our first project, underway in Kerala"
          description="Apex Infra & Co.'s first project — track renovation and bridge approach sleeper works along the Kottayam–Thrissur section."
          action={
            <Button to="/projects" variant="secondary">
              View Project Details
            </Button>
          }
        />

        <div className="mt-14 grid gap-4 overflow-hidden rounded-[1.75rem] ring-1 ring-navy-900/10 lg:grid-cols-[1.4fr_1fr]">
          <div className="relative h-[430px] sm:h-[460px] lg:h-[520px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={project.id}
                initial={{ opacity: 0, scale: 1.04 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-0"
              >
                <PhotoImage src={project.image} seed={project.id} alt={project.title} className="h-full w-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-950/10 to-transparent" />
              </motion.div>
            </AnimatePresence>

            <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8 lg:p-10">
              <span className="inline-flex rounded-full bg-gold-500 px-4 py-1.5 text-xs font-semibold uppercase tracking-wide text-navy-950">
                {project.sector}
              </span>
              <h3 className="mt-3 max-w-md text-balance text-xl font-bold text-white sm:mt-4 sm:text-2xl lg:text-3xl">{project.title}</h3>
              <p className="mt-2 flex items-center gap-1.5 text-sm text-white/70">
                <MapPin className="size-4" /> {project.location} &middot; {project.year}
              </p>
              <div className="mt-4 flex flex-wrap gap-6 sm:mt-6">
                {project.stats.map((s) => (
                  <div key={s.label}>
                    <p className="font-display text-xl font-bold text-gold-400">{s.value}</p>
                    <p className="text-xs text-white/55">{s.label}</p>
                  </div>
                ))}
              </div>
              <Link
                to={`/projects/${project.id}`}
                className="mt-4 inline-flex text-sm font-semibold text-white underline decoration-gold-400 decoration-2 underline-offset-4 hover:text-gold-400 sm:mt-6"
              >
                View Project Details
              </Link>
            </div>
          </div>

          {featured.length > 1 ? (
            <div className="flex flex-col divide-y divide-navy-900/10 bg-slate-50">
              {featured.map((p, i) => (
                <button
                  key={p.id}
                  onClick={() => setActive(i)}
                  className={`group flex flex-1 items-center gap-4 px-6 py-5 text-left transition-colors ${
                    active === i ? 'bg-white' : 'hover:bg-white/60'
                  }`}
                >
                  <span
                    className={`font-display text-2xl font-bold transition-colors ${
                      active === i ? 'text-gold-500' : 'text-navy-900/20'
                    }`}
                  >
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span className="flex-1">
                    <span className={`block text-sm font-semibold ${active === i ? 'text-navy-950' : 'text-navy-900/70'}`}>
                      {p.title}
                    </span>
                    <span className="mt-0.5 block text-xs text-navy-900/45">{p.sector}</span>
                  </span>
                  <span
                    className={`h-1 w-8 rounded-full transition-colors ${active === i ? 'bg-gold-500' : 'bg-navy-900/10'}`}
                  />
                </button>
              ))}
            </div>
          ) : (
            <div className="flex flex-col gap-5 bg-slate-50 p-6">
              <h4 className="text-sm font-semibold uppercase tracking-[0.14em] text-navy-900/50">Project Snapshot</h4>
              {project.stats.map((s) => (
                <div key={s.label} className="flex items-center justify-between border-b border-navy-900/10 pb-4 last:border-0">
                  <span className="text-sm text-navy-900/60">{s.label}</span>
                  <span className="font-display text-base font-bold text-navy-950">{s.value}</span>
                </div>
              ))}
              <p className="text-sm leading-relaxed text-navy-900/60">{project.summary}</p>
            </div>
          )}
        </div>
      </Container>
    </section>
  )
}

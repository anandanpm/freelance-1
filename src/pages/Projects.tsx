import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { MapPin, ArrowUpRight } from 'lucide-react'
import PageHero from '@/components/layout/PageHero'
import Container from '@/components/ui/Container'
import PhotoImage from '@/components/ui/PhotoImage'
import { projects } from '@/data/projects'
import { images } from '@/data/images'
import { staggerContainer, fadeUp } from '@/lib/motion'
import Seo from '@/components/shared/Seo'

const sectors = ['All Sectors', ...Array.from(new Set(projects.map((p) => p.sector)))]

export default function Projects() {
  const [filter, setFilter] = useState('All Sectors')

  const filtered = useMemo(
    () => (filter === 'All Sectors' ? projects : projects.filter((p) => p.sector === filter)),
    [filter],
  )

  return (
    <>
      <Seo
        title="Our Projects"
        description="Explore railway infrastructure projects delivered by Apex Infra & Co., including bridge approach sleeper works, track renovation and new line construction across Indian Railways."
        path="/projects"
      />
      <PageHero
        breadcrumb="Projects"
        eyebrow="Our Work"
        title="Our first project is underway"
        description="Apex Infra & Co. is a new railway contracting company. Here's the project we're currently executing."
        image={images.railwayWorkersTrack}
      />

      <section className="bg-white py-24 sm:py-32">
        <Container>
          {sectors.length > 2 && (
            <div className="flex flex-wrap gap-3">
              {sectors.map((s) => (
                <button
                  key={s}
                  onClick={() => setFilter(s)}
                  className={`rounded-full px-5 py-2.5 text-sm font-semibold transition-colors ${
                    filter === s ? 'bg-navy-950 text-white' : 'bg-slate-100 text-navy-900/60 hover:bg-slate-200'
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          )}

          <motion.div
            key={filter}
            variants={staggerContainer(0.08)}
            initial="hidden"
            animate="visible"
            className={`mt-10 grid gap-6 ${
              filtered.length > 2 ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3' : 'max-w-md grid-cols-1'
            }`}
          >
            {filtered.map((project) => (
              <motion.div key={project.id} variants={fadeUp}>
                <Link
                  to={`/projects/${project.id}`}
                  className="group relative flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-sm shadow-navy-900/5 ring-1 ring-navy-900/5 transition-all duration-500 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-navy-900/10"
                >
                  <div className="relative h-56 overflow-hidden">
                    <PhotoImage
                      src={project.image}
                      seed={project.id}
                      alt={project.title}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy-950/70 to-transparent" />
                    <span className="absolute left-4 top-4 rounded-full bg-gold-500 px-3 py-1 text-[11px] font-semibold uppercase tracking-wide text-navy-950">
                      {project.sector}
                    </span>
                    <span className="absolute right-4 top-4 flex size-9 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-sm transition-colors group-hover:bg-gold-500 group-hover:text-navy-950">
                      <ArrowUpRight className="size-4" />
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="text-lg font-semibold text-navy-950 transition-colors group-hover:text-navy-700">
                      {project.title}
                    </h3>
                    <p className="mt-1.5 flex items-center gap-1.5 text-xs text-navy-900/50">
                      <MapPin className="size-3.5" /> {project.location} &middot; {project.year}
                    </p>
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-navy-900/60">{project.summary}</p>
                  </div>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </Container>
      </section>
    </>
  )
}

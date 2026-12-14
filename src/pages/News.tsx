import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { CalendarDays, ArrowUpRight } from 'lucide-react'
import PageHero from '@/components/layout/PageHero'
import Container from '@/components/ui/Container'
import PhotoImage from '@/components/ui/PhotoImage'
import { news } from '@/data/news'
import { images } from '@/data/images'
import { staggerContainer, fadeUp } from '@/lib/motion'

const formatDate = (date: string) =>
  new Date(date).toLocaleDateString('en-US', { day: 'numeric', month: 'long', year: 'numeric' })

export default function News() {
  const [lead, ...rest] = news

  return (
    <>
      <PageHero
        breadcrumb="News & Updates"
        eyebrow="Newsroom"
        title="Announcements, milestones and perspectives"
        description="Stay up to date with project awards, company milestones and sustainability updates from across our global operations."
        image={images.officeLoftTeam}
      />

      <section className="bg-white py-24 sm:py-32">
        <Container>
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} variants={fadeUp}>
            <Link
              to="/news"
              className="group grid gap-0 overflow-hidden rounded-[1.75rem] bg-slate-50 ring-1 ring-navy-900/5 lg:grid-cols-2"
            >
              <div className="relative h-72 overflow-hidden lg:h-full">
                <PhotoImage src={lead.image} seed={lead.id} alt={lead.title} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
              </div>
              <div className="flex flex-col justify-center p-8 sm:p-12">
                <span className="inline-flex w-fit rounded-full bg-gold-500/15 px-4 py-1.5 text-xs font-semibold uppercase tracking-wide text-gold-600">
                  {lead.category}
                </span>
                <h2 className="mt-5 text-balance text-2xl font-bold leading-snug text-navy-950 sm:text-3xl">{lead.title}</h2>
                <p className="mt-4 flex items-center gap-1.5 text-sm text-navy-900/50">
                  <CalendarDays className="size-4" /> {formatDate(lead.date)}
                </p>
                <p className="mt-4 text-base leading-relaxed text-navy-900/65">{lead.excerpt}</p>
                <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-navy-950">
                  Read Full Story <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                </span>
              </div>
            </Link>
          </motion.div>

          <motion.div
            variants={staggerContainer(0.1)}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
          >
            {rest.map((item) => (
              <motion.div key={item.id} variants={fadeUp}>
                <Link
                  to="/news"
                  className="group flex h-full flex-col overflow-hidden rounded-2xl bg-white ring-1 ring-navy-900/5 transition-all duration-500 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-navy-900/10"
                >
                  <div className="relative h-48 overflow-hidden">
                    <PhotoImage src={item.image} seed={item.id} alt={item.title} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
                    <span className="absolute left-4 top-4 rounded-full bg-navy-950/85 px-3 py-1 text-[11px] font-semibold uppercase tracking-wide text-gold-400 backdrop-blur-sm">
                      {item.category}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <p className="flex items-center gap-1.5 text-xs font-semibold text-navy-900/45">
                      <CalendarDays className="size-3.5" /> {formatDate(item.date)}
                    </p>
                    <h3 className="mt-3 text-base font-semibold leading-snug text-navy-950 transition-colors group-hover:text-navy-700">
                      {item.title}
                    </h3>
                    <p className="mt-2 line-clamp-2 flex-1 text-sm leading-relaxed text-navy-900/55">{item.excerpt}</p>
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

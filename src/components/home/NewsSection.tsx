import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { CalendarDays } from 'lucide-react'
import Container from '@/components/ui/Container'
import SectionHeading from '@/components/ui/SectionHeading'
import Button from '@/components/ui/Button'
import PhotoImage from '@/components/ui/PhotoImage'
import { news } from '@/data/news'
import { staggerContainer, fadeUp } from '@/lib/motion'

const formatDate = (date: string) =>
  new Date(date).toLocaleDateString('en-US', { day: 'numeric', month: 'short', year: 'numeric' })

export default function NewsSection() {
  return (
    <section className="bg-slate-50 py-24 sm:py-32">
      <Container>
        <SectionHeading
          eyebrow="Newsroom"
          title="Latest news & updates from Veridian"
          description="Project milestones, corporate announcements and perspectives from across our global operations."
          action={
            <Button to="/news" variant="secondary">
              All News
            </Button>
          }
        />

        <motion.div
          variants={staggerContainer(0.1)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {news.slice(0, 3).map((item) => (
            <motion.div key={item.id} variants={fadeUp}>
              <Link
                to="/news"
                className="group flex h-full flex-col overflow-hidden rounded-2xl bg-white ring-1 ring-navy-900/5 transition-all duration-500 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-navy-900/10"
              >
                <div className="relative h-52 overflow-hidden">
                  <PhotoImage
                    src={item.image}
                    seed={item.id}
                    alt={item.title}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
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
  )
}

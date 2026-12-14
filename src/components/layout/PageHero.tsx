import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'
import Container from '@/components/ui/Container'
import PhotoImage from '@/components/ui/PhotoImage'

export default function PageHero({
  eyebrow,
  title,
  description,
  image,
  breadcrumb,
}: {
  eyebrow: string
  title: string
  description?: string
  image: string
  breadcrumb: string
}) {
  return (
    <section className="relative flex min-h-[52vh] items-end overflow-hidden bg-navy-950 pb-16 pt-44">
      <div className="absolute inset-0">
        <PhotoImage src={image} seed={breadcrumb} alt="" className="h-full w-full object-cover opacity-45" />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/70 to-navy-950/40" />
        <div className="bg-grid absolute inset-0 opacity-30" />
      </div>

      <Container className="relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-white/50"
        >
          <Link to="/" className="hover:text-gold-400">Home</Link>
          <ChevronRight className="size-3.5" />
          <span className="text-gold-400">{breadcrumb}</span>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="mt-6 text-sm font-semibold uppercase tracking-[0.2em] text-gold-400"
        >
          {eyebrow}
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
          className="mt-4 max-w-3xl text-balance text-4xl font-bold leading-[1.1] text-white sm:text-5xl lg:text-6xl"
        >
          {title}
        </motion.h1>

        {description && (
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.26, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 max-w-2xl text-lg leading-relaxed text-white/70"
          >
            {description}
          </motion.p>
        )}
      </Container>
    </section>
  )
}

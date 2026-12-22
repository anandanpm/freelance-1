import { motion } from 'framer-motion'
import { Mail, MapPin, Phone } from 'lucide-react'
import PageHero from '@/components/layout/PageHero'
import Container from '@/components/ui/Container'
import SectionHeading from '@/components/ui/SectionHeading'
import { offices } from '@/data/team'
import { images } from '@/data/images'
import { staggerContainer, fadeUp } from '@/lib/motion'
import Seo from '@/components/shared/Seo'

const typeLabel: Record<string, string> = {
  headquarters: 'Headquarters',
  regional: 'Regional Office',
  international: 'International Office',
}

export default function Contact() {
  return (
    <>
      <Seo
        title="Contact Us"
        description="Get in touch with Apex Infra & Co. for railway infrastructure projects — bridge approach sleeper works, track renovation and new track & platform construction."
        path="/contact"
      />
      <PageHero
        breadcrumb="Contact"
        eyebrow="Get in Touch"
        title="Let's discuss more about our railway projects"
        description="Reach out to our team to know more about Apex Infra & Co."
        image={images.officeCorridor}
      />

      <section className="bg-white py-24 sm:py-32">
        <Container>
          <div className="mx-auto max-w-2xl">
            <SectionHeading align="center" eyebrow="Our Office" title="Find us in Kerala" />
            <motion.div
              variants={staggerContainer(0.08)}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.15 }}
              className="mt-10 grid grid-cols-1 gap-5"
            >
              {offices.map((office) => (
                <motion.div
                  key={office.id}
                  variants={fadeUp}
                  className="rounded-2xl border border-navy-900/10 p-6 transition-colors hover:border-gold-500/40 hover:bg-slate-50"
                >
                  <span className="inline-flex rounded-full bg-navy-900/5 px-3 py-1 text-[11px] font-semibold uppercase tracking-wide text-navy-900/60">
                    {typeLabel[office.type]}
                  </span>
                  <h3 className="mt-4 text-base font-semibold text-navy-950">
                    {office.city}, {office.country}
                  </h3>
                  <ul className="mt-4 flex flex-col gap-2.5 text-sm text-navy-900/60">
                    <li className="flex items-start gap-2.5">
                      <MapPin className="mt-0.5 size-4 shrink-0 text-gold-600" />
                      <a
                        href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${office.address}, ${office.country}`)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="transition-colors hover:text-gold-600"
                      >
                        {office.address}
                      </a>
                    </li>
                    <li className="flex items-center gap-2.5">
                      <Phone className="size-4 shrink-0 text-gold-600" />
                      <span className="flex flex-wrap gap-x-1.5">
                        {office.phone.split('/').map((num, i, arr) => (
                          <span key={num}>
                            <a href={`tel:${num.trim().replace(/[^+\d]/g, '')}`} className="transition-colors hover:text-gold-600">
                              {num.trim()}
                            </a>
                            {i < arr.length - 1 && <span className="text-navy-900/30"> /</span>}
                          </span>
                        ))}
                      </span>
                    </li>
                    <li className="flex items-center gap-2.5">
                      <Mail className="size-4 shrink-0 text-gold-600" />
                      <a href={`mailto:${office.email}`} className="transition-colors hover:text-gold-600">
                        {office.email}
                      </a>
                    </li>
                  </ul>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </Container>
      </section>
    </>
  )
}

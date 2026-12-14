import { useState, type FormEvent } from 'react'
import { motion } from 'framer-motion'
import { Mail, MapPin, Phone, Send, CheckCircle2 } from 'lucide-react'
import PageHero from '@/components/layout/PageHero'
import Container from '@/components/ui/Container'
import SectionHeading from '@/components/ui/SectionHeading'
import { offices } from '@/data/team'
import { images } from '@/data/images'
import { staggerContainer, fadeUp } from '@/lib/motion'

const typeLabel: Record<string, string> = {
  headquarters: 'Headquarters',
  regional: 'Regional Office',
  international: 'International Office',
}

export default function Contact() {
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <>
      <PageHero
        breadcrumb="Contact"
        eyebrow="Get in Touch"
        title="Let's discuss your next infrastructure project"
        description="Reach out to our team to explore how Veridian can support your engineering, design or project management needs."
        image={images.officeCorridor}
      />

      <section className="bg-white py-24 sm:py-32">
        <Container>
          <div className="grid gap-16 lg:grid-cols-[1fr_1.2fr]">
            <div>
              <SectionHeading eyebrow="Send a Message" title="Tell us about your project" />
              <div className="mt-10 rounded-[1.75rem] bg-slate-50 p-8 ring-1 ring-navy-900/5 sm:p-10">
                {submitted ? (
                  <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex flex-col items-center gap-4 py-10 text-center"
                  >
                    <CheckCircle2 className="size-12 text-gold-500" />
                    <h3 className="text-xl font-semibold text-navy-950">Thank you for reaching out</h3>
                    <p className="max-w-sm text-sm leading-relaxed text-navy-900/60">
                      Our team will review your message and get back to you within two business days.
                    </p>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                    <div className="grid gap-5 sm:grid-cols-2">
                      <div className="flex flex-col gap-2">
                        <label className="text-xs font-semibold uppercase tracking-wide text-navy-900/50">Full Name</label>
                        <input
                          required
                          type="text"
                          placeholder="Your name"
                          className="rounded-xl border border-navy-900/10 bg-white px-4 py-3 text-sm text-navy-950 outline-none transition-colors focus:border-gold-500"
                        />
                      </div>
                      <div className="flex flex-col gap-2">
                        <label className="text-xs font-semibold uppercase tracking-wide text-navy-900/50">Email Address</label>
                        <input
                          required
                          type="email"
                          placeholder="you@company.com"
                          className="rounded-xl border border-navy-900/10 bg-white px-4 py-3 text-sm text-navy-950 outline-none transition-colors focus:border-gold-500"
                        />
                      </div>
                    </div>
                    <div className="grid gap-5 sm:grid-cols-2">
                      <div className="flex flex-col gap-2">
                        <label className="text-xs font-semibold uppercase tracking-wide text-navy-900/50">Organisation</label>
                        <input
                          type="text"
                          placeholder="Company / Agency"
                          className="rounded-xl border border-navy-900/10 bg-white px-4 py-3 text-sm text-navy-950 outline-none transition-colors focus:border-gold-500"
                        />
                      </div>
                      <div className="flex flex-col gap-2">
                        <label className="text-xs font-semibold uppercase tracking-wide text-navy-900/50">Phone</label>
                        <input
                          type="tel"
                          placeholder="+1 000 000 0000"
                          className="rounded-xl border border-navy-900/10 bg-white px-4 py-3 text-sm text-navy-950 outline-none transition-colors focus:border-gold-500"
                        />
                      </div>
                    </div>
                    <div className="flex flex-col gap-2">
                      <label className="text-xs font-semibold uppercase tracking-wide text-navy-900/50">
                        How can we help?
                      </label>
                      <textarea
                        required
                        rows={5}
                        placeholder="Tell us about your project or requirement"
                        className="resize-none rounded-xl border border-navy-900/10 bg-white px-4 py-3 text-sm text-navy-950 outline-none transition-colors focus:border-gold-500"
                      />
                    </div>
                    <button
                      type="submit"
                      className="group mt-2 inline-flex w-fit items-center gap-2 rounded-full bg-gold-500 px-7 py-3.5 text-sm font-semibold text-navy-950 shadow-lg shadow-gold-500/20 transition-all hover:-translate-y-0.5 hover:bg-gold-400"
                    >
                      Send Message
                      <Send className="size-4 transition-transform group-hover:translate-x-1" />
                    </button>
                  </form>
                )}
              </div>
            </div>

            <div>
              <SectionHeading eyebrow="Our Offices" title="Find us around the world" />
              <motion.div
                variants={staggerContainer(0.08)}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.15 }}
                className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2"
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
                        <MapPin className="mt-0.5 size-4 shrink-0 text-gold-600" /> {office.address}
                      </li>
                      <li className="flex items-center gap-2.5">
                        <Phone className="size-4 shrink-0 text-gold-600" /> {office.phone}
                      </li>
                      <li className="flex items-center gap-2.5">
                        <Mail className="size-4 shrink-0 text-gold-600" /> {office.email}
                      </li>
                    </ul>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </div>
        </Container>
      </section>
    </>
  )
}

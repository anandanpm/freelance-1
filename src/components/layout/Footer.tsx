import { Link } from 'react-router-dom'
import { Mail, MapPin, Phone } from 'lucide-react'
import Container from '@/components/ui/Container'
import { company } from '@/data/company'
import { services } from '@/data/services'
import { FacebookIcon, LinkedInIcon, XIcon, YouTubeIcon } from '@/components/ui/SocialIcons'

const quickLinks = [
  { label: 'About Us', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Projects', to: '/projects' },
  { label: 'Our Expertise', to: '/expertise' },
  { label: 'Contact Us', to: '/contact' },
]

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-navy-950 text-white">
      <div className="bg-grid pointer-events-none absolute inset-0 opacity-50" />
      <Container className="relative py-20">
        <div className="grid gap-12 lg:grid-cols-[1.3fr_1fr_1fr_1.2fr]">
          <div>
            <Link to="/" className="flex items-center gap-3">
              <img src="/brand/apex-emblem.png" alt="Apex Infra & Co." className="h-10 w-auto sm:h-11" />
              <span className="font-display text-lg font-bold">
                Apex
                <span className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-white/50">
                  Infra &amp; Co.
                </span>
              </span>
            </Link>
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-white/60">
              Trusted specialists in railway track works and platform infrastructure, engineered for safety,
              precision, and durability.
            </p>
            <div className="mt-7 flex gap-3">
              {[LinkedInIcon, XIcon, YouTubeIcon, FacebookIcon].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  aria-label="Social link"
                  className="flex size-10 items-center justify-center rounded-full border border-white/15 transition-colors hover:border-gold-400 hover:text-gold-400"
                >
                  <Icon className="size-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-[0.14em] text-white/50">Quick Links</h3>
            <ul className="mt-5 flex flex-col gap-3">
              {quickLinks.map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="text-sm text-white/75 transition-colors hover:text-gold-400">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-[0.14em] text-white/50">Our Services</h3>
            <ul className="mt-5 flex flex-col gap-3">
              {services.slice(0, 5).map((s) => (
                <li key={s.id}>
                  <Link to="/services" className="text-sm text-white/75 transition-colors hover:text-gold-400">
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-[0.14em] text-white/50">Head Office</h3>
            <ul className="mt-5 flex flex-col gap-4 text-sm text-white/75">
              <li className="flex gap-3">
                <MapPin className="mt-0.5 size-4 shrink-0 text-gold-400" />
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(company.address)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-gold-400"
                >
                  {company.address}
                </a>
              </li>
              <li className="flex gap-3">
                <Phone className="size-4 shrink-0 text-gold-400" />
                <a href={`tel:${company.phone.replace(/[^+\d]/g, '')}`} className="transition-colors hover:text-gold-400">
                  {company.phone}
                </a>
              </li>
              <li className="flex gap-3">
                <Mail className="size-4 shrink-0 text-gold-400" />
                <a href={`mailto:${company.email}`} className="transition-colors hover:text-gold-400">
                  {company.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-white/45 sm:flex-row">
          <p>&copy; {new Date().getFullYear()} {company.fullName}. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white/70">Privacy Policy</a>
            <a href="#" className="hover:text-white/70">Terms of Use</a>
            <a href="#" className="hover:text-white/70">Sitemap</a>
          </div>
        </div>
      </Container>
    </footer>
  )
}

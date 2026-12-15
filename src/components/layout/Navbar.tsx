import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown, Menu, Phone, X } from 'lucide-react'
import { navigation } from '@/data/navigation'
import { company } from '@/data/company'
import Container from '@/components/ui/Container'
import Button from '@/components/ui/Button'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [openDropdown, setOpenDropdown] = useState<string | null>(null)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMobileOpen(false)
    setOpenDropdown(null)
  }, [location.pathname])

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [mobileOpen])

  const solid = scrolled || mobileOpen

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        solid ? 'bg-white/95 shadow-[0_4px_30px_rgba(10,27,51,0.08)] backdrop-blur-md' : 'bg-transparent'
      }`}
    >
      <div className={`border-b transition-colors duration-500 ${solid ? 'border-transparent' : 'border-white/15'}`}>
        <Container className="hidden items-center justify-between py-2 text-xs lg:flex">
          <div className={`flex items-center gap-6 transition-colors ${solid ? 'text-navy-900/60' : 'text-white/70'}`}>
            <a
              href={`tel:${company.phone.replace(/[^+\d]/g, '')}`}
              className="inline-flex items-center gap-1.5 transition-colors hover:text-gold-500"
            >
              <Phone className="size-3" /> {company.phone}
            </a>
            <a href={`mailto:${company.email}`} className="transition-colors hover:text-gold-500">
              {company.email}
            </a>
          </div>
          <div className={`transition-colors ${solid ? 'text-navy-900/60' : 'text-white/70'}`}>
            Engineering Strength Into Every Mile of Track
          </div>
        </Container>
      </div>

      <Container className="flex items-center justify-between py-4">
        <Link to="/" className="flex items-center gap-3">
          <img src="/brand/apex-emblem.png" alt="Apex Infra & Co." className="h-10 w-auto sm:h-11" />
          <span className={`font-display text-lg font-bold leading-tight transition-colors ${solid ? 'text-navy-950' : 'text-white'}`}>
            Apex
            <span className={`block text-[10px] font-semibold uppercase tracking-[0.2em] ${solid ? 'text-navy-900/50' : 'text-white/60'}`}>
              Infra &amp; Co.
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          {navigation.map((item) => (
            <div
              key={item.label}
              className="relative"
              onMouseEnter={() => item.children && setOpenDropdown(item.label)}
              onMouseLeave={() => item.children && setOpenDropdown(null)}
            >
              <NavLink
                to={item.to}
                className={({ isActive }) =>
                  `flex items-center gap-1 rounded-full px-4 py-2.5 text-sm font-semibold transition-colors ${
                    solid
                      ? isActive
                        ? 'text-gold-600'
                        : 'text-navy-900/80 hover:text-navy-950'
                      : isActive
                        ? 'text-gold-400'
                        : 'text-white/85 hover:text-white'
                  }`
                }
                end={item.to === '/'}
              >
                {item.label}
                {item.children && <ChevronDown className="size-3.5" />}
              </NavLink>

              <AnimatePresence>
                {item.children && openDropdown === item.label && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    transition={{ duration: 0.18 }}
                    className="absolute left-1/2 top-full w-72 -translate-x-1/2 pt-3"
                  >
                    <div className="overflow-hidden rounded-2xl border border-navy-900/10 bg-white shadow-xl shadow-navy-900/10">
                      {item.children.map((child) => (
                        <Link
                          key={child.to + child.label}
                          to={child.to}
                          className="block px-5 py-3.5 transition-colors hover:bg-slate-50"
                        >
                          <div className="text-sm font-semibold text-navy-950">{child.label}</div>
                          {child.description && (
                            <div className="mt-0.5 text-xs text-navy-900/55">{child.description}</div>
                          )}
                        </Link>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </nav>

        <div className="hidden lg:block">
          <Button to="/contact" variant={solid ? 'primary' : 'primary'} className="!px-5 !py-3 text-xs">
            Get in Touch
          </Button>
        </div>

        <button
          aria-label="Toggle menu"
          onClick={() => setMobileOpen((v) => !v)}
          className={`flex size-11 items-center justify-center rounded-full border transition-colors lg:hidden ${
            solid ? 'border-navy-900/15 text-navy-950' : 'border-white/30 text-white'
          }`}
        >
          {mobileOpen ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </Container>

      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-navy-900/10 bg-white lg:hidden"
          >
            <Container className="flex flex-col gap-1 py-5">
              {navigation.map((item, i) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                >
                  <NavLink
                    to={item.to}
                    end={item.to === '/'}
                    className={({ isActive }) =>
                      `block rounded-xl px-4 py-3 text-base font-semibold ${
                        isActive ? 'bg-gold-500/10 text-gold-600' : 'text-navy-900'
                      }`
                    }
                  >
                    {item.label}
                  </NavLink>
                  {item.children && (
                    <div className="ml-4 flex flex-col border-l border-navy-900/10 pl-3">
                      {item.children.map((child) => (
                        <Link
                          key={child.to + child.label}
                          to={child.to}
                          className="rounded-lg px-3 py-2 text-sm text-navy-900/60 hover:text-navy-950"
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </motion.div>
              ))}
              <div className="mt-3">
                <Button to="/contact" className="w-full justify-center">
                  Get in Touch
                </Button>
              </div>
            </Container>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}

import { useEffect, useState } from 'react'
import { NavLink, Link, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, Check, ChevronDown, Menu, X } from 'lucide-react'
import Logo from './Logo'
import { NAV } from '../data/site'
import { DESTINATIONS } from '../data/destinations'
import { SERVICES } from '../data/services'

const linkCls = ({ isActive }) =>
  `relative py-2 text-sm font-medium transition-colors hover:text-primary ${isActive ? 'text-primary after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:bg-gold' : 'text-olive'}`

const panelAnim = { initial: { opacity: 0, y: 10 }, animate: { opacity: 1, y: 0 }, exit: { opacity: 0, y: 6 }, transition: { duration: 0.2 } }

// Services mega menu: service list on the left, details of the hovered/focused service on the right.
function ServicesPanel({ close }) {
  const [active, setActive] = useState(SERVICES[0].slug)
  const s = SERVICES.find((x) => x.slug === active)
  return (
    <div className="card grid grid-cols-[15rem_1fr] overflow-hidden shadow-2xl">
      <div className="space-y-2 border-r border-gold/40 bg-ivory p-4">
        <p className="px-1 text-xs font-semibold uppercase tracking-[0.2em] text-gold">Main Services</p>
        {SERVICES.map((x) => {
          const on = x.slug === active
          const Icon = x.icon
          return (
            <Link key={x.slug} to={`/services/${x.slug}`} onClick={close} onMouseEnter={() => setActive(x.slug)} onFocus={() => setActive(x.slug)}
              className={`flex min-h-12 items-center justify-between gap-2 rounded-xl border px-3 py-2 text-sm font-semibold transition-colors ${on ? 'border-gold bg-primary text-white' : 'border-gold/40 bg-white text-primary hover:bg-ivory'}`}>
              <span className="flex items-center gap-2"><Icon size={16} className={on ? 'text-gold' : 'text-olive'} aria-hidden="true" />{x.title}</span>
              <ArrowRight size={14} className={on ? 'text-gold' : ''} aria-hidden="true" />
            </Link>
          )
        })}
      </div>
      <div className="p-6">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div key={s.slug} initial={{ opacity: 0, x: 12 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.18 }}>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">Services</p>
            <h3 className="mt-1 text-2xl">{s.title}</h3>
            <p className="mt-2 text-sm leading-relaxed">{s.desc}</p>
            <ul className="mt-4 space-y-2">{s.points.map((p) => <li key={p} className="flex items-start gap-2 text-sm"><Check size={15} className="mt-0.5 shrink-0 text-gold" aria-hidden="true" />{p}</li>)}</ul>
            <div className="mt-5 flex flex-wrap items-center gap-4">
              <Link to={`/services/${s.slug}`} onClick={close} className="btn-primary min-h-10! px-5!">View Details</Link>
              <Link to="/services" onClick={close} className="text-sm font-semibold text-primary underline decoration-gold decoration-2 underline-offset-4">All Services</Link>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}

function DestinationsPanel({ close }) {
  return (
    <ul className="card overflow-hidden py-2 shadow-lg">
      {DESTINATIONS.map((d) => (
        <li key={d.slug}><Link to={`/destinations/${d.slug}`} onClick={close} className="block px-4 py-2 text-sm hover:bg-ivory hover:text-primary">{d.name}</Link></li>
      ))}
    </ul>
  )
}

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [menu, setMenu] = useState(null) // 'services' | 'destinations' | null
  const { pathname } = useLocation()

  useEffect(() => { setOpen(false); setMenu(null) }, [pathname])
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10)
    onScroll(); window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`sticky top-0 z-40 border-b border-gold/40 bg-ivory/95 backdrop-blur transition-shadow ${scrolled ? 'shadow-md' : ''}`}>
      <div className="container-x flex h-20 items-center justify-between gap-4">
        <Logo />
        <nav aria-label="Main navigation" className="hidden items-center gap-6 lg:flex">
          {NAV.map((n) => n.menu ? (
            <div key={n.to} className="relative" onMouseEnter={() => setMenu(n.menu)} onMouseLeave={() => setMenu(null)}
              onFocus={() => setMenu(n.menu)} onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setMenu(null) }}
              onKeyDown={(e) => { if (e.key === 'Escape') setMenu(null) }}>
              <NavLink to={n.to} end className={linkCls} aria-haspopup="true" aria-expanded={menu === n.menu}>
                <span className="inline-flex items-center gap-1">{n.label}<ChevronDown size={14} className={`transition-transform ${menu === n.menu ? 'rotate-180' : ''}`} aria-hidden="true" /></span>
              </NavLink>
              <AnimatePresence>
                {menu === n.menu && (
                  <motion.div {...panelAnim} className={`absolute left-1/2 top-full z-50 -translate-x-1/2 pt-3 ${n.menu === 'services' ? 'w-176 max-w-[calc(100vw-2rem)]' : 'w-52'}`}>
                    {n.menu === 'services' ? <ServicesPanel close={() => setMenu(null)} /> : <DestinationsPanel close={() => setMenu(null)} />}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ) : <NavLink key={n.to} to={n.to} end={n.to === '/'} className={linkCls}>{n.label}</NavLink>)}
        </nav>
        <div className="flex items-center gap-3">
          <Link to="/contact" className="btn-gold hidden border border-primary/20 sm:inline-flex">Apply Now</Link>
          <button type="button" onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? 'Close menu' : 'Open menu'}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-gold text-primary lg:hidden">
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>
      <AnimatePresence>
        {open && (
          <motion.nav id="mobile-menu" aria-label="Mobile navigation" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}
            className="max-h-[80vh] overflow-y-auto border-t border-gold/40 bg-ivory lg:hidden">
            <ul className="container-x space-y-1 py-4">
              {NAV.map((n) => (
                <li key={n.to}>
                  <NavLink to={n.to} end={n.to === '/'} className={({ isActive }) => `block rounded-lg px-3 py-3 text-base font-medium ${isActive ? 'bg-primary text-white' : 'text-olive hover:bg-white'}`}>{n.label}</NavLink>
                  {n.menu === 'services' && (
                    <ul className="ml-4 mt-1 space-y-1 border-l-2 border-gold pl-3">
                      {SERVICES.map((s) => <li key={s.slug}><Link to={`/services/${s.slug}`} className="flex min-h-11 items-center text-sm font-medium text-olive hover:text-primary">{s.title}</Link></li>)}
                    </ul>
                  )}
                </li>
              ))}
              <li className="pt-2"><Link to="/contact" className="btn-gold w-full border border-primary/20">Apply Now</Link></li>
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
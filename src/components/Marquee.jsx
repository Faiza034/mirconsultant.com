import { motion, useReducedMotion } from 'framer-motion'
import { Plane } from 'lucide-react'

const ITEMS = ['Study Options', 'Admission Guidance', 'Application Support', 'Visa Guidance', 'Germany', 'Cyprus', 'United Kingdom', 'Italy']

// Scrolling ticker of services and destinations. Edit ITEMS to change it.
export default function Marquee() {
  const reduce = useReducedMotion()
  const row = ITEMS.map((t) => (
    <li key={t} className="flex shrink-0 items-center gap-6 font-display text-lg text-white sm:text-xl">
      {t}<Plane size={18} className="rotate-45 text-gold" aria-hidden="true" />
    </li>
  ))
  return (
    <section aria-label="Our services and destinations" className="overflow-hidden border-y border-gold bg-primary py-4">
      {reduce ? (
        <ul className="container-x flex flex-wrap justify-center gap-x-6 gap-y-2">{row}</ul>
      ) : (
        <motion.ul className="flex w-max gap-6" animate={{ x: ['0%', '-50%'] }} transition={{ duration: 32, repeat: Infinity, ease: 'linear' }}>
          {row}{row.map((el, i) => <li key={`d${i}`} aria-hidden="true" className={el.props.className}>{el.props.children}</li>)}
        </motion.ul>
      )}
    </section>
  )
}
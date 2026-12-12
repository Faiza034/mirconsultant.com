import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import Reveal from './Reveal'

export default function ServiceCard({ s, delay = 0 }) {
  const Icon = s.icon
  return (
    <Reveal delay={delay} className="h-full">
      <Link
        to={`/services/${s.slug}`}
        className="group relative flex h-full flex-col items-center overflow-hidden rounded-3xl border border-gold/40 bg-white p-8 text-center shadow-sm transition duration-300 hover:-translate-y-2 hover:border-gold hover:shadow-2xl focus-visible:-translate-y-2 focus-visible:border-gold focus-visible:shadow-2xl"
      >
        {/* Gold bar that opens from the centre on hover */}
        <span
          className="absolute inset-x-0 top-0 h-1.5 origin-center scale-x-0 bg-linear-to-r from-gold via-burgundy to-gold transition-transform duration-500 group-hover:scale-x-100 group-focus-visible:scale-x-100"
          aria-hidden="true"
        />
        {/* Soft glow behind the icon */}
        <span
          className="pointer-events-none absolute -top-10 left-1/2 h-32 w-32 -translate-x-1/2 rounded-full bg-gold/15 blur-2xl transition-opacity duration-300 group-hover:opacity-100"
          aria-hidden="true"
        />

        <span className="relative mb-5 flex h-20 w-20 items-center justify-center rounded-full border border-gold bg-ivory text-olive shadow-inner transition-colors duration-300 group-hover:bg-primary group-hover:text-gold">
          <Icon size={34} aria-hidden="true" />
        </span>

        <h3 className="text-2xl">{s.title}</h3>
        <span
          className="my-3 h-0.5 w-10 bg-gold transition-all duration-300 group-hover:w-16"
          aria-hidden="true"
        />
        <p className="flex-1 text-sm leading-relaxed">{s.desc}</p>

        <span className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-full border border-primary/30 px-5 text-sm font-semibold text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-white">
          Read More
          <ArrowRight
            size={16}
            className="transition-transform duration-300 group-hover:translate-x-1"
            aria-hidden="true"
          />
        </span>
      </Link>
    </Reveal>
  )
}
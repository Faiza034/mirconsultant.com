import { Quote, Star } from 'lucide-react'
import SmartImage from './SmartImage'

// Official multi-colour Google "G" mark.
function GoogleG({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true">
      <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
      <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
      <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
      <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
    </svg>
  )
}

export default function TestimonialCard({ t }) {
  const place = t.destination || t.country
  const details = [t.program, t.year].filter(Boolean).join(' · ')
  const isGoogle = t.source === 'google' && !t.sample

  const badgeCls = 'absolute right-4 top-4 inline-flex items-center gap-1.5 rounded-full border border-gold/60 bg-ivory px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-olive'

  return (
    <figure className="card relative flex h-full flex-col p-7">
      {isGoogle && (
        t.url ? (
          <a href={t.url} target="_blank" rel="noopener noreferrer" className={badgeCls} aria-label="View this review on Google">
            <GoogleG /> Google
          </a>
        ) : (
          <span className={badgeCls}><GoogleG /> Google</span>
        )
      )}
      <Quote size={28} className="text-gold" aria-hidden="true" />
      {t.rating ? (
        <div className="mt-3 flex gap-0.5" role="img" aria-label={`Rated ${t.rating} out of 5`}>
          {[1, 2, 3, 4, 5].map((n) => (
            <Star key={n} size={16} aria-hidden="true" className={n <= t.rating ? 'fill-gold text-gold' : 'text-gold/40'} />
          ))}
        </div>
      ) : null}
      <blockquote className="mt-4 flex-1 text-sm italic leading-relaxed">{t.text}</blockquote>
      <figcaption className="mt-6 flex items-center gap-3 border-t border-gold/40 pt-4">
        <SmartImage src={t.photo} alt={`Photo of ${t.name}`} label={t.name[0]} className="h-11 w-11 rounded-full [&_span]:border-0 [&_span]:p-0" />
        <div>
          <p className="font-semibold text-primary">{t.name}</p>
          <p className="text-xs">{[place, details].filter(Boolean).join(' · ')}</p>
        </div>
      </figcaption>
    </figure>
  )
}
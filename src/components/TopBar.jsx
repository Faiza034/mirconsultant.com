import { Phone, Mail } from 'lucide-react'
import { SITE, telHref } from '../data/site'
import { useInquiry } from './InquiryModal'

export default function TopBar() {
  const { open } = useInquiry()
  return (
    <div className="bg-primary text-xs text-white sm:text-sm">
      <div className="container-x flex items-center justify-between gap-3 py-2">
        <div className="flex items-center gap-5">
          {SITE.phones.map((p, i) => (
            <a key={p} href={telHref(p)} className={`${i > 0 ? 'hidden sm:inline-flex' : 'inline-flex'} min-h-8 items-center gap-1.5 transition-colors hover:text-gold`}><Phone size={14} className="text-gold" aria-hidden="true" />{p}</a>
          ))}
          {SITE.email && <a href={`mailto:${SITE.email}`} className="hidden min-h-8 items-center gap-1.5 transition-colors hover:text-gold lg:inline-flex"><Mail size={14} className="text-gold" aria-hidden="true" />{SITE.email}</a>}
        </div>
        <button type="button" onClick={open} className="inline-flex min-h-8 items-center rounded-full bg-gold px-4 font-semibold text-primary transition-colors hover:bg-white">Request a Call Back</button>
      </div>
    </div>
  )
}
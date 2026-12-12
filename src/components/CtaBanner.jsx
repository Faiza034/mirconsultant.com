import { Link } from 'react-router-dom'
import { Phone, MessageSquare, FileCheck2, Compass, ShieldCheck } from 'lucide-react'
import Reveal from './Reveal'
import ContactForm from './ContactForm'
import { SITE, telHref } from '../data/site'

const STEPS = [
  { icon: MessageSquare, t: 'Share your details', d: 'Fill the short inquiry form or call us.' },
  { icon: Compass, t: 'Discuss your options', d: 'Our team reviews your background and goals with you.' },
  { icon: FileCheck2, t: 'Plan your next steps', d: 'Get clear information on requirements, intakes and documents.' },
]

export default function CtaBanner() {
  return (
    <section className="bg-burgundy py-16 text-white lg:py-20" aria-label="Book a consultation">
      <div className="container-x grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <Reveal className="text-center lg:text-left">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-gold">Let's Plan Your Future Together</p>
          <h2 className="text-3xl text-white! sm:text-4xl">Ready to Begin Your International Journey?</h2>
          <div className="mx-auto my-5 h-0.5 w-20 bg-gold lg:mx-0" />
          <p className="max-w-xl text-white/90 lg:max-w-none">
            Take the first step towards your educational future. Connect with MIR Education &amp; Immigration Consultants for personalized study guidance.
          </p>

          <ol className="mt-7 space-y-4 text-left">
            {STEPS.map(({ icon: I, t, d }, i) => (
              <li key={t} className="flex items-start gap-4">
                <span className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-gold bg-white/5 text-gold">
                  <I size={18} aria-hidden="true" />
                  <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-gold text-[11px] font-bold text-primary">{i + 1}</span>
                </span>
                <span>
                  <span className="block font-semibold text-white">{t}</span>
                  <span className="block text-sm text-white/80">{d}</span>
                </span>
              </li>
            ))}
          </ol>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
            <Link to="/contact#inquiry" className="btn-gold">Book Your Consultation</Link>
            <a
              href={telHref(SITE.phones[0])}
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-gold px-6 text-sm font-semibold text-white transition-colors hover:bg-gold hover:text-primary"
            >
              <Phone size={16} aria-hidden="true" />
              Call {SITE.phones[0]}
            </a>
          </div>

          <p className="mt-6 flex items-center justify-center gap-2 text-xs text-white/70 lg:justify-start">
            <ShieldCheck size={14} className="shrink-0 text-gold" aria-hidden="true" />
            Your details are kept confidential. We never promise admissions or visa outcomes.
          </p>
        </Reveal>

        <Reveal delay={0.1} className="mx-auto w-full max-w-md lg:ml-auto">
          <ContactForm compact idPrefix="cta-" />
        </Reveal>
      </div>
    </section>
  )
}
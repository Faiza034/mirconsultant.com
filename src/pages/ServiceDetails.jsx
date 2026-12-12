import { Link, useParams } from 'react-router-dom'
import { ArrowRight, Check, Lightbulb, MapPin, MessageCircle, Phone, Plus, ShieldCheck } from 'lucide-react'
import Seo from '../components/Seo'
import PageHeader from '../components/PageHeader'
import Reveal from '../components/Reveal'
import CtaBanner from '../components/CtaBanner'
import NotFound from './NotFound'
import { SERVICES } from '../data/services'
import { SITE, WHATSAPP_URL, telHref } from '../data/site'

function SectionTitle({ title, desc, left = false }) {
  return (
    <div className={`mb-10 max-w-2xl ${left ? 'text-left' : 'mx-auto text-center'}`}>
      <h2 className="text-3xl sm:text-4xl">{title}</h2>
      <div className={`mt-4 h-0.5 w-16 bg-gold ${left ? '' : 'mx-auto'}`} />
      {desc && <p className="mt-4 text-lg">{desc}</p>}
    </div>
  )
}

function CheckList({ items, onDark = false }) {
  return (
    <ul className="mt-5 space-y-3">
      {items.map((p) => (
        <li key={p} className="flex items-start gap-3">
          <span className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full ${onDark ? 'bg-gold text-primary' : 'bg-primary text-gold'}`}>
            <Check size={14} strokeWidth={3} aria-hidden="true" />
          </span>
          <span className={onDark ? 'text-white/90' : ''}>{p}</span>
        </li>
      ))}
    </ul>
  )
}

export default function ServiceDetails() {
  const { slug } = useParams()
  const s = SERVICES.find((x) => x.slug === slug)
  if (!s) return <NotFound />
  const Icon = s.icon
  const others = SERVICES.filter((x) => x.slug !== s.slug)

  return (
    <>
      <Seo
        title={`${s.title} | MIR Education & Immigration Consultants`}
        description={s.desc}
        path={`/services/${s.slug}`}
      />
      <PageHeader eyebrow="Our Services" title={s.title} desc={s.desc} image={s.image} />

      {/* About + What this includes */}
      <section className="bg-ivory py-12 sm:py-16">
        <div className="container-x grid items-start gap-8 lg:grid-cols-5 lg:gap-12">
          <Reveal className="lg:col-span-3">
            <span className="mb-5 flex h-16 w-16 items-center justify-center rounded-full border-2 border-gold bg-white text-primary shadow-sm">
              <Icon size={30} aria-hidden="true" />
            </span>
            <h2 className="text-3xl sm:text-4xl">About Study Abroad</h2>
            <div className="mt-4 h-0.5 w-16 bg-gold" />
            <p className="mt-5 text-lg leading-relaxed">{s.longDesc}</p>
            <div className="mt-6 flex items-start gap-3 rounded-xl border border-gold/50 bg-white p-4 text-sm leading-relaxed">
              <ShieldCheck size={22} className="mt-0.5 shrink-0 text-primary" aria-hidden="true" />
              <p>
                Visa decisions are made only by the embassy or immigration authority of each country. We guide you so your application is complete and well prepared.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-2">
            <div className="rounded-2xl bg-primary p-7 text-white shadow-xl sm:p-9">
              <h2 className="text-2xl text-white!">What This Includes</h2>
              <div className="mt-3 h-0.5 w-12 bg-gold" />
              <CheckList items={s.points} onDark />
              <div className="mt-8 flex flex-col gap-3">
                <a href={telHref(SITE.phones[0])} className="btn-gold">
                  <Phone size={16} aria-hidden="true" />
                  Call {SITE.phones[0]}
                </a>
                <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="btn-outline-light">
                  <MessageCircle size={16} aria-hidden="true" />
                  Message us on WhatsApp
                </a>
                <Link to="/contact#inquiry" className="btn-outline-light">
                  Book Your Consultation
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* What we provide */}
      {s.provides && (
        <section className="bg-white py-12 sm:py-16">
          <div className="container-x">
            <SectionTitle title="What We Provide" desc="Two kinds of support, so you are guided from your first question to your final documents." />
            <div className="grid gap-6 md:grid-cols-2">
              {s.provides.map((g, i) => (
                <Reveal key={g.title} delay={i * 0.1} className="overflow-hidden rounded-2xl border border-gold/40 bg-ivory shadow-sm">
                  <div className="bg-primary px-6 py-5 sm:px-8">
                    <h3 className="text-2xl text-gold!">{g.title}</h3>
                  </div>
                  <div className="p-6 sm:p-8">
                    <p className="leading-relaxed">{g.desc}</p>
                    <CheckList items={g.items} />
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Steps */}
      {s.steps && (
        <section className="bg-ivory py-12 sm:py-16">
          <div className="container-x">
            <SectionTitle title="Your Path, Step by Step" desc="A simple route from your first conversation to your departure plan." />
            <ol className="relative grid gap-8 sm:grid-cols-2 lg:grid-cols-5 lg:gap-4">
              <span className="absolute left-[10%] right-[10%] top-6 hidden h-px bg-gold/60 lg:block" aria-hidden="true" />
              {s.steps.map((st, i) => (
                <Reveal as="li" key={st.title} delay={i * 0.08} className="relative flex flex-col items-center text-center">
                  <span className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full border-2 border-gold bg-primary font-display text-lg font-semibold text-gold">
                    {i + 1}
                  </span>
                  <h3 className="mt-4 text-lg">{st.title}</h3>
                  <p className="mt-1 max-w-[16rem] text-sm leading-relaxed">{st.text}</p>
                </Reveal>
              ))}
            </ol>
          </div>
        </section>
      )}

      {/* Destinations */}
      {s.destinations && (
        <section className="bg-white py-12 sm:py-16">
          <div className="container-x">
            <SectionTitle title="Popular Study Destinations" desc="Requirements differ by country and university, so we confirm yours in your consultation." />
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {s.destinations.map((d) => (
                <Reveal key={d.name} className="rounded-2xl border border-gold/40 border-t-4 border-t-gold bg-ivory p-6 transition-colors hover:border-primary hover:border-t-primary">
                  <h3 className="flex items-center gap-3 text-xl">
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary text-gold">
                      <MapPin size={16} aria-hidden="true" />
                    </span>
                    {d.name}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed">{d.note}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Documents + tips */}
      {(s.documents || s.tips) && (
        <section className="bg-ivory py-12 sm:py-16">
          <div className="container-x grid items-start gap-6 lg:grid-cols-2 lg:gap-8">
            {s.documents && (
              <Reveal className="rounded-2xl border border-gold/40 bg-white p-7 shadow-sm sm:p-9">
                <h2 className="text-2xl sm:text-3xl">Typical Documents</h2>
                <div className="mt-3 h-0.5 w-12 bg-gold" />
                <CheckList items={s.documents} />
                <p className="mt-6 rounded-lg bg-ivory p-3 text-xs leading-relaxed">
                  Your exact checklist depends on the country& university.We will confirm during consultation.
                </p>
              </Reveal>
            )}
            {s.tips && (
              <Reveal delay={0.1} className="rounded-2xl border border-gold/40 border-l-4 border-l-burgundy bg-white p-7 shadow-sm sm:p-9">
                <h2 className="flex items-center gap-3 text-2xl sm:text-3xl">
                  <Lightbulb size={26} className="text-gold" aria-hidden="true" />
                  Helpful Tips
                </h2>
                <div className="mt-3 h-0.5 w-12 bg-gold" />
                <CheckList items={s.tips} />
              </Reveal>
            )}
          </div>
        </section>
      )}

      {/* FAQs + other services (side column) */}
      {(s.faqs || others.length > 0) && (
        <section className="bg-white py-12 sm:py-16">
          <div className={`container-x grid items-start gap-10 ${s.faqs && others.length > 0 ? 'lg:grid-cols-3 lg:gap-12' : ''}`}>
            {s.faqs && (
              <div className={others.length > 0 ? 'lg:col-span-2' : 'mx-auto max-w-3xl'}>
                <SectionTitle left title="Frequently Asked Questions" desc="Not ready to call? Here are answers to common questions." />
                <Reveal className="space-y-3">
                  {s.faqs.map((f) => (
                    <details key={f.q} className="group rounded-xl border border-gold/40 bg-ivory open:bg-white open:shadow-sm">
                      <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 px-5 py-3 font-medium text-primary marker:content-none">
                        {f.q}
                        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary text-gold transition-transform group-open:rotate-45">
                          <Plus size={16} aria-hidden="true" />
                        </span>
                      </summary>
                      <p className="px-5 pb-5 leading-relaxed">{f.a}</p>
                    </details>
                  ))}
                </Reveal>
              </div>
            )}

            {others.length > 0 && (
              <aside className={`space-y-4 ${s.faqs ? 'lg:sticky lg:top-28' : 'mx-auto w-full max-w-md'}`}>
                <div className="rounded-2xl bg-primary p-6 text-white shadow-lg sm:p-7">
                  <h2 className="text-2xl !text-white">Other Services</h2>
                  <div className="mt-3 h-0.5 w-12 bg-gold" />
                  <ul className="mt-5 space-y-3">
                    {others.map((x) => {
                      const OtherIcon = x.icon
                      return (
                        <li key={x.slug}>
                          <Link to={`/services/${x.slug}`} className="group flex items-start gap-3 rounded-xl border border-white/20 p-4 transition-colors hover:border-gold hover:bg-white/5">
                            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gold text-primary">
                              <OtherIcon size={18} aria-hidden="true" />
                            </span>
                            <span>
                              <span className="flex items-center gap-2 font-display text-lg text-gold">
                                {x.title}
                                <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" aria-hidden="true" />
                              </span>
                              <span className="mt-1 block text-sm leading-relaxed text-white/85">{x.desc}</span>
                            </span>
                          </Link>
                        </li>
                      )
                    })}
                  </ul>
                </div>
                <Link to="/contact#inquiry" className="btn-primary w-full">Book Your Consultation</Link>
              </aside>
            )}
          </div>
        </section>
      )}

      <CtaBanner />
    </>
  )
}
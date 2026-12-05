import { Link, useParams } from 'react-router-dom'
import { Check } from 'lucide-react'
import Seo from '../components/Seo'
import PageHeader from '../components/PageHeader'
import Reveal from '../components/Reveal'
import CtaBanner from '../components/CtaBanner'
import NotFound from './NotFound'
import { SERVICES } from '../data/services'

export default function ServiceDetails() {
  const { slug } = useParams()
  const s = SERVICES.find((x) => x.slug === slug)
  if (!s) return <NotFound />
  const Icon = s.icon
  return (
    <>
      <Seo title={`${s.title} | MIR Education & Immigration Consultants`} description={s.desc} path={`/services/${s.slug}`} />
      <PageHeader eyebrow="Our Services" title={s.title} desc={s.desc} />
      <section className="section">
        <div className="container-x grid gap-10 lg:grid-cols-3">
          <div className="space-y-6 lg:col-span-2">
            <Reveal className="card p-7 sm:p-10">
              <span className="mb-4 flex h-16 w-16 items-center justify-center rounded-full border border-gold bg-ivory text-olive"><Icon size={30} aria-hidden="true" /></span>
              <h2 className="text-2xl">About This Service</h2>
              <p className="mt-3 leading-relaxed">{s.longDesc}</p>
            </Reveal>
            <Reveal className="card p-7 sm:p-10">
              <h2 className="text-2xl">What This Includes</h2>
              <ul className="mt-4 space-y-3">{s.points.map((p) => <li key={p} className="flex items-start gap-3"><Check size={18} className="mt-0.5 shrink-0 text-gold" aria-hidden="true" />{p}</li>)}</ul>
            </Reveal>
            <p className="text-xs">Admission and visa decisions are made by universities and government authorities. MIR provides guidance only and cannot guarantee outcomes.</p>
          </div>
          <aside className="h-fit space-y-4 lg:sticky lg:top-28">
            <div className="card p-6">
              <h2 className="text-xl">Other Services</h2>
              <ul className="mt-3 space-y-1">{SERVICES.filter((x) => x.slug !== s.slug).map((x) => <li key={x.slug}><Link to={`/services/${x.slug}`} className="flex min-h-11 items-center font-medium hover:text-primary">{x.title}</Link></li>)}</ul>
            </div>
            <Link to="/contact#inquiry" className="btn-primary w-full">Book Your Consultation</Link>
          </aside>
        </div>
      </section>
      <CtaBanner />
    </>
  )
}
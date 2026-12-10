import { useState } from 'react'
import { Send, User, Phone, MapPin, Mail, MessageSquare } from 'lucide-react'
import { SERVICES } from '../data/services'

const field =
  'w-full rounded-xl border border-gold/50 bg-white py-3 pl-11 pr-4 text-sm text-olive placeholder:text-olive/50 outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20'

export default function QuickInquiryForm() {
  const [data, setData] = useState({ name: '', phone: '', city: '', email: '', interest: '', message: '' })
  const [sent, setSent] = useState(false)

  const onChange = (e) => setData((d) => ({ ...d, [e.target.name]: e.target.value }))

  const onSubmit = (e) => {
    e.preventDefault()
    // TODO: yahan apni existing form wali submit logic / API call lagayein
    console.log(data)
    setSent(true)
  }

  return (
    <div className="overflow-hidden rounded-3xl border border-gold/40 bg-white shadow-xl">
      <div className="bg-primary px-6 py-5 sm:px-8">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">Free Consultation</p>
        <h3 className="mt-1 font-serif text-2xl text-white">Get Free Guidance Today</h3>
        <p className="mt-1 text-sm text-white/70">Fill in your details and our team will contact you shortly.</p>
      </div>

      {sent ? (
        <div className="px-8 py-14 text-center">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-primary text-white">
            <Send size={24} />
          </div>
          <h4 className="font-serif text-xl text-primary">Thank you!</h4>
          <p className="mt-2 text-sm text-olive">We have received your inquiry and will get back to you soon.</p>
        </div>
      ) : (
        <form onSubmit={onSubmit} className="grid gap-4 p-6 sm:grid-cols-2 sm:p-8">
          <div className="relative">
            <User size={17} className="absolute left-4 top-1/2 -translate-y-1/2 text-gold" />
            <input name="name" value={data.name} onChange={onChange} required placeholder="Full name" className={field} />
          </div>
          <div className="relative">
            <Phone size={17} className="absolute left-4 top-1/2 -translate-y-1/2 text-gold" />
            <input name="phone" value={data.phone} onChange={onChange} required type="tel" placeholder="WhatsApp number" className={field} />
          </div>
          <div className="relative">
            <MapPin size={17} className="absolute left-4 top-1/2 -translate-y-1/2 text-gold" />
            <input name="city" value={data.city} onChange={onChange} required placeholder="City" className={field} />
          </div>
          <div className="relative">
            <Mail size={17} className="absolute left-4 top-1/2 -translate-y-1/2 text-gold" />
            <input name="email" value={data.email} onChange={onChange} type="email" placeholder="Email (optional)" className={field} />
          </div>
          <select
            name="interest"
            value={data.interest}
            onChange={onChange}
            required
            className="w-full rounded-xl border border-gold/50 bg-white px-4 py-3 text-sm text-olive outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20 sm:col-span-2"
          >
            <option value="">I am interested in...</option>
            {SERVICES.map((s) => (
              <option key={s.slug} value={s.title}>{s.title}</option>
            ))}
          </select>
          <div className="relative sm:col-span-2">
            <MessageSquare size={17} className="absolute left-4 top-4 text-gold" />
            <textarea name="message" value={data.message} onChange={onChange} rows={3} placeholder="Your message (optional)" className={`${field} resize-none`} />
          </div>
          <button type="submit" className="btn-gold sm:col-span-2 inline-flex items-center justify-center gap-2 border border-primary/20">
            Request Free Consultation <Send size={16} />
          </button>
          <p className="text-center text-xs text-olive/70 sm:col-span-2">Your information is kept private and used only to contact you.</p>
        </form>
      )}
    </div>
  )
}


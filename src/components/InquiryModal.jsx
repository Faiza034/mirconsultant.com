import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { X, MessageCircle, Check, AlertCircle } from 'lucide-react'
import { DESTINATIONS } from '../data/destinations'
import { SITE } from '../data/site'

const Ctx = createContext({ open: () => {} })
export const useInquiry = () => useContext(Ctx)

const EMPTY = { name: '', whatsapp: '', message: '' }

// Wrap the app once; any component can call `const { open } = useInquiry()` to show the call-back popup.
export function InquiryProvider({ children }) {
  const [isOpen, setIsOpen] = useState(false)
  const open = useCallback(() => setIsOpen(true), [])
  const close = useCallback(() => setIsOpen(false), [])
  return (
    <Ctx.Provider value={{ open }}>
      {children}
      <InquiryModal isOpen={isOpen} onClose={close} />
    </Ctx.Provider>
  )
}

function validate(v) {
  const e = {}
  if (!v.name.trim()) e.name = 'Please enter your name.'
  const d = v.whatsapp.replace(/\D/g, '')
  if (!v.whatsapp.trim()) e.whatsapp = 'Please enter your WhatsApp number.'
  else if (d.length < 10 || d.length > 15) e.whatsapp = 'Please enter a valid number (10–15 digits).'
  return e
}

function InquiryModal({ isOpen, onClose }) {
  const [v, setV] = useState(EMPTY)
  const [errors, setErrors] = useState({})
  const [done, setDone] = useState(false)
  const panel = useRef(null)
  const lastFocus = useRef(null)

  useEffect(() => {
    if (!isOpen) return
    lastFocus.current = document.activeElement
    setV(EMPTY); setErrors({}); setDone(false)
    document.body.style.overflow = 'hidden'
    const t = setTimeout(() => panel.current?.querySelector('input')?.focus(), 80)
    return () => { clearTimeout(t); document.body.style.overflow = ''; lastFocus.current?.focus?.() }
  }, [isOpen])

  useEffect(() => {
    if (!isOpen) return
    const onKeyDown = (e) => {
      if (e.key === 'Escape') return onClose()
      if (e.key !== 'Tab' || !panel.current) return
      const f = [...panel.current.querySelectorAll('button, input, select, textarea, a[href]')].filter((x) => !x.disabled)
      if (!f.length) return
      const first = f[0], last = f[f.length - 1]
      if (!panel.current.contains(document.activeElement)) { e.preventDefault(); first.focus() }
      else if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus() }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus() }
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [isOpen, onClose])

  useEffect(() => { if (done) panel.current?.querySelector('a[href]')?.focus() }, [done])

  const set = (k) => (e) => { setV((p) => ({ ...p, [k]: e.target.value })); if (errors[k]) setErrors((p) => ({ ...p, [k]: undefined })) }
  // DEMO FLOW: nothing is sent anywhere. Connect a backend/email service here to go live.
  const submit = (e) => { e.preventDefault(); const errs = validate(v); setErrors(errs); if (!Object.keys(errs).length) setDone(true) }
  const wa = `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(`${SITE.whatsappMessage}\n\nName: ${v.name}\nDestination: ${v.destination}${v.message ? `\nMessage: ${v.message}` : ''}`)}`
  const err = (k) => errors[k] && <p id={`cb-${k}-err`} role="alert" className="mt-1 flex items-center gap-1 text-xs font-medium text-burgundy"><AlertCircle size={12} aria-hidden="true" />{errors[k]}</p>
  const lbl = 'mb-1.5 block text-sm font-medium text-primary'

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-60 flex items-end justify-center p-4 sm:items-center">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} className="absolute inset-0 bg-primary/70 backdrop-blur-sm" aria-hidden="true" />
          <motion.div ref={panel} role="dialog" aria-modal="true" aria-labelledby="cb-title"
            initial={{ opacity: 0, y: 40, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 30, scale: 0.97 }} transition={{ duration: 0.25 }}
            className="card relative max-h-[92vh] w-full max-w-md overflow-y-auto">
            <div className="bg-primary px-6 py-5">
              <button type="button" onClick={onClose} aria-label="Close" className="absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-full border border-gold/60 text-white transition hover:bg-gold hover:text-primary"><X size={18} /></button>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">MIR Education Consultants</p>
              <h2 id="cb-title" className="mt-1 text-2xl text-white!">Request a Call Back</h2>
            </div>
            {done ? (
              <div role="status" className="p-6 text-center">
                <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 260, damping: 16 }} className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border-2 border-gold bg-ivory text-primary"><Check size={28} aria-hidden="true" /></motion.span>
                <p className="mt-4 text-sm leading-relaxed">Demo mode: this form is not yet connected to email or a database, so <strong>your request has not been sent</strong>. Continue on WhatsApp with your details pre-filled, or call {SITE.phones.join(' / ')}.</p>
                <a href={wa} target="_blank" rel="noopener noreferrer" className="btn-primary mt-5 w-full"><MessageCircle size={18} aria-hidden="true" />Continue on WhatsApp</a>
              </div>
            ) : (
              <form onSubmit={submit} noValidate className="space-y-4 p-6">
                <div><label htmlFor="cb-name" className={lbl}>Name *</label><input id="cb-name" type="text" autoComplete="name" value={v.name} onChange={set('name')} aria-invalid={!!errors.name} aria-describedby={errors.name ? 'cb-name-err' : undefined} className="field" placeholder="Your name" />{err('name')}</div>
                <div><label htmlFor="cb-whatsapp" className={lbl}>WhatsApp Number *</label><input id="cb-whatsapp" type="tel" autoComplete="tel" value={v.whatsapp} onChange={set('whatsapp')} aria-invalid={!!errors.whatsapp} aria-describedby={errors.whatsapp ? 'cb-whatsapp-err' : undefined} className="field" placeholder="03XX XXXXXXX" />{err('whatsapp')}</div>
                <div><label htmlFor="cb-destination" className={lbl}>Preferred Destination *</label>
                  <select id="cb-destination" value={v.destination} onChange={set('destination')} aria-invalid={!!errors.destination} aria-describedby={errors.destination ? 'cb-destination-err' : undefined} className="field">
                    <option value="">Select a destination</option>{DESTINATIONS.map((d) => <option key={d.slug} value={d.name}>{d.name}</option>)}<option value="Not sure yet">Not sure yet</option>
                  </select>{err('destination')}</div>
                <div><label htmlFor="cb-message" className={lbl}>Message (optional)</label><textarea id="cb-message" rows={3} value={v.message} onChange={set('message')} className="field resize-y" placeholder="Anything you’d like us to know" /></div>
                <motion.button type="submit" whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="btn-primary w-full">Request Call Back</motion.button>
                <p className="text-xs">Demo version: details are checked in your browser only.</p>
              </form>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
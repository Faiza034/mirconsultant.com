import { createContext, useContext, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { AlertCircle, ArrowLeft, ArrowRight, Check, GraduationCap, Send, User, Plane } from 'lucide-react'
import { DESTINATIONS } from '../data/destinations'
import { SITE } from '../data/site'

const SHEET_URL = import.meta.env.VITE_SHEET_URL
const THIS_YEAR = new Date().getFullYear()
const EMPTY = {
  name: '', city: '', age: '', email: '', whatsapp: '',
  qualification: '', passYear: '', gradeType: 'percentage', cgpaScale: '4', gradeValue: '', langTest: '', langScore: '',
  destination: '', program: '', message: '',
}
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const QUALIFICATIONS = ['Matric / O-Level', 'Intermediate / A-Level', 'Diploma', 'Bachelor’s Degree', 'Master’s Degree', 'Other']
const LANG_TESTS = ['IELTS', 'TOEFL', 'PTE', 'Duolingo English Test', 'German (e.g. Goethe / TestDaF)', 'Other']
const STEPS = [
  { title: 'Personal Details', icon: User },
  { title: 'Education', icon: GraduationCap },
  { title: 'Study Plan', icon: Plane },
]

// Prefix for element ids, so two forms on one page never share ids.
const IdCtx = createContext('')

// Returns an object of errors for the fields on the given step.
function validateStep(step, v) {
  const e = {}
  if (step === 0) {
    if (!v.name.trim()) e.name = 'Please enter your full name.'
    if (!v.city.trim()) e.city = 'Please enter your city.'
    const age = Number(v.age)
    if (!v.age) e.age = 'Please enter your age.'
    else if (!Number.isInteger(age) || age < 15 || age > 70) e.age = 'Please enter a valid age (15–70).'
    if (!v.email.trim()) e.email = 'Please enter your email address.'
    else if (!EMAIL_RE.test(v.email.trim())) e.email = 'Please enter a valid email address.'
    const digits = v.whatsapp.replace(/\D/g, '')
    if (!v.whatsapp.trim()) e.whatsapp = 'Please enter your WhatsApp number.'
    else if (digits.length < 10 || digits.length > 15) e.whatsapp = 'Please enter a valid number (10–15 digits).'
  }
  if (step === 1) {
    if (!v.qualification) e.qualification = 'Please select your last qualification.'
    const yr = Number(v.passYear)
    if (!v.passYear) e.passYear = 'Please enter the passing year.'
    else if (!Number.isInteger(yr) || yr < 1980 || yr > THIS_YEAR + 6) e.passYear = `Enter a year between 1980 and ${THIS_YEAR + 6} (expected year if studying).`
    const g = Number(v.gradeValue)
    const max = v.gradeType === 'percentage' ? 100 : Number(v.cgpaScale)
    if (!v.gradeValue) e.gradeValue = v.gradeType === 'percentage' ? 'Please enter your percentage.' : 'Please enter your CGPA.'
    else if (!(g > 0 && g <= max)) e.gradeValue = `Enter a value above 0 and up to ${max}.`
    if (v.langTest && !v.langScore.trim()) e.langScore = 'Please enter your score or band.'
  }
  if (step === 2) {
    if (!v.destination) e.destination = 'Please choose a destination.'
    if (!v.message.trim()) e.message = 'Please write a short message.'
  }
  return e
}

// Defined OUTSIDE the form component so inputs keep focus while typing.
function Field({ id, label, error, hint, children, className = '' }) {
  const pre = useContext(IdCtx)
  return (
    <div className={className}>
      <label htmlFor={pre + id} className="mb-1.5 block text-sm font-medium text-primary">{label}</label>
      {children}
      {hint && !error && <p className="mt-1 text-xs opacity-80">{hint}</p>}
      <AnimatePresence>
        {error && (
          <motion.p id={`${pre}${id}-err`} role="alert" initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
            className="mt-1 flex items-center gap-1 text-xs font-medium text-burgundy">
            <AlertCircle size={12} aria-hidden="true" />{error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  )
}

export default function ContactForm({ compact = false, idPrefix = '' }) {
  const [v, setV] = useState(EMPTY)
  const [errors, setErrors] = useState({})
  const [step, setStep] = useState(0)
  const [dir, setDir] = useState(1)
  const [done, setDone] = useState(false)
  const [status, setStatus] = useState('idle') // idle | sending | error
  const [hp, setHp] = useState('') // honeypot: real users never fill this
  const [shake, setShake] = useState(0)
  const formRef = useRef(null)

  const pre = idPrefix
  // compact = single narrow column; normal = responsive 6-column grid
  const sp = (cls) => (compact ? '' : cls)
  const grid = compact ? 'grid grid-cols-1 gap-4' : 'grid gap-5 sm:grid-cols-2 lg:grid-cols-6'
  const inner = compact ? 'grid grid-cols-1 gap-4' : 'grid gap-5 sm:grid-cols-2'

  const set = (k) => (e) => {
    setV((p) => ({ ...p, [k]: e.target.value }))
    if (errors[k]) setErrors((p) => ({ ...p, [k]: undefined }))
  }
  const a = (id) => ({ id: pre + id, name: id, 'aria-invalid': !!errors[id], 'aria-describedby': errors[id] ? `${pre}${id}-err` : undefined })
  const bad = (id) => (errors[id] ? '!border-burgundy' : '')

  const next = () => {
    const errs = validateStep(step, v)
    setErrors(errs)
    if (Object.keys(errs).length) {
      setShake((s) => s + 1)
      requestAnimationFrame(() => formRef.current?.querySelector('[aria-invalid="true"]')?.focus())
      return
    }
    setDir(1); setStep((s) => s + 1)
  }
  const back = () => { setDir(-1); setErrors({}); setStep((s) => s - 1) }

  const grade = v.gradeType === 'percentage' ? `${v.gradeValue}%` : `${v.gradeValue} CGPA (out of ${v.cgpaScale})`

  const onSubmit = async (e) => {
    e.preventDefault()
    if (step < STEPS.length - 1) return next()
    if (status === 'sending') return

    const errs = validateStep(2, v)
    setErrors(errs)
    if (Object.keys(errs).length) { setShake((s) => s + 1); return }

    // Bots fill hidden fields: pretend success, send nothing
    if (hp) { setDone(true); return }

    if (!SHEET_URL) { setStatus('error'); return }

    setStatus('sending')

    // Keys below match the Google Apps Script FIELD_KEYS exactly
    const payload = {
      fullName: v.name.trim(),
      city: v.city.trim(),
      age: v.age,
      email: v.email.trim(),
      whatsapp: v.whatsapp.trim(),
      qualification: v.qualification,
      passingYear: v.passYear,
      resultType: v.gradeType === 'percentage' ? 'Percentage' : 'CGPA',
      resultValue: grade,
      languageTest: v.langTest ? `${v.langTest} – ${v.langScore.trim()}` : 'Not taken yet',
      destination: v.destination,
      program: v.program.trim(),
      message: v.message.trim(),
    }

    try {
      await fetch(SHEET_URL, {
        method: 'POST',
        body: new URLSearchParams(payload),
        mode: 'no-cors',
      })
      setStatus('idle')
      setDone(true)
    } catch {
      setStatus('error')
    }
  }

  if (done) {
    return (
      <motion.div role="status" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} className="card overflow-hidden text-center">
        <div className={`bg-primary px-6 ${compact ? 'py-6' : 'py-8'}`}>
          <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 260, damping: 16 }}
            className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border-2 border-gold bg-ivory text-primary"><Check size={32} aria-hidden="true" /></motion.span>
          <h3 className="mt-4 text-2xl text-white!">Inquiry Submitted!</h3>
        </div>
        <div className={compact ? 'p-5' : 'p-6 sm:p-8'}>
          <p className="text-sm leading-relaxed">
            Thank you{v.name ? `, ${v.name.trim().split(' ')[0]}` : ''}. Our consultant will contact you shortly on WhatsApp or email.
            For urgent queries, please call {SITE.phones.join(' / ')}.
          </p>
          <div className="mt-6 flex justify-center">
            <button type="button" onClick={() => { setV(EMPTY); setErrors({}); setStep(0); setDir(1); setHp(''); setStatus('idle'); setDone(false) }} className="btn-outline">
              Submit Another Inquiry
            </button>
          </div>
        </div>
      </motion.div>
    )
  }

  const Icon = STEPS[step].icon
  const sending = status === 'sending'
  return (
    <IdCtx.Provider value={pre}>
      <form ref={formRef} onSubmit={onSubmit} noValidate aria-label="Inquiry form" className="card relative overflow-hidden">
        {/* Honeypot (hidden from real users) */}
        <input
          type="text" name="website" value={hp} onChange={(e) => setHp(e.target.value)}
          tabIndex={-1} autoComplete="off" aria-hidden="true"
          style={{ position: 'absolute', left: '-9999px', width: 1, height: 1, opacity: 0 }}
        />

        {/* Header + animated progress */}
        <div className={`bg-primary ${compact ? 'px-5 pb-4 pt-5' : 'px-6 pb-5 pt-6 sm:px-8'}`}>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">Consultation Inquiry</p>
          <div className={`flex items-center ${compact ? 'mt-3' : 'mt-4'}`}>
            {STEPS.map((s, i) => (
              <div key={s.title} className="flex flex-1 items-center last:flex-none">
                <motion.span animate={{ scale: i === step ? 1.12 : 1 }} aria-current={i === step ? 'step' : undefined}
                  className={`flex shrink-0 items-center justify-center rounded-full border-2 text-sm font-semibold transition-colors ${compact ? 'h-8 w-8' : 'h-9 w-9'} ${i < step ? 'border-gold bg-gold text-primary' : i === step ? 'border-gold bg-ivory text-primary' : 'border-white/40 text-white/60'}`}>
                  {i < step ? <Check size={16} aria-label="completed" /> : i + 1}
                </motion.span>
                {i < STEPS.length - 1 && (
                  <span className="mx-2 h-0.5 flex-1 overflow-hidden rounded bg-white/25">
                    <motion.span className="block h-full bg-gold" initial={false} animate={{ width: i < step ? '100%' : '0%' }} transition={{ duration: 0.5 }} />
                  </span>
                )}
              </div>
            ))}
          </div>
          <p className={`flex items-center gap-2 font-display text-white ${compact ? 'mt-3 text-lg' : 'mt-4 text-xl'}`}><Icon size={20} className="text-gold" aria-hidden="true" />Step {step + 1} of {STEPS.length}: {STEPS[step].title}</p>
        </div>

        <motion.div key={shake} animate={shake ? { x: [0, -8, 8, -6, 6, 0] } : {}} transition={{ duration: 0.4 }} className={compact ? 'p-5' : 'p-6 sm:p-8'}>
          <AnimatePresence mode="wait" custom={dir} initial={false}>
            <motion.div key={step} custom={dir}
              variants={{ enter: (d) => ({ opacity: 0, x: d * 40 }), center: { opacity: 1, x: 0 }, exit: (d) => ({ opacity: 0, x: d * -40 }) }}
              initial="enter" animate="center" exit="exit" transition={{ duration: 0.25 }} className={compact ? 'space-y-4' : 'space-y-5'}>

              {step === 0 && (
                <div className={grid}>
                  <Field className={sp('sm:col-span-2 lg:col-span-2')} id="name" label="Full Name *" error={errors.name}><input {...a('name')} type="text" autoComplete="name" value={v.name} onChange={set('name')} className={`field ${bad('name')}`} placeholder="Your full name" /></Field>
                  <Field className={sp('lg:col-span-2')} id="city" label="City *" error={errors.city}><input {...a('city')} type="text" autoComplete="address-level2" value={v.city} onChange={set('city')} className={`field ${bad('city')}`} placeholder="e.g. Lahore" /></Field>
                  <Field className={sp('lg:col-span-2')} id="age" label="Age *" error={errors.age}><input {...a('age')} type="number" inputMode="numeric" min="15" max="70" value={v.age} onChange={set('age')} className={`field ${bad('age')}`} placeholder="e.g. 21" /></Field>
                  <Field className={sp('lg:col-span-3')} id="email" label="Email Address *" error={errors.email}><input {...a('email')} type="email" autoComplete="email" value={v.email} onChange={set('email')} className={`field ${bad('email')}`} placeholder="you@example.com" /></Field>
                  <Field className={sp('lg:col-span-3')} id="whatsapp" label="WhatsApp Number *" error={errors.whatsapp}><input {...a('whatsapp')} type="tel" autoComplete="tel" value={v.whatsapp} onChange={set('whatsapp')} className={`field ${bad('whatsapp')}`} placeholder="03XX XXXXXXX" /></Field>
                </div>
              )}

              {step === 1 && (
                <div className={grid}>
                  <Field className={sp('lg:col-span-3')} id="qualification" label="Last Qualification *" error={errors.qualification}>
                    <select {...a('qualification')} value={v.qualification} onChange={set('qualification')} className={`field ${bad('qualification')}`}>
                      <option value="">Select qualification</option>{QUALIFICATIONS.map((q) => <option key={q}>{q}</option>)}
                    </select>
                  </Field>
                  <Field className={sp('lg:col-span-3')} id="passYear" label="Passing Year *" error={errors.passYear} hint="Expected year if still studying">
                    <input {...a('passYear')} type="number" inputMode="numeric" value={v.passYear} onChange={set('passYear')} className={`field ${bad('passYear')}`} placeholder={`e.g. ${THIS_YEAR - 1}`} />
                  </Field>
                  <div className={sp('sm:col-span-2 lg:col-span-3')}>
                    <span className="mb-1.5 block text-sm font-medium text-primary">Result *</span>
                    <div className="mb-3 inline-flex rounded-full border border-gold p-1" role="group" aria-label="Result type">
                      {[['percentage', 'Percentage'], ['cgpa', 'CGPA']].map(([k, l]) => (
                        <button key={k} type="button" aria-pressed={v.gradeType === k} onClick={() => { setV((p) => ({ ...p, gradeType: k, gradeValue: '' })); setErrors((p) => ({ ...p, gradeValue: undefined })) }}
                          className={`min-h-9 rounded-full px-5 text-sm font-semibold transition-colors ${v.gradeType === k ? 'bg-primary text-white' : 'text-primary hover:bg-ivory'}`}>{l}</button>
                      ))}
                    </div>
                    <div className={inner}>
                      <Field id="gradeValue" label={v.gradeType === 'percentage' ? 'Percentage (%)' : 'CGPA'} error={errors.gradeValue}>
                        <input {...a('gradeValue')} type="number" inputMode="decimal" step="0.01" value={v.gradeValue} onChange={set('gradeValue')} className={`field ${bad('gradeValue')}`} placeholder={v.gradeType === 'percentage' ? 'e.g. 72' : 'e.g. 3.2'} />
                      </Field>
                      {v.gradeType === 'cgpa' && (
                        <Field id="cgpaScale" label="CGPA out of">
                          <select id={pre + 'cgpaScale'} value={v.cgpaScale} onChange={set('cgpaScale')} className="field">
                            <option value="4">4.0</option><option value="5">5.0</option><option value="10">10.0</option>
                          </select>
                        </Field>
                      )}
                    </div>
                  </div>
                  <div className={`${compact ? 'grid grid-cols-1 gap-4' : 'grid content-start gap-5 sm:col-span-2 sm:grid-cols-2 lg:col-span-3'}`}>
                    <Field id="langTest" label="Language Test">
                      <select id={pre + 'langTest'} value={v.langTest} onChange={(e) => { set('langTest')(e); if (!e.target.value) setV((p) => ({ ...p, langTest: '', langScore: '' })) }} className="field">
                        <option value="">Not taken yet</option>{LANG_TESTS.map((t) => <option key={t}>{t}</option>)}
                      </select>
                    </Field>
                    <AnimatePresence>
                      {v.langTest && (
                        <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
                          <Field id="langScore" label="Score / Band *" error={errors.langScore}>
                            <input {...a('langScore')} type="text" value={v.langScore} onChange={set('langScore')} className={`field ${bad('langScore')}`} placeholder="e.g. 6.5" />
                          </Field>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              )}

              {step === 2 && (
                <div className={grid}>
                  <Field className={sp('lg:col-span-3')} id="destination" label="Preferred Study Destination *" error={errors.destination}>
                    <select {...a('destination')} value={v.destination} onChange={set('destination')} className={`field ${bad('destination')}`}>
                      <option value="">Select a destination</option>{DESTINATIONS.map((d) => <option key={d.slug} value={d.name}>{d.name}</option>)}<option value="Not sure yet">Not sure yet</option>
                    </select>
                  </Field>
                  <Field className={sp('lg:col-span-3')} id="program" label="Interested Study Program"><input id={pre + 'program'} name="program" type="text" value={v.program} onChange={set('program')} className="field" placeholder="e.g. Business, Engineering" /></Field>
                  <Field className={sp('sm:col-span-2 lg:col-span-6')} id="message" label="Message *" error={errors.message}><textarea {...a('message')} rows={compact ? 3 : 4} value={v.message} onChange={set('message')} className={`field resize-y ${bad('message')}`} placeholder="Tell us about your goals and any questions" /></Field>
                </div>
              )}
            </motion.div>
          </AnimatePresence>

          {status === 'error' && (
            <p role="alert" className="mt-5 flex items-center gap-2 text-sm font-medium text-burgundy">
              <AlertCircle size={16} aria-hidden="true" />
              Something went wrong. Please try again or call {SITE.phones.join(' / ')}.
            </p>
          )}

          <div className={`flex items-center justify-between gap-3 ${compact ? 'mt-5' : 'mt-7'}`}>
            {step > 0 ? <button type="button" onClick={back} disabled={sending} className="btn-outline"><ArrowLeft size={16} aria-hidden="true" />Back</button> : <span />}
            {step < STEPS.length - 1
              ? <motion.button type="submit" whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} className="btn-primary">Next<ArrowRight size={16} aria-hidden="true" /></motion.button>
              : <motion.button type="submit" disabled={sending} whileHover={{ scale: sending ? 1 : 1.03 }} whileTap={{ scale: sending ? 1 : 0.97 }} className="btn-primary disabled:opacity-60">
                  {sending ? 'Sending...' : 'Submit Inquiry'}<Send size={16} aria-hidden="true" />
                </motion.button>}
          </div>
        </motion.div>
      </form>
    </IdCtx.Provider>
  )
}
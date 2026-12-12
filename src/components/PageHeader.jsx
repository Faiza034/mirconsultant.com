import { useState } from 'react'
import { motion } from 'framer-motion'

// Without `image`: centered white-on-green heading, same as before.
// With `image`: full-width photo behind the header (hero style) with the heading
// inside a light, see-through text box on the left.
// Animation: the photo fades in and slowly settles (zoom-out), the box slides in
// from the left, and the text lines appear one after another.
// Reduced-motion is handled globally by <MotionConfig reducedMotion="user">.
const line = (delay) => ({
  initial: { opacity: 0, y: 14 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5, delay, ease: 'easeOut' },
})

export default function PageHeader({ eyebrow, title, desc, image }) {
  const [imgFailed, setImgFailed] = useState(false)
  const split = image && !imgFailed

  if (!split) {
    return (
      <header className="bg-primary py-16 text-center sm:py-24">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="container-x max-w-3xl">
          {eyebrow && <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-gold">{eyebrow}</p>}
          <h1 className="text-4xl text-white! sm:text-5xl">{title}</h1>
          <div className="mx-auto mt-5 h-0.5 w-16 bg-gold" />
          {desc && <p className="mt-5 text-lg text-white/85">{desc}</p>}
        </motion.div>
      </header>
    )
  }

  return (
    <header className="relative isolate flex min-h-88 items-center overflow-hidden bg-primary py-14 sm:py-20 lg:min-h-104">
      <motion.img
        src={image}
        alt=""
        loading="eager"
        decoding="async"
        onError={() => setImgFailed(true)}
        initial={{ opacity: 0, scale: 1.1 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.8, ease: 'easeOut' }}
        className="absolute inset-0 -z-10 h-full w-full object-cover object-[70%_center]"
      />
      <div className="container-x w-full">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.2, ease: 'easeOut' }}
          className="max-w-xl rounded-2xl border border-white/50 bg-ivory/55 p-6 text-left shadow-xl backdrop-blur-md sm:p-10"
        >
          {eyebrow && (
            <motion.p {...line(0.5)} className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-burgundy">{eyebrow}</motion.p>
          )}
          <motion.h1 {...line(0.65)} className="text-4xl text-primary! sm:text-5xl">{title}</motion.h1>
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.6, delay: 0.85, ease: 'easeOut' }}
            style={{ originX: 0 }}
            className="mt-5 h-0.5 w-16 bg-gold"
          />
          {desc && <motion.p {...line(1)} className="mt-5 text-lg font-medium text-primary">{desc}</motion.p>}
        </motion.div>
      </div>
    </header>
  )
}
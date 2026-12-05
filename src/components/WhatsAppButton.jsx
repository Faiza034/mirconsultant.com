import { MessageCircle, Phone } from 'lucide-react'
import { motion } from 'framer-motion'
import { SITE, WHATSAPP_URL, telHref } from '../data/site'

const base = 'fixed right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full border-2 border-gold shadow-lg sm:right-6'

export default function WhatsAppButton() {
  return (
    <>
      <motion.a href={telHref(SITE.phones[0])} aria-label={`Call MIR on ${SITE.phones[0]}`} whileHover={{ scale: 1.08 }} whileTap={{ scale: 0.95 }}
        className={`${base} bottom-24 bg-gold text-primary sm:bottom-28`}><Phone size={24} aria-hidden="true" /></motion.a>
      <motion.a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" aria-label="Chat with MIR on WhatsApp" whileHover={{ scale: 1.08 }} whileTap={{ scale: 0.95 }}
        className={`${base} bottom-5 bg-olive text-white sm:bottom-6`}><MessageCircle size={26} aria-hidden="true" /></motion.a>
    </>
  )
}
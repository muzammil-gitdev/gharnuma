import { motion } from 'framer-motion'
import { whatsappUrl } from '../config/site'
import WhatsAppIcon from './WhatsAppIcon'

const variants = {
  navy: 'bg-navy text-white hover:bg-rust',
  whatsapp: 'bg-whatsapp text-ink hover:bg-[#1fbd5a]',
}

interface Props { label: string; variant?: keyof typeof variants; className?: string }

export default function WhatsAppButton({ label, variant = 'navy', className = '' }: Props) {
  return (
    <motion.a whileHover={{ y: -3, scale: 1.03 }} whileTap={{ scale: 0.97 }} transition={{ type: "spring", stiffness: 380, damping: 22 }}
      href={whatsappUrl} target="_blank" rel="noopener noreferrer"
      className={`inline-flex min-h-12 items-center justify-center gap-2.5 rounded-md px-6 py-3 text-[15px] font-semibold transition-colors ${variants[variant]} ${className}`}
    >
      <motion.span whileHover={{ rotate: [0, -12, 10, 0] }} transition={{ duration: 0.5 }} className="inline-flex"><WhatsAppIcon /></motion.span>
      {label}
    </motion.a>
  )
}

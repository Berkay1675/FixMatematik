import { motion } from 'framer-motion'
import { PhoneCall } from 'lucide-react'
import { useSiteSettings } from '@/hooks/useSiteSettings'

export function WhatsAppCallButton() {
  const { data: settings } = useSiteSettings()

  const whatsappNumber = settings?.whatsapp_number ?? '905550000000'
  const message = encodeURIComponent('Merhaba, beni aramanızı istiyorum.')
  const href = `https://wa.me/${whatsappNumber}?text=${message}`

  return (
    <>
      {/* Compact circular FAB on small screens — a vertical side tab has no room there. */}
      <motion.a
        href={href}
        target="_blank"
        rel="noreferrer"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.9 }}
        className="fixed right-4 bottom-4 z-40 flex size-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-glow sm:hidden"
        aria-label="WhatsApp'tan sizi aramamızı isteyin"
      >
        <PhoneCall className="size-6" />
      </motion.a>

      {/* Vertical side tab on larger screens. */}
      <motion.a
        href={href}
        target="_blank"
        rel="noreferrer"
        initial={{ x: 48, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.9 }}
        className="fixed top-1/2 right-0 z-40 hidden -translate-y-1/2 flex-col items-center gap-3 rounded-l-2xl bg-[#25D366] px-2.5 py-4 text-white shadow-glow transition-transform hover:pr-3.5 sm:flex"
        aria-label="WhatsApp'tan sizi aramamızı isteyin"
      >
        <PhoneCall className="size-5 shrink-0" />
        <span className="rotate-180 text-sm font-semibold whitespace-nowrap [writing-mode:vertical-rl]">Sizi Arayalım</span>
      </motion.a>
    </>
  )
}

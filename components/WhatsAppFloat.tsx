import Image from 'next/image'
import { whatsappLink } from '@/lib/config'

const href = whatsappLink('Hi! I want to book a free DJ demo at Affection The DJ Academy.')

export default function WhatsAppFloat() {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Book a free DJ demo via WhatsApp"
      className="wa-float fixed right-5 bottom-5 z-[60] w-14 h-14 rounded-full flex items-center justify-center bg-[#25d366] text-white shadow-[0_8px_30px_rgba(0,0,0,0.4)] border-[3px] border-void transition-[transform,opacity] duration-200 hover:scale-110"
    >
      <Image
        src="/whatsapp-white-icon.svg"
        alt=""
        width={28}
        height={28}
        className="w-7 h-7 object-contain"
      />
    </a>
  )
}

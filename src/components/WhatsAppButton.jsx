import { MessageCircle } from 'lucide-react'

const WhatsAppButton = ({ 
  className = "", 
  text = "Book via WhatsApp", 
  roomName = "",
  variant = "primary" 
}) => {
  const phoneNumber = "263776111161"
  const message = roomName 
    ? encodeURIComponent(`Hi Graceland Guesthouse! I would like to book the ${roomName} room. Please let me know the availability.`)
    : encodeURIComponent("Hi Graceland Guesthouse! I'm interested in booking a stay. Could you please provide more information?")
  
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${message}`

  const variants = {
    primary: "bg-[#25D366] hover:bg-[#20ba59] text-white",
    secondary: "bg-secondary hover:bg-secondary/90 text-white outline outline-1 outline-white/20",
    outline: "border-2 border-[#25D366] text-[#25D366] hover:bg-[#25D366] hover:text-white"
  }

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center gap-3 px-10 py-5 rounded-[2rem] font-black text-lg transition-all hover:scale-105 shadow-xl shadow-[#25D366]/20 ${variants[variant]} ${className}`}
    >
      <MessageCircle size={28} />
      {text}
    </a>
  )
}

export default WhatsAppButton

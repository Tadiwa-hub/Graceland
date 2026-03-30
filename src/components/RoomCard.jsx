import { useState } from 'react'
import WhatsAppIcon from './WhatsAppIcon'
import BookingModal from './BookingModal'

const RoomCard = ({ image, name, price, description, amenities = [] }) => {
  const [isModalOpen, setIsModalOpen] = useState(false)

  return (
    <>
      <div className="premium-card group overflow-hidden reveal-on-scroll">
        <div className="relative h-72 overflow-hidden">
          <img 
            src={image} 
            alt={name} 
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-secondary/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
          <div className="absolute bottom-6 left-6 text-white translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
            <p className="text-xs font-bold uppercase tracking-widest text-primary mb-1">Available Now</p>
            <p className="text-xl font-serif">Secure your stay</p>
          </div>
        </div>
        
        <div className="p-8 space-y-6">
          <div className="flex justify-between items-start gap-4">
            <h4 className="text-2xl font-serif text-secondary leading-tight">{name}</h4>
            <div className="text-right">
              <p className="text-2xl font-bold text-primary leading-none">${price}</p>
              <p className="text-[10px] text-secondary/40 uppercase font-bold tracking-widest mt-1">per night</p>
            </div>
          </div>
          
          <p className="text-secondary/60 text-sm leading-relaxed line-clamp-2">
            {description}
          </p>
          
          <div className="flex flex-wrap gap-2">
            {amenities.slice(0, 3).map((item, idx) => (
              <span key={idx} className="bg-primary/5 text-primary text-[10px] font-bold uppercase tracking-wider px-3 py-1.5 rounded-lg border border-primary/10">
                {item}
              </span>
            ))}
            {amenities.length > 3 && <span className="text-[10px] text-secondary/30 font-bold self-center">+{amenities.length - 3}</span>}
          </div>

          <div className="pt-2">
            <button 
              onClick={() => setIsModalOpen(true)}
              className="btn-secondary w-full flex items-center justify-center gap-3 text-sm py-4 group/btn"
            >
              <WhatsAppIcon size={18} className="group-hover/btn:text-[#25D366] transition-colors" />
              Book on WhatsApp
            </button>
            <p className="text-[10px] text-center text-secondary/40 mt-4 font-medium italic">
              "Personalized booking – handled over WhatsApp"
            </p>
          </div>
        </div>
      </div>

      <BookingModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        roomName={name} 
      />
    </>
  )
}

export default RoomCard

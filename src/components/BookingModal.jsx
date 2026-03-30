import { useState } from 'react'
import { X, Calendar, User, Edit3, Clock } from 'lucide-react'
import WhatsAppIcon from './WhatsAppIcon'

const BookingModal = ({ isOpen, onClose, roomName }) => {
  const [formData, setFormData] = useState({
    name: '',
    checkIn: '',
    checkOut: '',
    specialNeeds: ''
  })

  if (!isOpen) return null

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    const phoneNumber = "263776111161"
    const message = `*Graceland Guesthouse Booking*
--------------------------
*Room:* ${roomName}
*Guest:* ${formData.name}
*Check-in:* ${formData.checkIn}
*Check-out:* ${formData.checkOut}
*Special Needs:* ${formData.specialNeeds || 'None'}
--------------------------
Hi! I would like to book this stay. Please confirm availability.`

    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`
    window.open(whatsappUrl, '_blank')
    onClose()
  }

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-secondary/60 backdrop-blur-md">
      <div className="bg-white w-full max-w-lg rounded-[2.5rem] overflow-hidden shadow-2xl animate-fade-in-up flex flex-col max-h-[90vh]">
        
        {/* Header */}
        <div className="p-8 border-b border-gray-100 flex justify-between items-center bg-[#FDFCFB]">
          <div className="space-y-1">
            <h3 className="text-2xl font-serif text-secondary leading-tight">Book Your Stay</h3>
            <p className="text-primary font-bold text-xs uppercase tracking-widest">{roomName}</p>
          </div>
          <button 
            onClick={onClose} 
            className="w-10 h-10 bg-gray-50 rounded-full flex items-center justify-center text-secondary/40 hover:text-primary transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-8 space-y-6 overflow-y-auto custom-scrollbar">
          <div className="space-y-2">
            <label className="text-[10px] font-bold uppercase tracking-widest text-secondary/40 flex items-center gap-2 px-1">
              <User size={12} className="text-primary" /> Full Name
            </label>
            <input 
              required
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter your full name"
              className="w-full bg-gray-50 border-none rounded-2xl px-6 py-4 focus:ring-2 focus:ring-primary/20 outline-none transition-all font-medium text-secondary"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-[10px] font-bold uppercase tracking-widest text-secondary/40 flex items-center gap-2 px-1">
                <Clock size={12} className="text-primary" /> Time of Entry
              </label>
              <input 
                required
                type="text"
                name="checkIn"
                value={formData.checkIn}
                onChange={handleChange}
                placeholder="e.g. 25 Mar, 2 PM"
                className="w-full bg-gray-50 border-none rounded-2xl px-6 py-4 focus:ring-2 focus:ring-primary/20 outline-none transition-all font-medium text-secondary"
              />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-bold uppercase tracking-widest text-secondary/40 flex items-center gap-2 px-1">
                <Calendar size={12} className="text-primary" /> When you will go
              </label>
              <input 
                required
                type="text"
                name="checkOut"
                value={formData.checkOut}
                onChange={handleChange}
                placeholder="e.g. 27 Mar, 10 AM"
                className="w-full bg-gray-50 border-none rounded-2xl px-6 py-4 focus:ring-2 focus:ring-primary/20 outline-none transition-all font-medium text-secondary"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-[10px] font-bold uppercase tracking-widest text-secondary/40 flex items-center gap-2 px-1">
              <Edit3 size={12} className="text-primary" /> Special Needs
            </label>
            <textarea 
              name="specialNeeds"
              value={formData.specialNeeds}
              onChange={handleChange}
              rows="3"
              placeholder="Any special requirements?"
              className="w-full bg-gray-50 border-none rounded-2xl px-6 py-4 focus:ring-2 focus:ring-primary/20 outline-none transition-all font-medium text-secondary resize-none"
            ></textarea>
          </div>

          <div className="pt-4">
            <button 
              type="submit"
              className="w-full bg-[#25D366] hover:bg-[#20ba59] text-white py-5 rounded-full font-bold text-lg flex items-center justify-center gap-3 shadow-xl shadow-[#25D366]/20 transition-all hover:-translate-y-1 active:translate-y-0"
            >
              <WhatsAppIcon size={24} />
              Confirm on WhatsApp
            </button>
            <p className="text-[10px] text-center text-secondary/30 mt-4 font-medium uppercase tracking-[0.2em]">
              Instant Response via WhatsApp
            </p>
          </div>
        </form>
      </div>
    </div>
  )
}

export default BookingModal

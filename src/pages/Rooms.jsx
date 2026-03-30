import { useEffect } from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import BottomNav from '../components/BottomNav'
import RoomCard from '../components/RoomCard'
import WhatsAppIcon from '../components/WhatsAppIcon'

const Rooms = () => {
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('reveal-active')
        }
      })
    }, { threshold: 0.1 })

    document.querySelectorAll('.reveal-on-scroll').forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  const rooms = [
    {
      name: "Standard Room",
      price: "40",
      image: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&q=80&w=2070",
      description: "A cozy and elegant space perfect for solo travelers or couples seeking comfort and value.",
      amenities: ["Free WiFi", "Queensize Bed", "En-suite Bathroom", "Smart TV"]
    },
    {
      name: "Executive Room",
      price: "45",
      image: "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&q=80&w=2070",
      description: "Spacious and sophisticated, designed for the modern professional or discerning leisure guest.",
      amenities: ["High-speed WiFi", "Kingsize Bed", "Work Desk", "Mini Fridge"]
    },
    {
      name: "Family Suite",
      price: "50",
      image: "https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&q=80&w=2070",
      description: "Generous living area and premium amenities for a relaxing family getaway.",
      amenities: ["2 Queen Beds", "Spacious Lounge", "Garden View", "Breakfast Included"]
    },
    {
      name: "2-Bedroom Apartment",
      price: "80",
      image: "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&q=80&w=2070",
      description: "Fully equipped with a private kitchen and lounge, perfect for long stays or groups.",
      amenities: ["Kitchenette", "Private Lounge", "Aircon", "Power Backup"]
    }
  ]

  const whatsappUrl = "https://wa.me/263776111161?text=Hello,%20I’d%20like%20to%20book%20a%20room%20at%20Graceland%20Guesthouse."

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow pt-32 pb-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <header className="mb-16 space-y-4 reveal-on-scroll">
            <span className="text-primary font-bold uppercase tracking-[0.3em] text-sm">Our Accommodations</span>
            <h1 className="text-4xl md:text-6xl font-serif text-secondary tracking-tight">
              Refined Living<span className="text-primary">.</span>
            </h1>
            <p className="text-secondary/60 text-lg max-w-2xl leading-relaxed font-light">
              Each room at Graceland Guesthouse is a sanctuary of comfort, meticulously designed to provide a restful and premium experience.
            </p>
          </header>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-12">
            {rooms.map((room, index) => (
              <RoomCard 
                key={index}
                {...room}
              />
            ))}
          </div>

          <div className="mt-24 p-12 bg-secondary rounded-[3rem] text-center space-y-8 reveal-on-scroll relative overflow-hidden">
            <div className="absolute inset-0 bg-primary/5 opacity-20"></div>
            <div className="relative z-10">
              <h2 className="text-3xl md:text-5xl font-serif text-white italic">
                Ready to Reserve?
              </h2>
              <p className="text-white/60 text-lg md:text-xl font-light max-w-2xl mx-auto mt-4">
                Message us directly on WhatsApp for instant availability and booking.
              </p>
              <div className="pt-8">
                <a 
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary inline-flex items-center gap-3"
                >
                  <WhatsAppIcon size={20} />
                  Book on WhatsApp
                </a>
              </div>
              <p className="text-white/30 text-[10px] uppercase font-bold tracking-widest mt-8">
                No forms • No delays • Instant Confirmation
              </p>
            </div>
          </div>
        </div>
      </main>
      <Footer />
      <BottomNav />
    </div>
  )
}

export default Rooms

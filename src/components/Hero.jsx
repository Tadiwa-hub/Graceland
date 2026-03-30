import { Link } from 'react-router-dom'
import WhatsAppIcon from './WhatsAppIcon'

const Hero = ({ backgroundImage }) => {
  const whatsappUrl = "https://wa.me/263776111161?text=Hello,%20I%E2%80%99d%20like%20to%20book%20a%20room%20at%20Graceland%20Guesthouse."

  return (
    <section className="relative h-[90vh] min-h-[600px] flex items-center justify-center overflow-hidden">
      {/* Background with subtle zoom effect */}
      <div 
        className="absolute inset-0 bg-cover bg-center animate-parallax-zoom"
        style={{ backgroundImage: `url(${backgroundImage})` }}
      ></div>
      
      {/* Sophisticated Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-secondary/70 via-secondary/40 to-transparent"></div>
      
      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto space-y-6">
        <div className="space-y-4 animate-fade-in-up">
          <span className="text-primary font-bold uppercase tracking-[0.4em] text-xs md:text-sm">Welcome to Excellence</span>
          <h1 className="text-5xl md:text-7xl lg:text-8xl text-white font-serif font-bold tracking-tight leading-[1.1]">
            Graceland <br />
            Guesthouse<span className="text-primary">.</span>
          </h1>
        </div>
        
        <p className="text-white/90 text-lg md:text-2xl font-light tracking-wide max-w-2xl mx-auto animate-fade-in-up [animation-delay:200ms]">
          Comfortable stays. Affordable rooms. Easy booking.
        </p>
        
        <div className="pt-8 animate-fade-in-up [animation-delay:400ms] flex flex-col items-center gap-4">
          <a 
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary inline-flex items-center gap-3 scale-110 md:scale-125"
          >
            <WhatsAppIcon size={20} />
            Book via WhatsApp
          </a>
          <p className="text-white/60 text-sm font-medium pt-4 uppercase tracking-[0.2em]">
            Easy Booking via WhatsApp
          </p>
        </div>
      </div>

      {/* Aesthetic Scroll Indicator */}
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 animate-bounce opacity-40">
        <div className="w-px h-16 bg-gradient-to-b from-white to-transparent"></div>
      </div>
    </section>
  )
}

export default Hero

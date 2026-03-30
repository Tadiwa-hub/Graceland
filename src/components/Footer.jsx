import { Link } from 'react-router-dom'
import { Phone, MapPin } from 'lucide-react'
import WhatsAppIcon from './WhatsAppIcon'

const Footer = () => {
  const whatsappUrl = "https://wa.me/263776111161?text=Hello,%20I’d%20like%20to%20book%20a%20room%20at%20Graceland%20Guesthouse."

  return (
    <footer className="bg-secondary text-white py-24 relative overflow-hidden">
      {/* Aesthetic Accents */}
      <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[120px] translate-y-1/2 translate-x-1/2"></div>
      
      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16">
          
          {/* Brand */}
          <div className="space-y-6">
            <Link to="/" className="flex items-center space-x-3 group w-fit">
              <span className="text-3xl font-serif font-bold tracking-tight">
                Graceland<span className="text-primary">.</span>
              </span>
            </Link>
            <p className="text-white/40 text-sm leading-relaxed font-light">
              Marlborough's premier retreat, where comfort meets hospitality.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-6">
            <h4 className="text-xs font-bold uppercase tracking-widest text-primary">Explore</h4>
            <ul className="space-y-3">
              {['Home', 'Rooms', 'Contact'].map((item) => (
                <li key={item}>
                  <Link to={item === 'Home' ? '/' : item === 'Contact' ? '/contact' : '/rooms'} className="text-white/60 hover:text-white transition-colors text-sm">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div className="space-y-6 lg:col-span-2">
            <h4 className="text-xs font-bold uppercase tracking-widest text-primary">Contact</h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              <div className="space-y-4 text-white/50 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin className="text-primary shrink-0" size={18} />
                  <span className="leading-tight">39 Irvine Close, Marlborough,<br />Harare, Zimbabwe</span>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="text-primary shrink-0" size={18} />
                  <span>+263 77 611 1161</span>
                </div>
              </div>
              
              <div className="space-y-4">
                <a 
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary flex items-center justify-center gap-3 text-xs py-3 w-full sm:w-auto"
                >
                  <WhatsAppIcon size={16} />
                  Book on WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-20 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 text-[10px] font-bold uppercase tracking-widest text-white/20">
          <p>© 2026 Graceland Guesthouse. All Rights Reserved.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-primary transition-colors">Privacy</a>
            <a href="#" className="hover:text-primary transition-colors">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer

import { useEffect } from 'react'
import { MapPin, Phone, ExternalLink } from 'lucide-react'
import WhatsAppIcon from '../components/WhatsAppIcon'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import BottomNav from '../components/BottomNav'

const Contact = () => {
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

  const googleMapsUrl = "https://maps.app.goo.gl/B37hSyGo4kzTGgtJ9"
  const whatsappUrl = "https://wa.me/263776111161?text=Hello,%20I%E2%80%99d%20like%20to%20enquire%20about%20a%20stay%20at%20Graceland%20Guesthouse."

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow pt-32 pb-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            
            {/* Contact Details */}
            <div className="space-y-12 reveal-on-scroll">
              <header className="space-y-4">
                <span className="text-primary font-bold uppercase tracking-[0.3em] text-sm">Get in Touch</span>
                <h1 className="text-4xl md:text-6xl font-serif text-secondary tracking-tight">
                  Contact Us<span className="text-primary">.</span>
                </h1>
                <p className="text-secondary/60 text-lg max-w-md">
                  We're here to ensure your stay is perfect. Reach out for bookings or enquiries.
                </p>
              </header>

              <div className="space-y-6">
                <div className="premium-card p-6 flex items-start gap-6 border-none shadow-premium transition-none hover:shadow-premium">
                  <div className="w-12 h-12 bg-primary/10 text-primary rounded-xl flex items-center justify-center shrink-0">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <h3 className="text-[10px] font-bold uppercase tracking-widest text-primary mb-1">Address</h3>
                    <p className="text-secondary font-bold text-lg leading-tight">
                      39 Irvine Close,<br />
                      Marlborough, Harare
                    </p>
                  </div>
                </div>

                <div className="premium-card p-6 flex items-start gap-6 border-none shadow-premium transition-none hover:shadow-premium">
                  <div className="w-12 h-12 bg-primary/10 text-primary rounded-xl flex items-center justify-center shrink-0">
                    <Phone size={24} />
                  </div>
                  <div>
                    <h3 className="text-[10px] font-bold uppercase tracking-widest text-primary mb-1">Phone</h3>
                    <p className="text-secondary font-bold text-xl leading-tight">
                      +263 77 611 1161
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <a 
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary inline-flex items-center justify-center gap-3 py-4 text-sm"
                >
                  <WhatsAppIcon size={20} />
                  Chat on WhatsApp
                </a>
                <a 
                  href={googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary inline-flex items-center justify-center gap-3 py-4 text-sm"
                >
                  <ExternalLink size={20} />
                  Google Maps
                </a>
              </div>
              <p className="text-secondary/40 text-xs font-medium italic">
                "Book instantly via WhatsApp – no forms, no delays"
              </p>
            </div>

            {/* Map Frame */}
            <div className="reveal-on-scroll [animation-delay:200ms] lg:sticky lg:top-32">
              <div className="rounded-[2rem] overflow-hidden shadow-2xl aspect-video lg:aspect-square border-8 border-white bg-white">
                <iframe 
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3799.363983353457!2d30.9880556!3d-17.7511111!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1931a690e3000001%3A0x0!2s39%20Irvine%20Close%2C%20Harare!5e0!3m2!1sen!2szw!4v1711310000000!5m2!1sen!2szw" 
                  width="100%" 
                  height="100%" 
                  style={{ border: 0 }} 
                  allowFullScreen="" 
                  loading="lazy"
                ></iframe>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
      <BottomNav />
    </div>
  )
}

export default Contact

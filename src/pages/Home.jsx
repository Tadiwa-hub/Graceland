import { useEffect } from 'react'
import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import Amenities from '../components/Amenities'
import Gallery from '../components/Gallery'
import Footer from '../components/Footer'
import BottomNav from '../components/BottomNav'
import TrustSection from '../components/TrustSection'
import HowItWorks from '../components/HowItWorks'
import { MessageSquare } from 'lucide-react'

const Home = () => {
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

  const HERO_IMAGE = "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=2070"
  const whatsappUrl = "https://wa.me/263776111161?text=Hello,%20I%E2%80%99d%20like%20to%20book%20a%20room%20at%20Graceland%20Guesthouse."

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow">
        <Hero backgroundImage={HERO_IMAGE} />

        <TrustSection />
        
        <Amenities />

        <HowItWorks />

        <Gallery />

        {/* Final CTA Section */}
        <section className="py-32 bg-secondary relative overflow-hidden text-center">
          <div className="absolute inset-0 bg-primary/10 opacity-10"></div>
          
          <div className="max-w-4xl mx-auto px-8 relative z-10 space-y-8 reveal-on-scroll">
            <h2 className="text-4xl md:text-6xl font-serif text-white italic">
              Ready to Experience <br />
              <span className="not-italic text-primary">Graceland?</span>
            </h2>
            <p className="text-white/70 text-lg md:text-xl font-light">
              Book instantly via WhatsApp – no forms, no delays
            </p>
            <div className="pt-6">
              <a 
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary inline-flex items-center gap-3"
              >
                <MessageSquare size={20} />
                Book via WhatsApp
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <BottomNav />
    </div>
  )
}

export default Home

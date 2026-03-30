import { Wifi, ShieldCheck, Car, Coffee, Tv, Wind } from 'lucide-react'

const Amenities = () => {
  const amenities = [
    { icon: <Wifi size={24} />, title: 'High-Speed WiFi', desc: 'Seamless connectivity for work and leisure throughout the property.' },
    { icon: <ShieldCheck size={24} />, title: '24/7 Security', desc: 'Your safety is our priority with around-the-clock professional security.' },
    { icon: <Car size={24} />, title: 'Private Parking', desc: 'Secure and spacious on-site parking for all our distinguished guests.' },
    { icon: <Wind size={24} />, title: 'Climate Control', desc: 'Personalized comfort with modern air-conditioning in every suite.' },
    { icon: <Tv size={24} />, title: 'Smart Entertainment', desc: 'Premium satellite television and streaming services for your enjoyment.' },
    { icon: <Coffee size={24} />, title: 'In-Suite Dining', desc: 'Refreshments and dining options delivered directly to your door.' },
  ]

  return (
    <section className="py-24 bg-[#FDFCFB]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16 space-y-4 reveal-on-scroll">
          <span className="text-primary font-bold uppercase tracking-widest text-sm">Exclusivity Defined</span>
          <h2 className="text-3xl md:text-5xl font-serif text-secondary">Our Signature Amenities</h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {amenities.map((item, index) => (
            <div 
              key={index} 
              className="premium-card p-10 flex flex-col items-center text-center space-y-6 reveal-on-scroll"
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className="w-16 h-16 bg-primary/10 text-primary rounded-2xl flex items-center justify-center transition-all duration-500 group-hover:bg-primary group-hover:text-white">
                {item.icon}
              </div>
              <div className="space-y-2">
                <h3 className="text-xl font-bold text-secondary">{item.title}</h3>
                <p className="text-secondary/60 text-sm leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Amenities

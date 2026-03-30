import { useState } from 'react'
import { X, ChevronLeft, ChevronRight } from 'lucide-react'

const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState(null)
  
  const images = [
    { url: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&q=80&w=2070", title: "Luxury Estate Entrance", enhanced: true },
    { url: "/gallery/suite_enhanced.png", title: "Luxury Suite", enhanced: true },
    { url: "/gallery/lounge_enhanced.png", title: "Distinguished Guest Experience", enhanced: true },
    { url: "/gallery/dining_enhanced.png", title: "Gourmet Dining Room", enhanced: true },
    { url: "https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&q=80&w=2070", title: "Boutique Master Suite", enhanced: true },
  ]

  return (
    <section id="gallery" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16 reveal-on-scroll space-y-4">
          <span className="text-primary font-bold uppercase tracking-widest text-sm">A Glimpse of Paradise</span>
          <h2 className="text-3xl md:text-5xl font-serif text-secondary tracking-tight">Visual Gallery</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 text-center">
          {images.map((image, index) => (
            <div 
              key={index}
              onClick={() => setSelectedImage(index)}
              className="group relative cursor-pointer overflow-hidden rounded-[2rem] aspect-square lg:aspect-[4/5] reveal-on-scroll"
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <img 
                src={image.url} 
                alt={image.title}
                className={`w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 ${!image.enhanced ? 'saturate-[1.2] contrast-[1.1] brightness-[1.05]' : ''}`} 
              />
              <div className="absolute inset-0 bg-secondary/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center backdrop-blur-[2px]">
                <div className="text-center transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  <span className="text-white font-black uppercase tracking-widest text-xs">View Image</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {selectedImage !== null && (
        <div className="fixed inset-0 z-[200] bg-secondary/95 backdrop-blur-xl flex items-center justify-center p-4">
          <button 
            onClick={() => setSelectedImage(null)}
            className="absolute top-8 right-8 text-white/60 hover:text-white transition-colors"
          >
            <X size={40} />
          </button>
          
          <button 
            onClick={() => setSelectedImage((selectedImage - 1 + images.length) % images.length)}
            className="absolute left-8 top-1/2 -translate-y-1/2 text-white/40 hover:text-white transition-colors hidden md:block"
          >
            <ChevronLeft size={60} />
          </button>

          <div className="max-w-5xl w-full max-h-[80vh] flex flex-col items-center gap-6">
            <img 
              src={images[selectedImage].url} 
              alt={images[selectedImage].title}
              className="w-full h-full object-contain rounded-3xl shadow-2xl"
            />
            <p className="text-white/60 font-black uppercase tracking-[0.3em] text-sm">
              {images[selectedImage].title}
            </p>
          </div>

          <button 
            onClick={() => setSelectedImage((selectedImage + 1) % images.length)}
            className="absolute right-8 top-1/2 -translate-y-1/2 text-white/40 hover:text-white transition-colors hidden md:block"
          >
            <ChevronRight size={60} />
          </button>
        </div>
      )}
    </section>
  )
}

export default Gallery

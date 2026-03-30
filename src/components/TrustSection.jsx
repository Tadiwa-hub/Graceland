import React from 'react';
import { ShieldCheck, Banknote, MapPin, HeartHandshake } from 'lucide-react';

const TrustSection = () => {
  const trustPoints = [
    {
      icon: <ShieldCheck className="w-8 h-8" />,
      title: "Clean & Comfortable",
      description: "Pristine rooms maintained to the highest standards of hygiene and comfort."
    },
    {
      icon: <Banknote className="w-8 h-8" />,
      title: "Affordable Pricing",
      description: "Premium hospitality at competitive rates, offering the best value in Marlborough."
    },
    {
      icon: <MapPin className="w-8 h-8" />,
      title: "Great Location",
      description: "Conveniently situated in a serene neighborhood with easy access to the city."
    },
    {
      icon: <HeartHandshake className="w-8 h-8" />,
      title: "Friendly Service",
      description: "Our dedicated staff is committed to making your stay truly exceptional."
    }
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16 space-y-4 reveal-on-scroll">
          <span className="text-primary font-bold uppercase tracking-widest text-sm">Why Choose Us</span>
          <h2 className="text-3xl md:text-5xl font-serif text-secondary">A Stay You Can Trust</h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {trustPoints.map((point, index) => (
            <div 
              key={index} 
              className="premium-card p-8 flex flex-col items-center text-center space-y-4 reveal-on-scroll"
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className="w-16 h-16 bg-primary/10 text-primary rounded-2xl flex items-center justify-center mb-2">
                {point.icon}
              </div>
              <h3 className="text-xl font-bold text-secondary">{point.title}</h3>
              <p className="text-secondary/60 text-sm leading-relaxed">
                {point.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrustSection;

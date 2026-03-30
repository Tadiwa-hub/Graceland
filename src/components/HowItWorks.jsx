import React from 'react';
import { Search, Bed, MessageSquare, CheckCircle } from 'lucide-react';

const HowItWorks = () => {
  const steps = [
    {
      icon: <Search className="w-6 h-6" />,
      title: "Browse Rooms",
      description: "Explore our collection of premium and executive rooms."
    },
    {
      icon: <Bed className="w-6 h-6" />,
      title: "Choose a Room",
      description: "Select the perfect accommodation for your stay."
    },
    {
      icon: <MessageSquare className="w-6 h-6" />,
      title: "Message on WhatsApp",
      description: "Send us a quick message to check availability."
    },
    {
      icon: <CheckCircle className="w-6 h-6" />,
      title: "Confirm Booking",
      description: "Get instant confirmation and prepare for your stay."
    }
  ];

  return (
    <section className="py-24 bg-secondary text-white relative overflow-hidden">
      <div className="absolute inset-0 bg-primary/5 opacity-20"></div>
      
      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16 space-y-4 reveal-on-scroll">
          <span className="text-primary font-bold uppercase tracking-widest text-sm">Simple Process</span>
          <h2 className="text-3xl md:text-5xl font-serif">How Booking Works</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {steps.map((step, index) => (
            <div key={index} className="relative group reveal-on-scroll" style={{ transitionDelay: `${index * 100}ms` }}>
              {/* Step Number Background */}
              <div className="absolute -top-6 -left-6 text-8xl font-serif text-white/5 font-black group-hover:text-primary/10 transition-colors">
                0{index + 1}
              </div>
              
              <div className="relative space-y-6">
                <div className="w-14 h-14 bg-primary text-white rounded-xl flex items-center justify-center shadow-lg shadow-primary/20">
                  {step.icon}
                </div>
                <div className="space-y-2">
                  <h3 className="text-xl font-bold">{step.title}</h3>
                  <p className="text-white/60 text-sm leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>

              {/* Connector line for desktop */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-7 left-[80%] w-1/2 h-px bg-white/10"></div>
              )}
            </div>
          ))}
        </div>

        <div className="mt-20 text-center reveal-on-scroll">
          <p className="text-primary/80 font-medium mb-8 italic">"Book instantly via WhatsApp – no forms, no delays"</p>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;

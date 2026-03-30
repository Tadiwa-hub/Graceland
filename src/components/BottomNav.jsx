import { Home, Bed, MapPin, Image } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'

const BottomNav = () => {
  const location = useLocation()
  
  const navLinks = [
    { name: 'Home', path: '/', icon: <Home size={22} /> },
    { name: 'Book', path: '/rooms', icon: <Bed size={22} /> },
    { name: 'Gallery', path: '/#gallery', icon: <Image size={22} />, isAnchor: true },
    { name: 'Location', path: '/contact', icon: <MapPin size={22} /> },
  ]

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 glass border-t border-white/10 px-4 py-4 z-[90] rounded-t-3xl">
      <div className="flex justify-around items-center max-w-lg mx-auto">
        {navLinks.map((link) => {
          const isActive = location.pathname === link.path
          return (
            link.isAnchor ? (
              <a
                key={link.name}
                href={link.path}
                className="flex flex-col items-center gap-1.5 transition-all duration-500 min-w-[70px] text-secondary/40"
              >
                <div className="p-2 rounded-2xl transition-all duration-500">
                  {link.icon}
                </div>
                <span className="text-[10px] font-black uppercase tracking-[0.15em] opacity-40">
                  {link.name}
                </span>
              </a>
            ) : (
              <Link
                key={link.name}
                to={link.path}
                className={`flex flex-col items-center gap-1.5 transition-all duration-500 min-w-[70px] ${
                  isActive ? 'text-primary' : 'text-secondary/40'
                }`}
              >
                <div className={`p-2 rounded-2xl transition-all duration-500 ${isActive ? 'bg-primary/10 shadow-inner' : ''}`}>
                  {link.icon}
                </div>
                <span className={`text-[10px] font-black uppercase tracking-[0.15em] transition-all duration-500 ${isActive ? 'opacity-100' : 'opacity-40'}`}>
                  {link.name}
                </span>
              </Link>
            )
          )
        })}
      </div>
    </nav>
  )
}

export default BottomNav

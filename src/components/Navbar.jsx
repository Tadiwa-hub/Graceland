import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <nav className={`fixed w-full z-[80] transition-all duration-700 ${
      scrolled 
        ? 'bg-[#FDFCF9]/90 backdrop-blur-xl shadow-[0_10px_40px_rgba(0,0,0,0.05)] py-4 border-b border-primary/20' 
        : 'bg-transparent py-10'
    }`}>
      <div className="w-full px-8 sm:px-12 lg:px-20 flex justify-center md:justify-start">
        <Link to="/" className="flex items-center space-x-4 group">
          <div className={`w-12 h-12 flex items-center justify-center rounded-full border-2 transition-all duration-500 ${
            scrolled ? 'border-primary text-primary' : 'border-white/30 text-white group-hover:border-white'
          }`}>
            <span className="text-xl font-serif font-black italic">G</span>
          </div>
          <span className={`text-2xl font-black tracking-[0.2em] transition-all duration-500 ${
            scrolled ? 'text-secondary' : 'text-white'
          }`}>
            GRACELAND<span className="text-primary italic">.</span>
          </span>
        </Link>
      </div>
    </nav>
  )
}

export default Navbar

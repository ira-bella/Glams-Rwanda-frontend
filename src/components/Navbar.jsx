import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    setMobileMenuOpen(false)
  }, [location.pathname])

  const getNavLinks = () => {
    const isServices = location.pathname === '/services'
    const isAbout = location.pathname === '/about'

    return [
      { name: 'Home', href: '/', isRoute: true },
      { name: 'Services', href: '/services', isRoute: true, active: isServices },
      { name: 'Stylists', href: '/' },
      { name: 'About Us', href: '/about', isRoute: true, active: isAbout },
      { name: 'Contact', href: '/' },
    ]
  }

  const navLinks = getNavLinks()

  return (
    <header className={`sticky top-0 w-full z-50 transition-all duration-300 ${
      isScrolled 
        ? 'bg-white/95 backdrop-blur-xl shadow-lg border-b border-[#8E5A5A]/20' 
        : 'bg-white/80 backdrop-blur-md border-b border-[#8E5A5A]/10'
    }`}>
      <div className="flex justify-between items-center px-6 py-4 max-w-7xl mx-auto">
        <Link to="/" className="text-2xl font-serif italic tracking-tighter text-[#8E5A5A] hover:opacity-80 transition-opacity">
          Glams Rwanda
        </Link>

        <nav className="hidden md:flex items-center gap-10">
          {navLinks.map((link) => (
            link.isRoute ? (
              <Link
                key={link.name}
                to={link.href}
                className={`relative font-sans text-sm font-semibold uppercase tracking-wider transition-colors duration-300 ${
                  link.active 
                    ? 'text-[#8E5A5A]' 
                    : 'text-stone-600 hover:text-[#8E5A5A]'
                }`}
              >
                {link.name}
                {link.active && (
                  <div className="absolute -bottom-1 left-0 right-0 h-0.5 bg-[#8E5A5A] rounded-full"></div>
                )}
              </Link>
            ) : (
              <a
                key={link.name}
                href={link.href}
                className="font-sans text-sm font-semibold uppercase tracking-wider text-stone-600 hover:text-[#8E5A5A] transition-colors duration-300"
              >
                {link.name}
              </a>
            )
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-4">
          <button className="font-sans font-semibold text-sm px-5 py-2 text-stone-600 hover:text-[#8E5A5A] transition-all uppercase tracking-wide">
            Login
          </button>
          <a href="/register?role=customer" className="font-sans font-semibold text-sm px-8 py-2.5 bg-[#8E5A5A] text-white rounded-full shadow-md hover:shadow-xl hover:shadow-[#8E5A5A]/20 hover:scale-105 active:scale-95 transition-all duration-300 uppercase tracking-wide">
            Get Started
          </a>
        </div>

        <button 
          className="md:hidden text-[#8E5A5A] hover:scale-110 transition-transform" 
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-[#8E5A5A]/10 animate-[fade-up_0.3s_ease-out] shadow-lg">
          <div className="flex flex-col px-6 py-6 gap-1">
            {navLinks.map((link) => (
              link.isRoute ? (
                <Link
                  key={link.name}
                  to={link.href}
                  className={`font-sans text-sm font-semibold uppercase tracking-wider py-3 px-4 rounded-xl transition-all ${
                    link.active 
                      ? 'text-[#8E5A5A] bg-[#8E5A5A]/5' 
                      : 'text-stone-600 hover:text-[#8E5A5A] hover:bg-[#8E5A5A]/5'
                  }`}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {link.name}
                </Link>
              ) : (
                <a
                  key={link.name}
                  href={link.href}
                  className="font-sans text-sm font-semibold uppercase tracking-wider text-stone-600 hover:text-[#8E5A5A] hover:bg-[#8E5A5A]/5 py-3 px-4 rounded-xl transition-all"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {link.name}
                </a>
              )
            ))}
            <a 
              href="/register?role=customer"
              className="block w-full mt-4 bg-[#8E5A5A] text-white px-6 py-3 rounded-xl font-sans font-semibold text-sm uppercase tracking-wide hover:shadow-lg transition-all text-center"
              onClick={() => setMobileMenuOpen(false)}
            >
              Get Started
            </a>
          </div>
        </div>
      )}
    </header>
  )
}

export default Navbar

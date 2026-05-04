import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { MapPin, Calendar, CreditCard, Star, Store, Package, Users, BarChart2, Scissors, CalendarCheck, Award, FileText, Map, Bell, Lock } from 'lucide-react'
import { MdAutoAwesome, MdTune, MdPersonAdd, MdStorefront, MdContentCut, MdSearch, MdManageAccounts, MdExplore } from 'react-icons/md'
import Navbar from '../components/Navbar'

const ServicesPage = () => {
  const sectionRefs = useRef([])

  const customerServices = [
    { icon: MapPin, title: 'Nearby Salon Discovery' },
    { icon: MapPin, title: 'Service Exploration Galleries' },
    { icon: Calendar, title: 'Appointment Booking', sub: 'Booking calendar, Stylist selection, Appointment scheduling, and Booking confirmation' },
    { icon: CreditCard, title: 'Digital Payments', sub: 'Mobile Money, Airtel Money, Card payments, and Cash option' },
    { icon: Star, title: 'Reviews & Ratings', sub: 'Rate salons and stylists based on your service experience' },
  ]

  const salonManagerServices = [
    { icon: Store, title: 'Digital Salon Profiles' },
    { icon: Package, title: 'Price & Availability Control' },
    { icon: Users, title: 'Stylist Performance Tracking' },
    { icon: Calendar, title: 'Booking Management', sub: 'Booking notifications, Appointment tracking, Customer management, and Schedule management' },
    { icon: BarChart2, title: 'Business Income Analytics' },
  ]

  const stylistServices = [
    { icon: Award, title: 'Skill-based Portfolios' },
    { icon: CalendarCheck, title: 'Schedule Management' },
    { icon: MapPin, title: 'GPS Attendance Check-in' },
    { icon: Award, title: 'Personal Reputation Score' },
    { icon: FileText, title: 'Professional Track Record' },
  ]

  return (
    <div className="bg-background text-on-background font-sans min-h-screen">
      <Navbar />

      <main>
        {/* Hero Section */}
        <section className="relative h-screen flex items-center justify-center overflow-hidden pt-16">
          <div className="absolute inset-0 z-0">
            <img
              alt="Beautiful Rwandan Beauty Services"
              className="w-full h-full object-cover scale-110 animate-[slow-zoom_20s_ease-in-out_infinite_alternate]"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAIzfvnSm9eEGo9q44DVOhaHUdSmziYwAuwC2wsIySqyDnjePu9tXWCVqLu8dQhRMLVyowlpyW-Ikp67IlVPyZESZS027dqayi5knY4TBQy_lCc1oZgkLK9rJqLqlJ5-lMO_qo08z_WxmhRZgiVQnw-NjPaIJwoY3C83wzrTenphYSb9EcZDjUb5XJK9TkkSyC7wXHkrWJ8UPqSd9CTuQ3u-0OAYk6O3QrBkaGRXR5qkOVfTxzR2177FeJCbuwJDKQNfDfR564E9Wme"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent"></div>
            <div className="absolute inset-0 bg-gradient-to-r from-[#ff6b9d]/20 via-transparent to-[#ffd32a]/20"></div>
          </div>
          <div className="relative z-10 max-w-5xl mx-auto px-8 text-center text-white">
            <div className="mb-8 inline-block">
              <span className="inline-block px-8 py-3 bg-white/10 backdrop-blur-md rounded-full text-sm font-semibold tracking-[0.2em] uppercase border border-white/30 shadow-lg">
                <MdAutoAwesome className="align-middle mr-2" />
                Digital Excellence
              </span>
            </div>
            <h1 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold mb-8 drop-shadow-2xl leading-[1.1]">
              Our Digital{' '}
              <span className="text-[#ffd32a]">Services</span>
            </h1>
            <p className="text-xl md:text-2xl mb-12 max-w-3xl mx-auto opacity-95 leading-relaxed text-white/90">
              Glams Rwanda provides digital salon discovery, booking, stylist management, and salon business management solutions through one connected beauty platform.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="group bg-[#ff6b9d] text-white px-10 py-4 rounded-xl font-heading font-semibold hover:shadow-[0_20px_40px_-10px_rgba(255,107,157,0.5)] hover:scale-105 transition-all duration-500 active:scale-95 shadow-2xl">
                Explore Salons
                <span className="inline-block ml-2 group-hover:translate-x-2 transition-transform">→</span>
              </button>
              <button className="group border-2 border-white/50 text-white px-10 py-4 rounded-xl font-heading font-semibold hover:bg-white hover:text-[#ff6b9d] hover:border-white transition-all duration-500 backdrop-blur-sm">
                Learn More
              </button>
            </div>
          </div>
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce z-20">
            <div className="w-8 h-14 rounded-full border-2 border-white/50 flex justify-center pt-3 bg-white/5 backdrop-blur-sm">
              <div className="w-2 h-4 bg-white/70 rounded-full animate-[scroll-down_1.5s_ease-in-out_infinite]"></div>
            </div>
          </div>
        </section>

        {/* Tailored Experiences */}
        <section className="px-8 max-w-7xl mx-auto mb-20">
          <div className="text-center mb-16">
            <div className="flex items-center justify-center gap-3 mb-4">
                <MdTune className="text-[#ff6b9d] text-3xl" />
                <h2 className="font-display text-2xl md:text-3xl font-bold text-on-surface">Tailored Experiences</h2>
            </div>
            <p className="text-on-surface-variant max-w-2xl mx-auto">Unified technology serving every facet of the beauty ecosystem.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            <div className="animated-border-card bg-white p-10 rounded-3xl flex flex-col h-full shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2">
              <div className="w-20 h-20 bg-[#ff6b9d]/10 rounded-2xl flex items-center justify-center mb-8 group-hover:bg-[#ff6b9d] group-hover:scale-110 transition-all duration-300">
                <MapPin size={40} className="text-[#ff6b9d] group-hover:text-white transition-colors duration-300" />
              </div>
              <h3 className="font-heading text-xl font-bold text-on-surface mb-6">Customer Services</h3>
              <ul className="space-y-4 mb-8 flex-grow">
                {customerServices.map((item) => (
                  <li key={item.title} className="flex items-start gap-3 group/item">
                    <item.icon size={18} className="text-[#ff6b9d] mt-1 flex-shrink-0 group-hover/item:scale-125 transition-transform" />
                    <div className="flex flex-col">
                      <span className="font-semibold text-sm">{item.title}</span>
                      {item.sub && <span className="text-xs text-on-surface-variant">{item.sub}</span>}
                    </div>
                  </li>
                ))}
              </ul>
              <button className="w-full py-3 bg-[#ff6b9d] text-white font-heading font-semibold text-sm rounded-xl hover:shadow-lg hover:shadow-[#ff6b9d]/30 transition-all duration-300 uppercase flex items-center justify-center gap-2">
                <MdPersonAdd />
                Get Started
              </button>
            </div>

            <div className="animated-border-card bg-white p-10 rounded-3xl flex flex-col h-full shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2">
              <div className="w-20 h-20 bg-[#ffd32a]/10 rounded-2xl flex items-center justify-center mb-8 group-hover:bg-[#ffd32a] group-hover:scale-110 transition-all duration-300">
                <Store size={40} className="text-[#ffd32a] group-hover:text-white transition-colors duration-300" />
              </div>
              <h3 className="font-heading text-xl font-bold text-on-surface mb-6">Salon Manager</h3>
              <ul className="space-y-4 mb-8 flex-grow">
                {salonManagerServices.map((item) => (
                  <li key={item.title} className="flex items-start gap-3 group/item">
                    <item.icon size={18} className="text-[#ffd32a] mt-1 flex-shrink-0 group-hover/item:scale-125 transition-transform" />
                    <div className="flex flex-col">
                      <span className="font-semibold text-sm">{item.title}</span>
                      {item.sub && <span className="text-xs text-on-surface-variant">{item.sub}</span>}
                    </div>
                  </li>
                ))}
              </ul>
              <button className="w-full py-3 bg-[#ffd32a] text-white font-heading font-semibold text-sm rounded-xl hover:shadow-lg hover:shadow-[#ffd32a]/30 transition-all duration-300 uppercase flex items-center justify-center gap-2">
                <MdStorefront />
                Manage Salon
              </button>
            </div>

            <div className="animated-border-card bg-white p-10 rounded-3xl flex flex-col h-full shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2">
              <div className="w-20 h-20 bg-purple-500/10 rounded-2xl flex items-center justify-center mb-8 group-hover:bg-purple-500 group-hover:scale-110 transition-all duration-300">
                <Scissors size={40} className="text-purple-500 group-hover:text-white transition-colors duration-300" />
              </div>
              <h3 className="font-heading text-xl font-bold text-on-surface mb-6">Stylist Services</h3>
              <ul className="space-y-4 mb-8 flex-grow">
                {stylistServices.map((item) => (
                  <li key={item.title} className="flex items-start gap-3 group/item">
                    <item.icon size={18} className="text-purple-500 mt-1 flex-shrink-0 group-hover/item:scale-125 transition-transform" />
                    <div className="flex flex-col">
                      <span className="font-semibold text-sm">{item.title}</span>
                      {item.sub && <span className="text-xs text-on-surface-variant">{item.sub}</span>}
                    </div>
                  </li>
                ))}
              </ul>
              <button className="w-full py-3 bg-purple-500 text-white font-heading font-semibold text-sm rounded-xl hover:shadow-lg hover:shadow-purple-500/30 transition-all duration-300 uppercase flex items-center justify-center gap-2">
                <MdContentCut />
                Join as Stylist
              </button>
            </div>
          </div>
        </section>

        {/* Built for Modern Beauty */}
        <section className="bg-surface-container py-32 px-8">
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <MdTune className="text-[#ff6b9d] text-3xl" />
                <h2 className="font-display text-2xl md:text-3xl font-bold text-on-surface">Built for the Modern Beauty Standard</h2>
              </div>
              <div className="space-y-6">
                <div className="flex gap-4 p-6 rounded-2xl bg-white shadow-sm hover:shadow-lg transition-all group">
                  <div className="w-16 h-16 rounded-2xl bg-[#ff6b9d]/10 flex items-center justify-center shrink-0 text-[#ff6b9d] group-hover:bg-[#ff6b9d] group-hover:text-white transition-all duration-300">
                    <Map size={28} />
                  </div>
                  <div>
                    <h4 className="font-heading font-semibold text-sm text-on-surface uppercase mb-2">Interactive Map System</h4>
                    <p className="text-on-surface-variant text-sm">Find the highest-rated salons in Kigali and beyond with precise geolocation.</p>
                  </div>
                </div>
                <div className="flex gap-4 p-6 rounded-2xl bg-white shadow-sm hover:shadow-lg transition-all group">
                  <div className="w-16 h-16 rounded-2xl bg-[#ffd32a]/10 flex items-center justify-center shrink-0 text-[#ffd32a] group-hover:bg-[#ffd32a] group-hover:text-white transition-all duration-300">
                    <Bell size={28} />
                  </div>
                  <div>
                    <h4 className="font-heading font-semibold text-sm text-on-surface uppercase mb-2">Real-time Notifications</h4>
                    <p className="text-on-surface-variant text-sm">Instant updates for bookings, arrivals, and payment confirmations.</p>
                  </div>
                </div>
                <div className="flex gap-4 p-6 rounded-2xl bg-white shadow-sm hover:shadow-lg transition-all group">
                  <div className="w-16 h-16 rounded-2xl bg-purple-500/10 flex items-center justify-center shrink-0 text-purple-500 group-hover:bg-purple-500 group-hover:text-white transition-all duration-300">
                    <Lock size={28} />
                  </div>
                  <div>
                    <h4 className="font-heading font-semibold text-sm text-on-surface uppercase mb-2">Secure Authentication</h4>
                    <p className="text-on-surface-variant text-sm">Role-based access ensuring your personal and business data stays private.</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="relative rounded-3xl overflow-hidden aspect-video shadow-2xl">
              <img className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" src="https://lh3.googleusercontent.com/aida-public/AB6AXuA5_YPz8pme2xOIPu-0iH490_ZfUwLtnPu0MOzgVhw7bbhtjSPASYJJMbRkkOoDoWMgBdiRfU18H3XFhCPfdLY4g9_uIi2xJmCYoG5oPF1T4k7jhShTelXmN3I47QwWLTld6kSLk1RJgzSV5bxN6QLoCjzoRLFd9FZmZB-wAdJzM4rNyQKKDBdCcO2Ytp5ZFO3L5ztZXh0QlbIBGHO8e3ogCLfKG8vQjhjYIfb9j5_ruW-9lSucifgX4U2mwvGxMFSC1ZhI6qsU5a6r" alt="Dashboard interface" />
              <div className="absolute inset-0 bg-gradient-to-br from-[#ff6b9d]/10 to-transparent"></div>
            </div>
          </div>
        </section>

        <section className="py-16 px-6 md:px-8 max-w-7xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="font-serif text-2xl font-bold text-primary mb-4">The Glams Advantage</h2>
            <div className="w-24 h-1 bg-primary mx-auto mb-6"></div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div className="p-6">
              <h3 className="font-serif text-3xl md:text-4xl font-bold text-primary mb-2">98%</h3>
              <p className="font-sans font-semibold text-xs text-on-surface uppercase">On-time Rate</p>
            </div>
            <div className="p-6">
              <h3 className="font-serif text-3xl md:text-4xl font-bold text-primary mb-2">500+</h3>
              <p className="font-sans font-semibold text-xs text-on-surface uppercase">Partner Salons</p>
            </div>
            <div className="p-6">
              <h3 className="font-serif text-3xl md:text-4xl font-bold text-primary mb-2">Kigali</h3>
              <p className="font-sans font-semibold text-xs text-on-surface uppercase">Local Experts</p>
            </div>
            <div className="p-6">
              <h3 className="font-serif text-3xl md:text-4xl font-bold text-primary mb-2">Secure</h3>
              <p className="font-sans font-semibold text-xs text-on-surface uppercase">Momo Integrated</p>
            </div>
          </div>
        </section>

        <section className="bg-primary py-16 px-6 text-center">
            <h2 className="font-serif text-2xl md:text-3xl lg:text-4xl font-bold text-white mb-6">Ready to Experience Smart Beauty Services?</h2>
          <p className="text-lg text-on-primary-container mb-12 max-w-2xl mx-auto opacity-90">Join thousands of customers and businesses transforming the Rwandan beauty industry today.</p>
          <div className="flex flex-wrap justify-center gap-4">
            <button className="font-sans font-semibold text-sm px-8 py-4 bg-white text-primary rounded-lg hover:shadow-xl transition-all uppercase">Explore Salons</button>
            <button className="font-sans font-semibold text-sm px-8 py-4 border-2 border-white text-white rounded-lg hover:bg-white/10 transition-all uppercase">Register Salon</button>
            <button className="font-sans font-semibold text-sm px-8 py-4 bg-primary-container text-white rounded-lg hover:shadow-xl transition-all uppercase">Join as Stylist</button>
          </div>
        </section>
      </main>

      <footer className="bg-stone-100 w-full py-12 px-6 border-t border-stone-200">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-7xl mx-auto">
          <div>
            <div className="font-serif text-lg font-bold text-stone-800 mb-4">Glams Rwanda</div>
            <p className="text-stone-500 text-xs mb-6 max-w-sm">© 2024 Glams Rwanda. Digital Luxury for Rwandan Beauty. Elevating the standard of service across the nation.</p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <h5 className="font-sans font-semibold text-xs text-stone-900 mb-4 uppercase">Company</h5>
              <ul className="space-y-2">
                <li><Link to="/about" className="text-stone-500 hover:text-primary text-xs transition-colors">About Us</Link></li>
                <li><a href="#" className="text-stone-500 hover:text-primary text-xs transition-colors">Partnerships</a></li>
              </ul>
            </div>
            <div>
              <h5 className="font-sans font-semibold text-xs text-stone-900 mb-4 uppercase">Support</h5>
              <ul className="space-y-2">
                <li><a href="#" className="text-stone-500 hover:text-primary text-xs transition-colors">Privacy</a></li>
                <li><a href="#" className="text-stone-500 hover:text-primary text-xs transition-colors">Support</a></li>
              </ul>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default ServicesPage

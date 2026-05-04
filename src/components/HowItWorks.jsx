import { useEffect, useRef, useState } from 'react'
import { User, Store, Scissors, CheckCircle } from 'lucide-react'

const HowItWorks = () => {
  const sectionRef = useRef(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true)
      },
      { threshold: 0.1 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  const roles = [
    {
      icon: User,
      title: 'For Customers',
      features: ['Discover Top Salons', 'Instant Booking', 'Seamless Payments'],
      cta: 'Get Started',
    },
    {
      icon: Store,
      title: 'For Salon Managers',
      features: ['Manage Appointments', 'Track Sales & Growth', 'Staff Scheduling'],
      cta: 'Register Salon',
    },
    {
      icon: Scissors,
      title: 'For Stylists',
      features: ['Build Your Portfolio', 'Manage Your Schedule', 'Connect with Clients'],
      cta: 'Join as Stylist',
    },
  ]

  return (
    <section
      ref={sectionRef}
      id="how-it-works"
      className="py-16 px-8 max-w-7xl mx-auto"
    >
      <div className={`text-center mb-12 transition-all duration-800 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
        <h2 className="font-serif text-2xl md:text-3xl font-bold text-on-surface">How Glams Rwanda Works</h2>
        <p className="text-on-surface-variant mt-2 text-sm">Experience a seamless journey tailored to your role.</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {roles.map((role, index) => (
          <div
            key={role.title}
            className={`sliding-border-card p-6 rounded-2xl bg-white flex flex-col items-center text-center group transition-all duration-500 hover:-translate-y-2 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
            style={{ transitionDelay: `${index * 150}ms` }}
          >
            <div className="w-12 h-12 bg-primary-fixed text-[#8E5A5A] rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
              <role.icon size={24} />
            </div>
            <h3 className="font-serif text-lg font-bold text-[#8E5A5A] mb-3">{role.title}</h3>
            <ul className="space-y-3 text-on-surface-variant text-sm mb-6">
              {role.features.map((feature) => (
                <li key={feature} className="flex items-center justify-center gap-2">
                  <CheckCircle size={14} className="text-[#8E5A5A]" />
                  {feature}
                </li>
              ))}
            </ul>
            <button className="mt-auto text-[#8E5A5A] font-sans font-semibold text-sm border-b border-[#8E5A5A]/30 hover:border-[#8E5A5A] transition-all pb-1">
              {role.cta}
            </button>
          </div>
        ))}
      </div>
    </section>
  )
}

export default HowItWorks

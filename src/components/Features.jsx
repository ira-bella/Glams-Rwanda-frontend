import { useEffect, useRef, useState } from 'react'
import { MapPin, Calendar, Shield, BadgeCheck } from 'lucide-react'

const Features = () => {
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

  const features = [
    { icon: MapPin, title: 'Map-based Discovery', description: 'Find top-rated salons in your immediate vicinity with our interactive Kigali map interface.' },
    { icon: Calendar, title: 'Digital Booking', description: 'Say goodbye to waiting. Real-time availability allows you to secure your spot in seconds.' },
    { icon: Shield, title: 'Salon Management', description: 'A complete suite of tools for owners to manage appointments, staff, and financial growth.' },
    { icon: BadgeCheck, title: 'Stylist Accountability', description: 'Verified profiles and portfolio showcases ensure you always know you\'re in professional hands.' },
  ]

  return (
    <section
      ref={sectionRef}
      className="py-16 px-8 max-w-7xl mx-auto"
    >
      <div className={`text-center mb-12 transition-all duration-800 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
        <h2 className="font-serif text-2xl md:text-3xl font-bold text-on-surface mb-2">Smart Features for Smart Beauty</h2>
        <p className="text-on-surface-variant text-sm">Technology that puts you in control of your glam.</p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {features.map((feature, index) => (
          <div
            key={feature.title}
            className={`p-4 bg-white border border-outline-variant/30 rounded-xl hover:shadow-xl transition-all duration-500 group ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
            style={{ transitionDelay: `${index * 100}ms` }}
          >
            <div className="text-[#8E5A5A] mb-3 group-hover:scale-110 transition-transform inline-block">
              <feature.icon size={32} />
            </div>
            <h4 className="font-serif text-sm font-bold mb-1">{feature.title}</h4>
            <p className="text-on-surface-variant text-xs">{feature.description}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Features

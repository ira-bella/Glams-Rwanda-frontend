import { useEffect, useRef, useState } from 'react'
import { Eye, Rocket } from 'lucide-react'

const VisionMission = () => {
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

  const cards = [
    {
      icon: Eye,
      title: 'Our Vision',
      description: 'To become the leading digital catalyst for the African beauty industry, starting from Rwanda, by creating a world where every beauty professional has the tools to thrive and every client experiences radiant elegance.',
    },
    {
      icon: Rocket,
      title: 'Our Mission',
      description: 'Our mission is to digitize and elevate the beauty experience in Rwanda, making premium pampering accessible to everyone through innovative technology, reliable scheduling, and transparent accountability.',
    },
  ]

  return (
    <section
      ref={sectionRef}
      className="bg-surface-container-low py-16 transition-all duration-800"
    >
      <div className={`px-8 max-w-7xl mx-auto transition-all duration-800 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
        <div className="text-center mb-12">
          <h2 className="font-serif text-2xl font-bold text-on-surface mb-2">Our Foundation</h2>
          <p className="text-on-surface-variant text-sm">Built on trust, technology, and a passion for beauty.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {cards.map((card, index) => (
            <div
              key={card.title}
              className="sliding-border-card bg-white p-6 rounded-xl group transition-all duration-500 hover:-translate-y-2 shadow-sm"
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className="w-12 h-12 bg-primary-fixed rounded-full flex items-center justify-center mb-4 text-[#8E5A5A]">
                <card.icon size={24} />
              </div>
              <h3 className="font-serif text-lg font-bold text-[#8E5A5A] mb-3">{card.title}</h3>
              <p className="text-on-surface-variant text-sm leading-relaxed">{card.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default VisionMission

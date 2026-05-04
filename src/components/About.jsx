import { useEffect, useRef, useState } from 'react'
import { ArrowRight } from 'lucide-react'

const About = () => {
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

  return (
    <section
      ref={sectionRef}
      id="about"
      className={`py-16 px-8 max-w-7xl mx-auto transition-all duration-800 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-4">
          <span className="text-[#8E5A5A] font-sans font-semibold text-xs tracking-widest uppercase">Our Story</span>
          <h2 className="font-serif text-2xl md:text-3xl font-bold leading-tight text-on-surface">
            Digitizing Rwandas Beauty Industry with Elegance
          </h2>
          <p className="text-on-surface-variant leading-relaxed">
            At Glams Rwanda, we believe that beauty services should be as seamless as they are transformative. We are pioneering the digital evolution of Rwandas grooming landscape by bridging the gap between world-class stylists and discerning clients.
          </p>
          <p className="text-on-surface-variant text-sm">
            Our platform isn't just a booking tool; its an ecosystem designed to empower local businesses, showcase artisanal talent, and provide a premium, friction-free experience for every customer across Kigali and beyond.
          </p>
          <div className="pt-2">
            <button className="text-[#8E5A5A] font-sans font-semibold text-sm flex items-center gap-2 group">
              Learn more about our journey
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
        <div className="relative">
          <div className="aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl">
            <img
              alt="The Spirit of Glams Rwanda"
              className="w-full h-full object-cover"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAdgyD1BWUNEcQ2lDY9F_m84MzATf4RrGHlywCwHh4jAZHP5nHpeNJK357t8GbCrBhRmu_I0zuNVYExy7oVnHvrfMbq_DRyE5V5qbHsU3FqSg4A9EjCd6Ynd0rflfHx3uTY2h2MLjE3pHLFBJUto6n-O6lzrNWS39q7BQe38DjSmWPzPS2NRIoUnznVEyKlDQdznMFqlj9F2KEL0y3y4xn_2BbvQswx0N-UEtPAL_ZhBtxQAVelomIBZQSSq9H3BEVNVoY8boRB0SqH"
            />
          </div>
          <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-xl shadow-xl hidden md:block max-w-xs">
            <p className="font-serif text-lg font-bold text-[#8E5A5A]">100+</p>
            <p className="text-xs text-on-surface-variant">Premium Salons Digitized in 2024</p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About

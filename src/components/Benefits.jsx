import { useEffect, useRef, useState } from 'react'
import { Clock, ShieldCheck } from 'lucide-react'

const Benefits = () => {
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

  const benefits = [
    {
      icon: Clock,
      title: 'Time-Saving Efficiency',
      description: 'Say goodbye to long waiting times and phone call tag. Book your preferred slot in seconds.',
    },
    {
      icon: ShieldCheck,
      title: 'Professional Management',
      description: 'We empower salon owners with digital tools to provide consistent, world-class service.',
    },
  ]

  return (
    <section
      ref={sectionRef}
      className="bg-[#8E5A5A] text-white py-16 transition-all duration-800"
    >
      <div className={`px-8 max-w-7xl mx-auto flex flex-col md:flex-row gap-12 items-center transition-all duration-800 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
        <div className="md:w-1/2">
          <h2 className="font-serif text-3xl md:text-4xl font-bold mb-6">Why Choose Glams Rwanda?</h2>
          <div className="space-y-4">
            {benefits.map((benefit) => (
              <div key={benefit.title} className="flex gap-4 group">
                <benefit.icon size={32} className="opacity-80 group-hover:scale-110 transition-transform flex-shrink-0" />
                <div>
                  <h4 className="font-serif text-lg font-bold mb-1">{benefit.title}</h4>
                  <p className="opacity-80 text-sm">{benefit.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="md:w-1/2 grid grid-cols-2 gap-4">
          <img
            alt="Stylist Expertise"
            className="rounded-xl h-48 w-full object-cover shadow-lg translate-y-6 hover:translate-y-4 transition-transform duration-300"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAdgyD1BWUNEcQ2lDY9F_m84MzATf4RrGHlywCwHh4jAZHP5nHpeNJK357t8GbCrBhRmu_I0zuNVYExy7oVnHvrfMbq_DRyE5V5qbHsU3FqSg4A9EjCd6Ynd0rflfHx3uTY2h2MLjE3pHLFBJUto6n-O6lzrNWS39q7BQe38DjSmWPzPS2NRIoUnznVEyKlDQdznMFqlj9F2KEL0y3y4xn_2BbvQswx0N-UEtPAL_ZhBtxQAVelomIBZQSSq9H3BEVNVoY8boRB0SqH"
          />
          <img
            alt="Beauty Products"
            className="rounded-xl h-48 w-full object-cover shadow-lg hover:-translate-y-2 transition-transform duration-300"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuASJIhvnnMfBLL0nWKmdiZ4IkE5P0qzr8jwlNIyRoNciEnilkio_LyNgjHBVh280I9MAnLwYTZkEmNUk37o33k3KfmOMOK-hlXARZF06sTZeRbiC6cDX-A1A00XUzPSB1z2bC8SlIsD0lQ3g_YZaPVX-1j-wgIUJeTmuk7GuC-MI9L2hJUIrA7QFiRdt_Fq3PzfVT2iYTDU8ziip1fPq7SAEIWU_yqeeQ693caBsnaJKZLpmHE2v6TFyu5HZhd21UuvJk3UlVQzevd8"
          />
        </div>
      </div>
    </section>
  )
}

export default Benefits

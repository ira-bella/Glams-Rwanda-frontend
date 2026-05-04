import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'

const CTA = () => {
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
      className={`py-16 px-8 text-center max-w-4xl mx-auto transition-all duration-800 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
    >
      <h2 className="font-serif text-2xl md:text-3xl font-bold text-on-surface mb-6 italic">
        "Our mission is to digitize and elevate the beauty experience in Rwanda, making premium pampering accessible to everyone through technology."
      </h2>
      <div className="w-24 h-1 bg-[#8E5A5A] mx-auto mb-8"></div>
      <div className="bg-surface-container p-6 rounded-2xl">
        <h3 className="font-serif text-xl md:text-2xl font-bold mb-4">Ready To Experience Modern Beauty Services?</h3>
        <div className="flex flex-wrap justify-center gap-4">
          <button className="bg-[#8E5A5A] text-white px-6 py-3 rounded-lg font-sans font-semibold text-sm hover:scale-105 transition-transform duration-300">
            Explore Salons Now
          </button>
          <Link
            to="/about"
            className="border border-[#8E5A5A] text-[#8E5A5A] px-6 py-3 rounded-lg font-sans font-semibold text-sm hover:bg-[#8E5A5A] hover:text-white transition-all duration-300"
          >
            Register Your Business
          </Link>
        </div>
      </div>
    </section>
  )
}

export default CTA

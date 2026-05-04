import { useEffect, useRef, useState } from 'react'
import { Star, ArrowRight } from 'lucide-react'

const Salons = () => {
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

  const salons = [
    { name: 'Bella Beauty', rating: 4.9, distance: '0.8 km', location: 'Nyarutarama', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB-UKtAfZIbyYgrCpL28XrclBB-ELw3OG1OzCIq_HyLnhXwVs_4MsTUD3ULCV6n_OlsYS4gWQbBNIFoLyqF1rK-u6hh83j2VKC5dxPMWxaXzPPdYJwi5g92DpTmmglgnpX8DBgozjBlsE3dOB6W2l210-qv5Rg5eDcBkM4YLXt3a_MMzXZlu_cmKylUblTCFNi1JcBV91n_ubgvmQmpefRshdz1hIVq5zTTfGl_R4QMUIE5buhjgfOjYuemdSoa9QqISJhTnQw78fmi' },
    { name: 'Kigali Glam', rating: 4.8, distance: '1.2 km', location: 'Kimihurura', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCGi8S8RXHMNjlkXUJPxxQryMruvH2CICymFM4385v7zCKkag3TTUW07rrNjW-1ZQ_x0BH0Abv4NM5QouVncjAkMqi2k6Io2eF9bQaeYQUm1k9SFCnZM_UnPGkESP1kg8ZT2R0MFDP_wA_VHYZNnT_PHov5yuAtfgL2mMN_pN8icvAofN97mRKYRQYLBaenxeFjbHlcI5vPTRr-EU98YFFLJeQi5x55BU5IjVeECx-yH3u6szcoezZh79WWLauuvFqF9t4Rhs-H1re5' },
    { name: 'Nappy Braids', rating: 5.0, distance: '2.4 km', location: 'Kiyovu', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA5GKEEVThwRHSEqEJmeUTX0FRgS9g5GRkF0kNgKG-XDM2Si_baWTv1_SccwylTw5uPyqmhS0b1BDIbRsvt-QHnNj-HzqjGI1Ku5VLxjqAeUMe_dqNwioWNlWQ9l9G8KjBR4qJaIADcZhIhnwj6P_5eH2MKNdEVleREg8LxcpWHWtuIO1l4gh-VhrsH1iTZ-mrJzq9CFY6-Xnt8ZILxXKshAFTpgDNj2-ptjetrFTe4X-6GJkg61jhFCnNBd4wBj02-PaWUhBQAX1AQ' },
  ]

  return (
    <section
      ref={sectionRef}
      id="salons"
      className="py-16 px-8 max-w-7xl mx-auto"
    >
      <div className={`flex flex-col md:flex-row justify-between items-end mb-8 gap-4 transition-all duration-800 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
        <div>
          <h2 className="font-serif text-2xl md:text-3xl font-bold text-on-surface mb-2">Find Nearby Salons</h2>
          <p className="text-on-surface-variant text-sm">Curated premium beauty spaces in your neighborhood.</p>
        </div>
        <button className="flex items-center gap-2 text-[#8E5A5A] font-sans font-semibold text-sm group">
          View Kigali Map <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
        </button>
      </div>
      <div className={`grid grid-cols-1 lg:grid-cols-12 gap-6 items-start transition-all duration-800 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
        <div className="lg:col-span-4 h-96 rounded-xl overflow-hidden shadow-sm relative">
          <img
            alt="Map of Kigali"
            className="w-full h-full object-cover grayscale opacity-80"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDkB-5gwxFdZMpnMiESWvs4qlWluRMGs5JH_s9cktC-ST5MrwgwdAZTexS8ytBplkHwMUSrJvboJDu6HOh48ReaqJyKHInW2cfdLmLe13IrlpB2DY7IdvyLLIYf6sTSEoRoQFtGy0Srj-mebG0UZ2XACL3MeEY5l5NNmdKVFEmN-qtooMB6dzsHHUgxN2Y5RIRKxMnO-RvBBzOxOa1jHP52NtiqX7XARPN0X96-neMhjt-2KymOasDyr4m-FMLuGITVcO30NIlC2oiG"
          />
          <div className="absolute bottom-4 left-4 right-4 bg-white/90 backdrop-blur p-3 rounded-lg shadow-lg">
            <p className="font-sans font-bold text-xs text-[#8E5A5A]">CURRENTLY BROWSING</p>
            <p className="font-serif text-base font-bold text-on-surface">Kigali City Central</p>
          </div>
        </div>
        <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-3 gap-4">
          {salons.map((salon, index) => (
            <div
              key={salon.name}
              className="card-hover-border bg-surface-container-low rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-500 group"
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className="h-48 overflow-hidden">
                <img
                  alt={salon.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  src={salon.image}
                />
              </div>
              <div className="p-3">
                <div className="flex justify-between items-start mb-1">
                  <h3 className="font-serif text-base font-bold text-on-surface">{salon.name}</h3>
                  <span className="flex items-center gap-1 text-[#8E5A5A] font-sans font-bold text-xs">
                    <Star size={12} fill="currentColor" /> {salon.rating}
                  </span>
                </div>
                <p className="text-on-surface-variant font-sans text-xs mb-3">{salon.distance} • {salon.location}</p>
                <button className="w-full py-2 border border-outline text-on-surface font-sans font-semibold text-sm hover:bg-primary-container hover:text-on-primary-container hover:border-transparent transition-colors duration-300">
                  View Salon
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Salons

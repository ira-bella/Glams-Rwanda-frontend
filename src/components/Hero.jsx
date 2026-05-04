import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

const Hero = () => {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden pt-16">
      <div className="absolute inset-0 z-0">
        <img
          alt="Premium Rwandan Salon"
          className="w-full h-full object-cover"
          loading="eager"
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuCHN-rjPN0QQrc9a-VSCkc1qNw7MhYXwqL_MnQ9VF241XyWP5FNSqOXFT_d1j85Ynd6JiMo7Qb0B8jtYp9Pe9y7WcUzMqc4d109cxsh2oREwPah38ymOGnRR9ctluBcp0VfZPmqkVve_jlQKEGj_whGIGrQgSHXd18-buwKiNz-VQOfP-kMs2LagTLea6v7t-cJq17wwl1M738QSAofPnT3TjrKftQEB6eWoY-wXq_0TA6KfBlfmQ_jRcVLWqASgbBWIYQTV-GBj"
        />
        <div className="absolute inset-0 bg-black/40"></div>
      </div>
      <div className={`relative z-10 max-w-4xl px-8 text-center text-white transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
        <h1 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold mb-6 drop-shadow-lg">
          Discover, Book & Manage Beauty Services Easily
        </h1>
        <p className="text-base md:text-lg mb-6 max-w-2xl mx-auto opacity-95">
          Glams Rwanda is a digital beauty platform connecting customers, salon managers, and stylists through salon discovery, appointment booking, and salon management tools.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button className="bg-[#8E5A5A] text-white px-6 py-3 rounded-lg font-sans font-semibold hover:shadow-[0_0_20px_rgba(142,90,90,0.4)] transition-all duration-300">
            Explore Salons
          </button>
          <Link
            to="/about"
            className="border-2 border-white text-white px-6 py-3 rounded-lg font-sans font-semibold hover:bg-white hover:text-[#8E5A5A] transition-all duration-300 text-center"
          >
            Register Your Salon
          </Link>
        </div>
      </div>
    </section>
  )
}

export default Hero

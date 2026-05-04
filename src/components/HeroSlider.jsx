import { useState, useEffect } from 'react'

const slides = [
  {
    id: 1,
    title: 'Discover, Book & Manage',
    subtitle: 'Beauty Services Easily',
    description: 'Glams Rwanda connects customers, salon managers, and stylists through seamless salon discovery, instant booking, and powerful management tools.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCHN-rjPN0QQrc9a-VSCkc1qNw7MhYXwqL_MnQ9VF2Vx241XyWP5FNSqOXFT_d1j85Ynd6JiMo7Qb0B8jtYp9Pe9y7WcUzMqc4d109cxsh2oREwPah38ymOGnRR9ctluBcp0VfZPmqkVve_jlQKEGj_whGIGrQgSHXd18-buwKiNz-VQOfP-kMs2LagTLea6v7t-cJq17wwl1M738QSAofPnT3TjrKftQEB6eWoY-wXq_0TA6KfBlfmQ_jRcVLWqASgbBWIYQTV-GBj',
    cta: 'Explore Salons',
    ctaSecondary: 'Register Your Salon'
  },
  {
    id: 2,
    title: 'Premium Beauty',
    subtitle: 'Experience Redefined',
    description: 'Discover Rwanda\'s finest salons with world-class service. Book appointments instantly and experience beauty like never before.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAdgyD1BWUNEcQ2lDY9F_m84MzATf4RrGHlywCwHh4jAZHP5nHpeNJK357t8GbCrBhRmu_I0zuNVYExy7oVnHvrfMbq_DRyE5V5qbHsU3FqSg4A9EjCd6Ynd0rflfHx3uTY2h2MLjE3pHLFBJUto6n-O6lzrNWS39q7BQe38DjSmWPzPS2NRIoUnznVEyKlDQdznMFqlj9F2KEL0y3y4xn_2BbvQswx0N-UEtPAL_ZhBtxQAVelomIBZQSSq9H3BEVNVoY8boRB0SqH',
    cta: 'View Services',
    ctaSecondary: 'Learn More'
  },
  {
    id: 3,
    title: 'Your Beauty Journey',
    subtitle: 'Starts Right Here',
    description: 'Join thousands of satisfied customers who trust Glams Rwanda for their beauty needs. Digital booking made simple and elegant.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuASJIhvnnMfBLL0nWKmdiZ4IkE5P0qzr8jwlNIyRoNciEnilkio_LyNgjHBVh280I9MAnLwYTZkEmNUk37o33k3KfmOMOK-hlXARZF06sTZeRbiC6cDX-A1A00XUzPSB1z2bC8SlIsD0lQ3g_YZaPVX-1j-wgIUJeTmuk7GuC-MI9L2hJUIrA7QFiRdt_Fq3PzfVT2iYTDU8ziip1fPq7SAEIWU_yqeeQ693caBsnaJKZLpmHE2v6TFyu5HZhd21UuvJk3UlVQzevd8',
    cta: 'Get Started',
    ctaSecondary: 'Browse Salons'
  }
]

const HeroSlider = () => {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [isAnimating, setIsAnimating] = useState(false)

  useEffect(() => {
    const timer = setInterval(() => {
      setIsAnimating(true)
      setTimeout(() => {
        setCurrentSlide((prev) => (prev + 1) % slides.length)
        setIsAnimating(false)
      }, 500)
    }, 5000)

    return () => clearInterval(timer)
  }, [])

  const goToSlide = (index) => {
    if (index === currentSlide) return
    setIsAnimating(true)
    setTimeout(() => {
      setCurrentSlide(index)
      setIsAnimating(false)
    }, 500)
  }

  const slide = slides[currentSlide]

  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden pt-16">
      <div className="absolute inset-0 z-0">
        {slides.map((s, index) => (
          <div
            key={s.id}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              index === currentSlide ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <img
              alt={s.title}
              className="w-full h-full object-cover scale-110 animate-[slow-zoom_20s_ease-in-out_infinite_alternate]"
              src={s.image}
            />
          </div>
        ))}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-[#ff6b9d]/20 via-transparent to-[#ffd32a]/20"></div>
      </div>

      <div className={`relative z-10 max-w-5xl px-8 text-center text-white transition-all duration-700 ${
        isAnimating ? 'opacity-0 translate-y-8' : 'opacity-100 translate-y-0'
      }`}>
        <div className="mb-6 inline-block">
          <span className="inline-block px-8 py-3 bg-glass rounded-full text-sm font-semibold tracking-[0.2em] uppercase border border-white/30 shadow-lg">
            Digital Beauty Platform
          </span>
        </div>
        <h1 className="font-display text-4xl md:text-5xl lg:text-7xl font-bold mb-6 drop-shadow-2xl leading-[1.1]">
          {slide.title}<br/>
          <span className="text-gradient bg-gradient-to-r from-[#ffd32a] to-white bg-clip-text text-transparent">{slide.subtitle}</span>
        </h1>
        <p className="font-body text-lg md:text-xl mb-10 max-w-3xl mx-auto opacity-95 leading-relaxed text-white/90">
          {slide.description}
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button className="group bg-[#ff6b9d] text-white px-10 py-4 rounded-xl font-heading font-semibold hover:shadow-[0_20px_40px_-10px_rgba(255,107,157,0.5)] hover:scale-105 transition-all duration-500 active:scale-95 shadow-2xl">
            {slide.cta}
            <span className="inline-block ml-2 group-hover:translate-x-2 transition-transform">→</span>
          </button>
          <button className="group border-2 border-white/50 text-white px-10 py-4 rounded-xl font-heading font-semibold hover:bg-white hover:text-[#ff6b9d] hover:border-white transition-all duration-500 backdrop-blur-sm">
            {slide.ctaSecondary}
          </button>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-3 z-20">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`transition-all duration-500 rounded-full ${
              index === currentSlide
                ? 'w-12 h-3 bg-[#ff6b9d] shadow-[0_0_20px_rgba(255,107,157,0.8)]'
                : 'w-3 h-3 bg-white/50 hover:bg-white/80'
            }`}
          />
        ))}
      </div>

      <div className="absolute bottom-8 right-8 animate-bounce z-20">
        <div className="w-8 h-14 rounded-full border-2 border-white/50 flex justify-center pt-3 bg-white/10 backdrop-blur-sm">
          <div className="w-2 h-4 bg-white/70 rounded-full animate-[scroll-down_1.5s_ease-in-out_infinite]"></div>
        </div>
      </div>
    </section>
  )
}

export default HeroSlider

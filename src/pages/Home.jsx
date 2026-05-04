import { useEffect, useRef, useState } from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import HeroSlider from '../components/HeroSlider'
import { MdAutoStories, MdSpa, MdLightbulb, MdExplore, MdArrowForward, MdContentCut, MdPalette, MdLocationOn, MdStorefront, MdPerson, MdCheckCircle, MdEventAvailable, MdSettings, MdVerified, MdSchedule, MdVerifiedUser, MdAutoAwesome, MdStar, MdStyle, MdBrush, MdVisibility, MdRocketLaunch, MdMap, MdBuild, MdApps } from 'react-icons/md';

const Home = () => {
  const [scrollY, setScrollY] = useState(0)

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('active')
          }
        })
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    )

    document.querySelectorAll('.reveal').forEach((el) => observer.observe(el))
    
    return () => observer.disconnect()
  }, [])

  return (
    <div className="bg-surface-right text-on-surface selection:bg-primary-fixed selection:text-on-primary-fixed">
      <Navbar />
      <main>
        <HeroSlider />

        {/* About Section */}
        <section className="py-32 px-8 max-w-7xl mx-auto reveal" id="about">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div className="space-y-8">
              <div className="inline-block">
                <span className=" font-semibold tracking-widest uppercase bg-[#ff6b9d]/10 px-6 py-3 rounded-full shadow-sm text-sm flex items-center gap-2">
                  <MdAutoStories className="text-lg" />
                  Our Story
                </span>
              </div>
                <h2 className="font-display text-4xl md:text-5xl leading-tight text-on-surface flex items-center gap-3">
                  <MdSpa className="text-4xl" />
                  Digitizing Rwanda's Beauty Industry with{' '}
                  <span className="">Elegance</span>
                </h2>
                <p className="text-on-surface-variant leading-relaxed text-lg flex items-start gap-3">
                  <MdLightbulb className="text-[#ff6b9d] mt-1 text-xl" />
                  At Glams Rwanda, we believe that beauty services should be as seamless as they are transformative. We are pioneering the digital evolution of Rwanda's grooming landscape.
                </p>
                <p className="text-on-surface-variant leading-relaxed flex items-start gap-3">
                  <MdApps className="text-[#ff6b9d] mt-1 text-xl" />
                  Our platform isn't just a booking tool; it's an ecosystem designed to empower local businesses, showcase artisanal talent, and provide a premium, friction-free experience for every customer across Kigali and beyond.
                </p>
              <div className="pt-4">
                <button className="group text-[#ff6b9d] font-semibold flex items-center gap-3 hover:gap-5 transition-all hover:text-[#c44569]">
                  <MdExplore />
                  Learn more about our journey
                  <MdArrowForward className="group-hover:translate-x-3 transition-transform text-xl" />
                </button>
              </div>
            </div>
            <div className="relative group">
              <div className="absolute -inset-6 bg-gradient-to-br from-[#ff6b9d]/20 via-[#ffd32a]/10 to-transparent rounded-3xl -rotate-3 group-hover:rotate-0 transition-transform duration-700 shadow-2xl"></div>
              <div className="relative aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl">
                <img
                  alt="The Spirit of Glams Rwanda"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuAdgyD1BWUNEcQ2lDY9F_m84MzATf4RrGHlywCwHh4jAZHP5nHpeNJK357t8GbCrBhRmu_I0zuNVYExy7oVnHvrfMbq_DRyE5V5qbHsU3FqSg4A9EjCd6Ynd0rflfHx3uTY2h2MLjE3pHLFBJUto6n-O6lzrNWS39q7BQe38DjSmWPzPS2NRIoUnznVEyKlDQdznMFqlj9F2KEL0y3y4xn_2BbvQswx0N-UEtPAL_ZhBtxQAVelomIBZQSSq9H3BEVNVoY8boRB0SqH"
                />
              </div>
              <div className="absolute -bottom-8 -left-8 bg-white p-8 rounded-3xl shadow-2xl hover:scale-110 transition-transform duration-500 border-2 border-[#ff6b9d]/20">
                <p className="text-[#ff6b9d] text-2xl font-bold">100+</p>
                <p className="text-sm text-on-surface-variant font-semibold">Premium Salons Digitized</p>
              </div>
            </div>
          </div>
        </section>

        {/* Vision & Mission */}
        <section className="bg-gradient-to-br from-[#fff5f0] to-[#ffe8e0] py-32 reveal">
          <div className="px-8 max-w-7xl mx-auto">
            <div className="text-center mb-20">
              <h2 className="text-on-surface mb-4 text-4xl md:text-5xl">Our Foundation</h2>
              <p className="text-on-surface-variant text-lg">Built on trust, technology, and a passion for beauty.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              {[
                {
                  title: 'Our Vision',
                  icon: MdVisibility,
                  desc: 'To become the leading digital catalyst for the African beauty industry, starting from Rwanda, by creating a world where every beauty professional has the tools to thrive.',
                  color: 'from-[#ff6b9d] to-[#c44569]',
                  bg: 'bg-[#ff6b9d]/10'
                },
                {
                  title: 'Our Mission',
                  icon: MdRocketLaunch,
                  desc: 'Our mission is to digitize and elevate the beauty experience in Rwanda, making premium pampering accessible to everyone through innovative technology.',
                  color: 'from-[#ffd32a] to-[#ffa502]',
                  bg: 'bg-[#ffd32a]/10'
                }
              ].map((item, index) => (
                <div 
                  key={item.title}
                  className="group relative bg-white p-12 rounded-3xl shadow-lg hover:shadow-2xl hover:-translate-y-4 transition-all duration-500 border-2 border-[#ff6b9d]/10 overflow-hidden"
                  style={{ animationDelay: `${index * 200}ms` }}
                >
                  <div className={`absolute -top-20 -right-20 w-64 h-64 bg-gradient-to-br ${item.color} opacity-[0.05] rounded-full group-hover:scale-150 transition-transform duration-700`}></div>
                  <div className={`w-24 h-24 ${item.bg} rounded-3xl flex items-center justify-center mb-8 group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 shadow-lg`}>
                    <item.icon className="text-5xl text-[#ff6b9d] group-hover:text-[#c44569] transition-colors duration-500" />
                  </div>
                  <h3 className="text-on-surface mb-6 text-2xl font-bold">{item.title}</h3>
                  <p className="text-on-surface-variant leading-relaxed text-lg">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Services Grid */}
        <section className="py-32 px-8 max-w-7xl mx-auto reveal" id="services">
          <div className="text-center mb-20">
            <h2 className="font-display text-on-surface mb-4 text-4xl md:text-5xl">Explore Beauty Services</h2>
            <p className="text-on-surface-variant text-lg">Tailored care for your unique beauty needs.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
              {[
                { 
                  title: 'Hair Styling', 
                  category: 'Expert Care',
                  icon: MdContentCut,
                  desc: 'Precision cuts, luxury treatments, and cultural braids.',
                  img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAdgyD1BWUNEcQ2lDY9F_m84MzATf4RrGHlywCwHh4jAZHP5nHpeNJK357t8GbCrBhRmu_I0zuNVYExy7oVnHvrfMbq_DRyE5V5qbHsU3FqSg4A9EjCd6Ynd0rflfHx3uTY2h2MLjE3pHLFBJUto6n-O6lzrNWS39q7BQe38DjSmWPzPS2NRIoUnznVEyKlDQdznMFqlj9F2KEL0y3y4xn_2BbvQswx0N-UEtPAL_ZhBtxQAVelomIBZQSSq9H3BEVNVoY8boRB0SqH'
                },
                { 
                  title: 'Bridal & Glam Makeup', 
                  category: 'Artistry',
                  icon: MdPalette,
                  desc: 'Professional makeup for weddings, events, and photoshoots.',
                  img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCH0Y8F0P9Z99W-2k9_S99X1Z9_W0z_fX0Y-fX0Y_X-X0z_fX0Y-fX0Y_X-X0z_fX0Y-fX0Y_X-X0z_fX0Y-fX0Y_X-X0z_fX0Y-fX0Y_X-X0z_fX0Y-fX0Y_X-X0z_fX0Y-fX0Y_X-X0z_fX0Y-fX0Y_X-'
                },
                { 
                  title: 'Facial & Spa', 
                  category: 'Wellness',
                  icon: MdSpa,
                  desc: 'Rejuvenating treatments for a radiant, healthy glow.',
                  img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuASJIhvnnMfBLL0nWKmdiZ4IkE5P0qzr8jwlNIyRoNciEnilkio_LyNgjHBVh280I9MAnLwYTZkEmNUk37o33k3KfmOMOK-hlXARZF06sTZeRbiC6cDX-A1A00XUzPSB1z2bC8SlIsD0lQ3g_YZaPVX-1j-wgIUJeTmuk7GuC-MI9L2hJUIrA7QFiRdt_Fq3PzfVT2iYTDU8ziip1fPq7SAEIWU_yqeeQ693caBsnaJKZLpmHE2v6TFyu5HZhd21UuvJk3UlVQzevd8'
                }
              ].map((service, index) => (
              <div 
                key={service.title}
                className="animated-border-card group rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-3 bg-white"
                style={{ transitionDelay: `${index * 150}ms` }}
              >
                <div className="h-64 overflow-hidden relative">
                  <img
                    alt={service.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    src={service.img}
                  />
                  <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-4 py-2 rounded-full flex items-center gap-2 shadow-lg">
                    <service.icon className="text-[#ff6b9d] text-lg" />
                    <span className="text-sm font-semibold text-on-surface">{service.category}</span>
                  </div>
                </div>
                <div className="p-8">
                  <div className="flex items-center gap-3 mb-4">
                    <service.icon className="text-[#ff6b9d] text-2xl" />
                    <h3 className="text-2xl font-bold text-on-surface">{service.title}</h3>
                  </div>
                  <p className="text-on-surface-variant leading-relaxed">{service.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Find Nearby Salons */}
        <section className="py-32 px-8 max-w-7xl mx-auto reveal" id="salons">
            <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
            <div>
              <h2 className="text-on-surface mb-4 text-4xl md:text-5xl">How Glams Rwanda Works</h2>
              <p className="text-on-surface-variant text-lg">Experience a seamless journey tailored to your role.</p>
            </div>
                <div className="flex items-center gap-3 text-[#ff6b9d] font-semibold cursor-pointer group bg-[#ff6b9d]/10 px-8 py-4 rounded-full hover:bg-[#ff6b9d] hover:text-white transition-all duration-300 shadow-lg hover:shadow-xl">
                View Kigali Map
                <MdArrowForward className="group-hover:translate-x-3 transition-transform" />
              </div>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-4 h-[600px] rounded-3xl overflow-hidden shadow-2xl relative group">
              <img
                alt="Map of Kigali"
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDkB-5gwxFdZMpnMiESWvs4qlWluRMGs5JH_s9cktC-ST5MrwgwdAZTexS8ytBplkHwMUSrJvboJDu6HOh48ReaqJyKHInW2cfdLmLe13IrlpB2DY7IdvyLLIYf6sTSEoRoQFtGy0Srj-mebG0UZ2XACL3MeEY5l5NNmdKVFEmN-qtooMB6dzsHHUgxN2Y5RIRKxMnO-RvBBzOxOa1jHP52NtiqX7XARPN0X96-neMhjt-2KymOasDyr4m-FMLuGITVcO30NIlC2oiG"
              />
              <div className="absolute bottom-8 left-8 right-8 bg-white/95 backdrop-blur-md p-8 rounded-2xl shadow-2xl border-2 border-white/50">
                <p className="font-bold tracking-widest text-[#ff6b9d] text-sm">CURRENTLY BROWSING</p>
                <p className="text-on-surface text-2xl font-bold">Kigali City Central</p>
              </div>
            </div>
            <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-3 gap-8">
                             {[
                { name: 'Bella Beauty', rating: 4.9, dist: '0.8 km', area: 'Nyarutarama', icon: MdContentCut, img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB-UKtAfZIbyYgrCpL28XrclBB-ELw3OG1OzCIq_HyLnhXwVs_4MsTUD3ULCV6n_OlsYS4gWQbBNIFoLyqF1rK-u6hh83j2VKC5dxPMWxaXzPPdYJwi5g92DpTmmglgnpX8DBgozjBlsE3dOB6W2l210-qv5Rg5eDcBkM4YLXt3a_MMzXZlu_cmKylUblTCFNi1JcBV91n_ubgvmQmpefRshdz1hIVq5zTTfGl_R4QMUIE5buhjgfOjYuemdSoa9QqISJhTnQw78fmi' },
                { name: 'Kigali Glam', rating: 4.8, dist: '1.2 km', area: 'Kimihurura', icon: MdBrush, img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCGi8S8RXHMNjlkXUJPxxQryMruvH2CICymFM4385v7zCKkag3TTUW07rrNjW-1ZQ_x0BH0Abv4NM5QouVncjAkMqi2k6Io2eF9bQaeYQUm1k9SFCnZM_UnPGkESP1kg8ZT2R0MFDP_wA_VHYZNnT_PHov5yuAtfgL2mMN_pN8icvAofN97mRKYRQYLBaenxeFjbHlcI5vPTRr-EU98YFFLJeQi5x55BU5IjVeECx-yH3u6szcoezZh79WWLauuvFqF9t4Rhs-H1re5' },
                { name: 'Nappy Braids', rating: 5.0, dist: '2.4 km', area: 'Kiyovu', icon: MdStyle, img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA5GKEEVThwRHSEqEJmeUTX0FRgS9g5GRkF0kNgKG-XDM2Si_baWTv1_SccwylTw5uPyqmhS0b1BDIbRsvt-QHnNj-HzqjGI1Ku5VLxjqAeUMe_dqNwioWNlWQ9l9G8KjBR4qJaIADcZhIhnwj6P_5eH2MKNdEVleREg8LxcpWHWtuIO1l4gh-VhrsH1iTZ-mrJzq9CFY6-Xnt8ZILxXKshAFTpgDNj2-ptjetrFTe4X-6GJkg61jhFCnNBd4wBj02-PaWUhBQAX1AQ' }
              ].map((salon, index) => (
                <div 
                  key={salon.name}
                  className="animated-border-card group bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl hover:-translate-y-3 transition-all duration-500"
                  style={{ transitionDelay: `${index * 100}ms` }}
                >
                  <div className="h-64 overflow-hidden relative">
                    <img
                      alt={salon.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                      src={salon.img}
                    />
                    <div className="absolute top-4 right-4 bg-white/95 backdrop-blur-sm px-4 py-2 rounded-full flex items-center gap-2 shadow-lg">
                      <MdStar className="text-[#ffd32a]" />
                      <span className="font-bold text-lg">{salon.rating}</span>
                    </div>
                    <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-2 rounded-full flex items-center gap-2 shadow-lg">
                      <salon.icon className="text-[#ff6b9d] text-lg" />
                    </div>
                  </div>
                  <div className="p-6">
                    <div className="flex items-center gap-3 mb-3">
                      <salon.icon className="text-[#ff6b9d] text-xl" />
                      <h3 className="text-on-surface text-xl font-bold">{salon.name}</h3>
                    </div>
                    <div className="flex items-center gap-2 mb-6 text-on-surface-variant text-sm">
                      <MdLocationOn className="text-base" />
                      {salon.dist} • {salon.area}
                    </div>
                    <button className="w-full py-3 border-2 border-[#ff6b9d]/20 text-on-surface font-semibold hover:bg-[#ff6b9d] hover:text-white hover:border-[#ff6b9d] transition-all duration-300 rounded-xl flex items-center justify-center gap-2">
                      <MdStorefront className="text-lg" />
                      View Salon
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section className="py-32 px-8 max-w-7xl mx-auto reveal" id="how-it-works">
          <div className="text-center mb-20">
            <h2 className="font-display text-on-surface mb-4 text-4xl md:text-5xl">How Glams Rwanda Works</h2>
              <p className="text-on-surface-variant text-lg">Experience a seamless journey tailored to your role.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
              {[
                {
                  role: 'For Customers',
                  icon: MdPerson,
                  color: 'from-[#ff6b9d] to-[#c44569]',
                  bg: 'bg-[#ff6b9d]/10',
                  features: ['Discover Top Salons', 'Instant Booking', 'Seamless Payments']
                },
                {
                  role: 'For Salon Managers',
                  icon: MdStorefront,
                  color: 'from-[#ffd32a] to-[#ffa502]',
                  bg: 'bg-[#ffd32a]/10',
                  features: ['Manage Appointments', 'Track Sales & Growth', 'Staff Scheduling']
                },
                {
                  role: 'For Stylists',
                  icon: MdContentCut,
                  color: 'from-purple-500 to-pink-500',
                  bg: 'bg-purple-500/10',
                  features: ['Build Your Portfolio', 'Manage Your Schedule', 'Connect with Clients']
                }
              ].map((item, index) => (
              <div 
                key={item.role}
                className="animated-border-card group relative bg-white p-12 rounded-3xl shadow-lg hover:shadow-2xl hover:-translate-y-4 transition-all duration-500 overflow-hidden"
                style={{ transitionDelay: `${index * 150}ms` }}
              >
                <div className={`absolute -top-16 -right-16 w-48 h-48 bg-gradient-to-br ${item.color} opacity-[0.05] rounded-full group-hover:scale-150 transition-transform duration-700`}></div>
                <div className="relative z-10">
                  <div className={`w-28 h-28 ${item.bg} rounded-3xl flex items-center justify-center mb-10 group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 shadow-lg`}>
                    <item.icon className="text-6xl text-[#ff6b9d] group-hover:text-[#c44569] transition-colors duration-500" />
                  </div>
                  <h3 className="text-on-surface mb-8 text-2xl font-bold">{item.role}</h3>
                  <ul className="space-y-5 text-on-surface-variant mb-10">
                    {item.features.map((f) => (
                      <li key={f} className="flex items-center gap-4">
                        <MdCheckCircle className="text-[#ff6b9d] text-2xl" />
                        <span className="font-medium">{f}</span>
                      </li>
                    ))}
                  </ul>
                  <a href={item.role.includes('Customers') ? '/register?role=customer' : item.role.includes('Managers') ? '/manager-register' : '/register?role=stylist'} className="mt-auto text-[#ff6b9d] font-semibold border-b-2 border-[#ff6b9d]/30 hover:border-[#ff6b9d] hover:gap-4 transition-all pb-2 flex items-center group/btn">
                    {item.role.includes('Customers') ? 'Get Started' : item.role.includes('Managers') ? 'Register Salon' : 'Join as Stylist'}
                    <MdArrowForward className="group-hover/btn:translate-x-3 transition-transform opacity-0 group-hover/btn:opacity-100" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Features Showcase */}
        <section className="py-32 px-8 max-w-7xl mx-auto reveal">
            <div className="text-center mb-20">
            <h2 className="text-on-surface mb-4 text-4xl md:text-5xl">Smart Features for Smart Beauty</h2>
            <p className="text-on-surface-variant text-lg">Technology that puts you in control of your glam.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                { icon: MdMap, title: 'Map-based Discovery', desc: 'Find top-rated salons in your immediate vicinity with our interactive Kigali map interface.', color: 'from-[#ff6b9d] to-[#c44569]' },
                { icon: MdEventAvailable, title: 'Digital Booking', desc: 'Say goodbye to waiting. Real-time availability allows you to secure your spot in seconds.', color: 'from-[#ffd32a] to-[#ffa502]' },
                { icon: MdBuild, title: 'Salon Management', desc: 'A complete suite of tools for owners to manage appointments, staff, and financial growth.', color: 'from-purple-500 to-pink-500' },
                { icon: MdVerified, title: 'Stylist Accountability', desc: 'Verified profiles and portfolio showcases ensure you always know you\'re in professional hands.', color: 'from-green-400 to-blue-500' }
              ].map((feature, index) => (
              <div 
                key={feature.title}
                className="animated-border-card group p-10 bg-white border-2 border-[#ff6b9d]/10 rounded-3xl hover:shadow-2xl hover:border-[#ff6b9d]/30 hover:-translate-y-3 transition-all duration-500"
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                  <div className="text-[#ff6b9d] mb-8 group-hover:scale-125 group-hover:rotate-6 transition-transform inline-block duration-500">
                    <feature.icon className="text-6xl" />
                  </div>
                <h4 className="text-on-surface mb-4 text-lg font-bold">{feature.title}</h4>
                <p className="text-on-surface-variant text-base leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Benefits Section */}
        <section className="bg-gradient-to-br from-[#ff6b9d] via-[#c44569] to-[#ff6b9d] text-white py-32 reveal relative overflow-hidden">
          <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width=&quot;60&quot; height=&quot;60&quot; viewBox=&quot;0 0 60 60&quot; xmlns=&quot;http://www.w3.org/2000/svg&quot;%3E%3Cg fill=&quot;none&quot; fill-rule=&quot;evenodd&quot;%3E%3Cg fill=&quot;%23ffffff&quot; fill-opacity=&quot;0.05&quot;%3E%3Cpath d=&quot;M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z&quot;/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] opacity-20"></div>
          <div className="px-8 max-w-7xl mx-auto flex flex-col md:flex-row gap-20 items-center relative z-10">
            <div className="md:w-1/2">
              <h2 className="font-display text-4xl md:text-5xl mb-12">Why Choose Glams Rwanda?</h2>
              <div className="space-y-10">
                {[
                  { icon: MdSchedule, title: 'Time-Saving Efficiency', desc: 'Say goodbye to long waiting times and phone call tag. Book your preferred slot in seconds.' },
                  { icon: MdVerifiedUser, title: 'Professional Management', desc: 'We empower salon owners with digital tools to provide consistent, world-class service.' }
                ].map((item) => (
                  <div key={item.title} className="flex gap-6 group">
                    <div className="bg-white/10 backdrop-blur-sm p-4 rounded-2xl flex-shrink-0 group-hover:scale-110 group-hover:rotate-6 transition-transform duration-500">
                      <item.icon className="text-6xl" />
                    </div>
                    <div>
                      <div className="flex items-center gap-3 mb-4">
                        <MdCheckCircle className="text-2xl" />
                        <h4 className="text-2xl font-bold">{item.title}</h4>
                      </div>
                      <p className="opacity-90 leading-relaxed text-lg">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="md:w-1/2 grid grid-cols-2 gap-6">
              <img
                alt="Stylist Expertise"
                className="rounded-3xl h-96 w-full object-cover shadow-2xl translate-y-8 hover:translate-y-4 hover:scale-105 transition-transform duration-500 border-4 border-white/20"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAdgyD1BWUNEcQ2lDY9F_m84MzATf4RrGHlywCwHh4jAZHP5nHpeNJK357t8GbCrBhRmu_I0zuNVYExy7oVnHvrfMbq_DRyE5V5qbHsU3FqSg4A9EjCd6Ynd0rflfHx3uTY2h2MLjE3pHLFBJUto6n-O6lzrNWS39q7BQe38DjSmWPzPS2NRIoUnznVEyKlDQdznMFqlj9F2KEL0y3y4xn_2BbvQswx0N-UEtPAL_ZhBtxQAVelomIBZQSSq9H3BEVNVoY8boRB0SqH"
              />
              <img
                alt="Beauty Products"
                className="rounded-3xl h-96 w-full object-cover shadow-2xl hover:translate-y-2 hover:scale-105 transition-transform duration-500 mt-16 border-4 border-white/20"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuASJIhvnnMfBLL0nWKmdiZ4IkE5P0qzr8jwlNIyRoNciEnilkio_LyNgjHBVh280I9MAnLwYTZkEmNUk37o33k3KfmOMOK-hlXARZF06sTZeRbiC6cDX-A1A00XUzPSB1z2bC8SlIsD0lQ3g_YZaPVX-1j-wgIUJeTmuk7GuC-MI9L2hJUIrA7QFiRdt_Fq3PzfVT2iYTDU8ziip1fPq7SAEIWU_yqeeQ693caBsnaJKZLpmHE2v6TFyu5HZhd21UuvJk3UlVQzevd8"
              />
            </div>
          </div>
        </section>

        {/* Mission & CTA */}
        <section className="py-32 px-8 text-center max-w-5xl mx-auto reveal">
            <div className="mb-6 inline-flex items-center gap-3 bg-[#ff6b9d]/10 px-6 py-3 rounded-full">
              <MdAutoAwesome className="text-[#ff6b9d] text-2xl" />
              <span className="text-[#ff6b9d] font-semibold tracking-widest uppercase text-sm">Our Mission</span>
            </div>
          <h2 className="font-display text-on-surface mb-10 text-3xl md:text-4xl italic leading-relaxed">
            "Our mission is to digitize and elevate the beauty experience in Rwanda, making premium pampering accessible to everyone through technology."
          </h2>
          <div className="w-40 h-1.5 bg-gradient-to-r from-[#ff6b9d] via-[#ffd32a] to-[#ff6b9d] mx-auto mb-16 rounded-full shadow-lg"></div>
          <div className="bg-gradient-to-br from-[#fff5f0] to-[#ffe8e0] p-16 rounded-3xl shadow-2xl border-2 border-[#ff6b9d]/10">
            <div className="flex items-center justify-center gap-3 mb-10">
              <MdSpa className="text-[#ff6b9d] text-3xl" />
              <h3 className="font-display text-2xl md:text-3xl">Ready To Experience Modern Beauty Services?</h3>
            </div>
            <div className="flex flex-wrap justify-center gap-6">
              <a href="/services" className="group bg-[#ff6b9d] text-white px-12 py-5 rounded-xl font-semibold hover:shadow-[0_20px_40px_-10px_rgba(255,107,157,0.5)] hover:scale-105 transition-all duration-500 text-lg shadow-xl flex items-center gap-3">
                <MdExplore className="text-xl" />
                Explore Salons Now
                <span className="inline-block ml-3 group-hover:translate-x-2 transition-transform">→</span>
              </a>
               <a href="/manager-register" className="border-3 border-[#ff6b9d] text-[#ff6b9d] px-12 py-5 rounded-xl font-semibold hover:bg-[#ff6b9d] hover:text-white transition-all duration-500 text-lg flex items-center gap-3">
                 <MdStorefront />
                 Register Your Business
               </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}

export default Home

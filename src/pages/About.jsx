import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { Search, Calendar, Brush, Check, ArrowRight, ShoppingBag, UsersRound, Building } from 'lucide-react'
import { MdAutoAwesome, MdSpa, MdLightbulb, MdApps, MdConstruction, MdTune, MdRocketLaunch, MdVisibility, MdTrendingUp, MdVerified, MdStorefront, MdEventAvailable, MdManageAccounts, MdExplore, MdHome, MdPerson, MdContentCut, MdSearch, MdCheck } from 'react-icons/md'
import Navbar from '../components/Navbar'

const About = () => {
  const [isVisible, setIsVisible] = useState({})
  const sectionRefs = useRef([])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible((prev) => ({ ...prev, [entry.target.dataset.index]: true }))
          }
        })
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    )

    sectionRefs.current.forEach((el) => {
      if (el) observer.observe(el)
    })

    return () => observer.disconnect()
  }, [])

  const problems = [
    {
      icon: Search,
      title: 'For Customers',
      issues: [
        { text: 'Difficult salon discovery' },
        { text: 'Long waiting time' },
        { text: 'Limited service information' },
        { text: 'No organized booking system' },
      ],
    },
    {
      icon: Calendar,
      title: 'For Salon Managers',
      issues: [
        { text: 'Manual booking management' },
        { text: 'Hard staff organization' },
        { text: 'Limited digital visibility' },
        { text: 'Difficulty attracting customers' },
      ],
    },
    {
      icon: Brush,
      title: 'For Stylists',
      issues: [
        { text: 'Poor work organization' },
        { text: 'No attendance tracking' },
        { text: 'Limited professional visibility' },
        { text: 'Difficult schedule management' },
      ],
    },
  ]

  const steps = [
    {
      title: 'Discover',
      items: ['Browse verified salon listings', 'Filter by service type and rating', 'View high-resolution stylist portfolios'],
    },
    {
      title: 'Book',
      items: ['Real-time availability calendar', 'Instant booking confirmation', 'Secure digital payment options'],
    },
    {
      title: 'Manage',
      items: ['Automated appointment reminders', 'Inventory and staff management', 'Customer reviews and feedback loops'],
    },
  ]

  const beneficiaries = [
    { icon: ShoppingBag, label: 'Local Entrepreneurs' },
    { icon: Brush, label: 'Freelance Artists' },
    { icon: UsersRound, label: 'Beauty Enthusiasts' },
    { icon: Building, label: 'Salon Chains' },
  ]

  return (
    <div className="bg-surface text-on-surface selection:bg-primary-container selection:text-white min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-grow">
        {/* Hero Section */}
        <section className="relative h-screen flex items-center justify-center overflow-hidden pt-16">
          <div className="absolute inset-0 z-0">
            <img
              alt="Beautiful Rwandan Beauty"
              className="w-full h-full object-cover scale-110 animate-[slow-zoom_20s_ease-in-out_infinite_alternate]"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAdgyD1BWUNEcQ2lDY9F_m84MzATf4RrGHlywCwHh4jAZHP5nHpeNJK357t8GbCrBhRmu_I0zuNVYExy7oVnHvrfMbq_DRyE5V5qbHsU3FqSg4A9EjCd6Ynd0rflfHx3uTY2h2MLjE3pHLFBJUto6n-O6lzrNWS39q7BQe38DjSmWPzPS2NRIoUnznVEyKlDQdznMFqlj9F2KEL0y3y4xn_2BbvQswx0N-UEtPAL_ZhBtxQAVelomIBZQSSq9H3BEVNVoY8boRB0SqH"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent"></div>
            <div className="absolute inset-0 bg-gradient-to-r from-[#ff6b9d]/20 via-transparent to-[#ffd32a]/20"></div>
          </div>
          <div className={`relative z-10 max-w-5xl mx-auto px-8 text-center text-white transition-all duration-1000 ${isVisible[0] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`} ref={(el) => (sectionRefs.current[0] = el)} data-index="0">
            <div className="mb-8 inline-block">
              <span className="inline-block px-8 py-3 bg-white/10 backdrop-blur-md rounded-full text-sm font-semibold tracking-[0.2em] uppercase border border-white/30 shadow-lg">
                <MdAutoAwesome className="align-middle mr-2" />
                About Glams Rwanda
              </span>
            </div>
            <h1 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold mb-8 drop-shadow-2xl leading-[1.1]">
              Redefining Beauty in{' '}
              <span className="text-[#ffd32a]">Rwanda</span>
            </h1>
            <p className="text-xl md:text-2xl mb-12 max-w-3xl mx-auto opacity-95 leading-relaxed text-white/90">
              Glams Rwanda is a digital beauty platform that connects customers, salon managers, and stylists through salon discovery, appointment booking, and salon management solutions.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="group bg-[#ff6b9d] text-white px-10 py-4 rounded-xl font-heading font-semibold hover:shadow-[0_20px_40px_-10px_rgba(255,107,157,0.5)] hover:scale-105 transition-all duration-500 active:scale-95 shadow-2xl">
                Explore Salons
                <span className="inline-block ml-2 group-hover:translate-x-2 transition-transform">
                  <ArrowRight size={20} />
                </span>
              </button>
              <button className="group border-2 border-white/50 text-white px-10 py-4 rounded-xl font-heading font-semibold hover:bg-white hover:text-[#ff6b9d] hover:border-white transition-all duration-500 backdrop-blur-sm">
                Learn More
              </button>
            </div>
          </div>
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce z-20">
            <div className="w-8 h-14 rounded-full border-2 border-white/50 flex justify-center pt-3 bg-white/5 backdrop-blur-sm">
              <div className="w-2 h-4 bg-white/70 rounded-full animate-[scroll-down_1.5s_ease-in-out_infinite]"></div>
            </div>
          </div>
        </section>

        {/* What is Glams Rwanda */}
        <section className="py-32 bg-surface">
          <div className="max-w-7xl mx-auto px-8 grid md:grid-cols-2 gap-20 items-center">
            <div className="order-2 md:order-1" ref={(el) => (sectionRefs.current[1] = el)} data-index="1">
              <div className="relative">
                <div className="absolute -inset-6 bg-gradient-to-br from-[#ff6b9d]/20 via-[#ffd32a]/10 to-transparent rounded-3xl -rotate-3 group-hover:rotate-0 transition-transform duration-700 shadow-2xl"></div>
                <img className="relative rounded-3xl shadow-2xl object-cover aspect-square w-full hover:scale-105 transition-transform duration-700" alt="Professional beauty service" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCdI3kdPLhXUIzIXs9LqAI2Fi5c6Rd5pS4Dur_hQYo_l4yOCRq8Nd__PnDh_1HIrebMHWIi4MQ6zk4YpQXgE8rvM6EKAmzp-QgtFeojAQDDS3Gw78PvjtT3qSdj2Bklav5zAEWJjxSt3p7t92jpyZpixHciAsSCZda-kY1KV6mC98YxF7q-qrRLT4oiOE6Py31So_Hc3EJ6PzNxELgKRkkZ4DKYe7T9p33-4Gtecg79Uow8m96EKftaSBnsTiZELPuQQbKMxzOQ9fkW" />
              </div>
            </div>
            <div className={`order-1 md:order-2 transition-all duration-800 ${isVisible[2] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`} ref={(el) => (sectionRefs.current[2] = el)} data-index="2">
              <div className="flex items-center gap-3 mb-4">
                <MdSpa className="text-[#ff6b9d] text-3xl" />
                <span className="text-[#ff6b9d] font-semibold text-xs uppercase tracking-widest">The Platform</span>
              </div>
              <h2 className="font-display text-3xl md:text-4xl font-bold text-on-surface mb-6">What is Glams Rwanda?</h2>
              <p className="text-on-surface-variant mb-6 leading-relaxed flex items-start gap-3">
                <MdLightbulb className="text-[#ff6b9d] mt-1 text-xl" />
                We are more than just a booking app. We are Rwandas premier digital beauty ecosystem, built to bridge the gap between world-class beauty talent and discerning clients.
              </p>
              <p className="text-on-surface-variant leading-relaxed flex items-start gap-3">
                <MdApps className="text-[#ff6b9d] mt-1 text-xl" />
                Our platform serves as a central hub where the artistry of Rwandan stylists meets modern technological efficiency, creating a seamless journey from discovery to the stylists chair.
              </p>
            </div>
          </div>
        </section>

        {/* Why We Created It */}
        <section className="py-32 bg-gradient-to-br from-[#fff5f0] to-[#ffe8e0] relative overflow-hidden">
          <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width=&quot;60&quot; height=&quot;60&quot; viewBox=&quot;0 0 60 60&quot; xmlns=&quot;http://www.w3.org/2000/svg&quot;%3E%3Cg fill=&quot;none&quot; fill-rule=&quot;evenodd&quot;%3E%3Cg fill=&quot;%23ff6b9d&quot; fill-opacity=&quot;0.05&quot;%3E%3Cpath d=&quot;M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z&quot;/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] opacity-30"></div>
          <div className={`max-w-4xl mx-auto px-8 text-center transition-all duration-800 ${isVisible[3] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`} ref={(el) => (sectionRefs.current[3] = el)} data-index="3">
            <div className="flex items-center justify-center gap-3 mb-6">
                  <MdLightbulb className="text-[#ff6b9d] text-3xl" />
              <h2 className="font-display text-2xl md:text-3xl font-bold text-on-surface">Why We Created It</h2>
            </div>
            <div className="h-1 w-32 bg-gradient-to-r from-[#ff6b9d] to-[#ffd32a] mx-auto mb-10 rounded-full shadow-lg"></div>
                <p className="text-base text-on-surface-variant italic relative bg-white/50 backdrop-blur-sm p-10 rounded-3xl shadow-lg border-2 border-[#ff6b9d]/10">
                  <span className="absolute -top-4 -left-4 text-[#ff6b9d]/20 text-6xl font-display">"</span>
              "We recognized that while Rwandas beauty industry is vibrant and full of immense talent, the lack of digital visibility and inefficient booking processes often hindered growth for professionals and caused frustration for clients. Glams Rwanda was born from the desire to solve these structural challenges."
              <span className="absolute -bottom-6 -right-4 text-[#ff6b9d]/20 text-6xl font-display">"</span>
            </p>
          </div>
        </section>

        {/* Problems We Solve */}
        <section className="relative overflow-hidden">
          <div className="absolute inset-0 z-0" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCdI3kdPLhXUIzIXs9LqAI2Fi5c6Rd5pS4Dur_hQYo_l4yOCRq8Nd__PnDh_1HIrebMHWIi4MQ6zk4YpQXgE8rvM6EKAmzp-QgtFeojAQDDS3Gw78PvjtT3qSdj2Bklav5zAEWJjxSt3p7t92jpyZpixHciAsSCZda-kY1KV6mC98YxF7q-qrRLT4oiOE6Py31So_Hc3EJ6PzNxELgKRkkZ4DKYe7T9p33-4Gtecg79Uow8m96EKftaSBnsTiZELPuQQbKMxzOQ9fkW')", backgroundSize: 'cover', backgroundPosition: 'center', backgroundAttachment: 'fixed' }}>
            <div className="absolute inset-0 bg-surface/85"></div>
          </div>

          <div className="relative z-10 py-32">
            <div className="max-w-7xl mx-auto px-8">
              <div className={`text-center mb-20 transition-all duration-800 ${isVisible[4] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`} ref={(el) => (sectionRefs.current[4] = el)} data-index="4">
                <div className="flex items-center justify-center gap-3 mb-4">
                  <MdConstruction className="text-[#ff6b9d] text-3xl" />
                  <h2 className="font-display text-2xl md:text-3xl font-bold text-on-surface">Problems We Solve</h2>
                </div>
                <p className="text-on-surface-variant max-w-2xl mx-auto">Tailored solutions for every member of our beauty ecosystem</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                {problems.map((problem, index) => (
                  <div
                    key={problem.title}
                    className={`animated-border-card relative overflow-hidden bg-white rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500 group hover:-translate-y-2`}
                    style={{ transitionDelay: `${index * 150}ms` }}
                    ref={(el) => (sectionRefs.current[5 + index] = el)}
                    data-index={5 + index}
                  >
                    {/* Card Content */}
                    <div className="p-10 relative z-20">
                      <div className="w-20 h-20 rounded-2xl bg-[#ff6b9d]/10 flex items-center justify-center mb-8 group-hover:bg-[#ff6b9d] transition-all duration-300 group-hover:scale-110 shadow-lg">
                        <problem.icon size={32} className="text-[#ff6b9d] group-hover:text-white transition-colors duration-300" />
                      </div>

                      <h3 className="font-heading text-xl font-bold text-on-surface mb-6 group-hover:text-[#ff6b9d] transition-colors duration-300">{problem.title}</h3>

                      <div className="space-y-4">
                        {problem.issues.map((issue) => (
                          <div key={issue.text} className="flex items-start gap-3 group/item hover:translate-x-2 transition-transform duration-300">
                            <MdCheck className="text-[#ff6b9d] text-sm mt-0.5 flex-shrink-0 group-hover/item:scale-125 transition-transform" />
                            <p className="text-on-surface-variant text-sm leading-relaxed">{issue.text}</p>
                          </div>
                        ))}
                      </div>

                      <div className="mt-8 h-1 w-0 bg-gradient-to-r from-[#ff6b9d] to-[#ffd32a] rounded-full transition-all duration-500 group-hover:w-full"></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* How The Platform Works */}
        <section className="py-32 bg-gradient-to-br from-[#fff5f0] to-[#ffe8e0]">
          <div className="max-w-7xl mx-auto px-8">
            <div className={`text-center mb-20 transition-all duration-800 ${isVisible[8] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`} ref={(el) => (sectionRefs.current[8] = el)} data-index="8">
              <div className="flex items-center justify-center gap-3 mb-4">
                  <MdTune className="text-[#ff6b9d] text-3xl" />
                  <h2 className="font-display text-2xl md:text-3xl font-bold text-on-surface">How The Platform Works</h2>
              </div>
              <p className="text-on-surface-variant max-w-2xl mx-auto">Simple steps to transform your beauty experience</p>
            </div>
            <div className="grid md:grid-cols-3 gap-12">
              {steps.map((step, index) => (
                <div key={step.title} className={`space-y-6 transition-all duration-800`} ref={(el) => (sectionRefs.current[9 + index] = el)} data-index={9 + index} style={{ transitionDelay: `${index * 100}ms` }}>
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-12 h-12 rounded-2xl bg-[#ff6b9d]/10 flex items-center justify-center">
                      <span className="text-[#ff6b9d] text-2xl">
                        {step.title === 'Discover' ? <MdSearch /> : step.title === 'Book' ? <MdEventAvailable /> : <MdManageAccounts />}
                      </span>
                    </div>
                    <h4 className="font-heading font-bold text-lg text-on-surface">{step.title}</h4>
                  </div>
                  <ul className="space-y-4">
                    {step.items.map((item) => (
                      <li key={item} className="flex items-start gap-3 group">
                        <MdCheck className="text-[#ff6b9d] text-lg mt-0.5 transition-transform group-hover:scale-125" />
                        <span className="text-on-surface-variant">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Mission and Vision */}
        <section className="py-32 bg-white">
          <div className="max-w-7xl mx-auto px-8 grid md:grid-cols-2 gap-10">
            <div className={`relative p-12 bg-[#fff5f0] rounded-3xl shadow-lg border-l-4 border-[#ff6b9d] overflow-hidden group transition-all duration-800 ${isVisible[11] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`} ref={(el) => (sectionRefs.current[11] = el)} data-index="11">
              <div className="absolute top-0 right-0 w-48 h-48 bg-[#ff6b9d]/5 rounded-bl-full transform translate-x-16 -translate-y-16 group-hover:translate-x-12 group-hover:-translate-y-12 transition-transform duration-700"></div>
              <div className="flex items-center gap-3 mb-6">
                <MdRocketLaunch className="text-[#ff6b9d] text-3xl" />
                <h3 className="font-display text-2xl font-bold text-on-surface">Our Mission</h3>
              </div>
              <p className="text-lg text-on-surface-variant leading-relaxed">
                To empower beauty professionals in Rwanda by providing modern digital tools that elevate their craft, improve efficiency, and connect them with a broader client base through a trusted marketplace.
              </p>
            </div>
            <div className={`relative p-12 bg-[#fff5f0] rounded-3xl shadow-lg border-r-4 border-[#ffd32a] overflow-hidden group transition-all duration-800 ${isVisible[12] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`} ref={(el) => (sectionRefs.current[12] = el)} data-index="12">
              <div className="absolute top-0 left-0 w-48 h-48 bg-[#ffd32a]/5 rounded-br-full transform -translate-x-16 -translate-y-16 group-hover:-translate-x-12 group-hover:-translate-y-12 transition-transform duration-700"></div>
              <div className="flex items-center gap-3 mb-6">
                <MdVisibility className="text-[#ffd32a] text-3xl" />
                <h3 className="font-display text-2xl font-bold text-on-surface">Our Vision</h3>
              </div>
              <p className="text-lg text-on-surface-variant leading-relaxed">
                To become the definitive digital infrastructure for the beauty industry across East Africa, setting the standard for professional excellence, innovation, and customer satisfaction.
              </p>
            </div>
          </div>
        </section>

        {/* Who Benefits */}
        <section className="py-20 bg-surface-container-low">
          <div className="max-w-7xl mx-auto px-8">
            <h2 className={`font-serif text-3xl font-bold text-on-surface text-center mb-16 transition-all duration-800 ${isVisible[13] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`} ref={(el) => (sectionRefs.current[13] = el)} data-index="13">
              Who Benefits?
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {beneficiaries.map((item, index) => (
                <div key={item.label} className={`bg-white p-8 rounded-2xl text-center shadow-sm hover:shadow-md transition-all duration-300 group`} ref={(el) => (sectionRefs.current[14 + index] = el)} data-index={14 + index} style={{ transitionDelay: `${index * 100}ms` }}>
                  <item.icon size={40} className="text-[#8E5A5A] mb-3 mx-auto group-hover:scale-110 transition-transform" />
                  <h4 className="font-sans font-semibold text-sm mb-2">{item.label}</h4>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Impact */}
        <section className="py-32 bg-gradient-to-br from-[#fff5f0] to-[#ffe8e0]">
          <div className={`max-w-4xl mx-auto px-8 text-center transition-all duration-800 ${isVisible[18] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`} ref={(el) => (sectionRefs.current[18] = el)} data-index="18">
            <div className="flex items-center justify-center gap-3 mb-6">
                <MdTrendingUp className="text-[#ff6b9d] text-3xl" />
                <h2 className="font-display text-2xl md:text-3xl font-bold text-on-surface">Our Impact in Rwanda</h2>
            </div>
            <p className="text-lg text-on-surface-variant leading-relaxed mb-12">
              Glams Rwanda is committed to the digital transformation of the local economy. By formalizing booking processes and providing stylists with digital identities, we are fostering financial inclusion and professional growth within the creative sector of Kigali and beyond.
            </p>
            <div className="grid grid-cols-3 gap-10">
                {[
                  { number: '500+', label: 'Verified Stylists', icon: MdVerified },
                  { number: '120+', label: 'Partner Salons', icon: MdStorefront },
                  { number: '10k+', label: 'Monthly Bookings', icon: MdEventAvailable },
                ].map((stat) => (
                  <div key={stat.label} className="group animated-border-card bg-white p-8 rounded-3xl">
                    <div className="w-16 h-16 bg-[#ff6b9d]/10 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:bg-[#ff6b9d] group-hover:scale-110 transition-all duration-300">
                      <stat.icon className="text-[#ff6b9d] group-hover:text-white text-3xl" />
                    </div>
                    <div className="text-3xl md:text-4xl font-bold text-[#ff6b9d] mb-2 group-hover:scale-110 transition-transform duration-500">{stat.number}</div>
                    <div className="font-heading font-bold text-sm text-on-surface-variant">{stat.label}</div>
                  </div>
                ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-32 bg-surface">
          <div className="max-w-7xl mx-auto px-8">
            <div className={`bg-gradient-to-br from-[#ff6b9d] via-[#c44569] to-[#ff6b9d] text-white relative overflow-hidden rounded-3xl p-16 transition-all duration-800 ${isVisible[19] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`} ref={(el) => (sectionRefs.current[19] = el)} data-index="19">
              <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width=&quot;60&quot; height=&quot;60&quot; viewBox=&quot;0 0 60 60&quot; xmlns=&quot;http://www.w3.org/2000/svg&quot;%3E%3Cg fill=&quot;none&quot; fill-rule=&quot;evenodd&quot;%3E%3Cg fill=&quot;%23ffffff&quot; fill-opacity=&quot;0.05&quot;%3E%3Cpath d=&quot;M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z&quot;/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] opacity-20"></div>
              <div className="relative z-10 text-center">
                <div className="mb-6 inline-flex items-center gap-3 bg-white/10 backdrop-blur-sm px-6 py-3 rounded-full">
                  <MdAutoAwesome className="text-2xl" />
                  <span className="font-semibold tracking-widest uppercase text-sm">Join Us Today</span>
                </div>
                <h2 className="font-display text-2xl md:text-3xl font-bold mb-6">Join Glams Rwanda Today</h2>
                <p className="text-lg mb-10 opacity-90 max-w-2xl mx-auto">
                  Ready to elevate your beauty experience or scale your professional salon business? Join our growing community.
                </p>
                <div className="flex flex-wrap justify-center gap-6">
                  <button className="group bg-white text-[#ff6b9d] px-12 py-5 rounded-xl font-heading font-semibold text-lg hover:shadow-[0_20px_40px_-10px_rgba(255,255,255,0.3)] hover:scale-105 transition-all duration-500 active:scale-95 shadow-xl">
                    <MdStorefront className="align-middle mr-2" />
                    Register Salon
                  </button>
                  <button className="group border-3 border-white text-white px-12 py-5 rounded-xl font-heading font-semibold text-lg hover:bg-white hover:text-[#ff6b9d] transition-all duration-500 active:scale-95">
                    <MdExplore className="align-middle mr-2" />
                    Explore Salons
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-stone-100 border-t border-stone-200 py-16 px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-10">
          <div className="text-2xl font-serif italic text-[#8E5A5A]">Glams Rwanda</div>
          <div className="flex flex-wrap justify-center gap-10">
            {['Terms of Service', 'Privacy Policy', 'Partner Registration', 'Help Center'].map((link) => (
              <a key={link} href="#" className="text-stone-500 hover:text-[#8E5A5A] font-sans text-sm transition-colors">
                {link}
              </a>
            ))}
          </div>
          <p className="font-sans text-sm text-stone-400">© 2024 Glams Rwanda. Elevating Beauty, Empowering Professionals.</p>
        </div>
      </footer>

      {/* Mobile Bottom Nav */}
      <div className="md:hidden fixed bottom-0 left-0 w-full bg-stone-50/95 backdrop-blur-xl border-t border-stone-200/50 shadow-[0_-4px_12px_rgba(142,90,90,0.08)] flex justify-around items-center px-4 pb-2 pt-2 z-50">
          {[
            { icon: MdHome, label: 'Home', href: '/' },
            { icon: MdSpa, label: 'Services', href: '/' },
            { icon: MdContentCut, label: 'Stylists', href: '/' },
            { icon: MdPerson, label: 'About', href: '/about', active: true },
          ].map((item) => (
            <Link key={item.label} to={item.href} className={`flex flex-col items-center justify-center transition-colors py-2 ${item.active ? 'text-[#8E5A5A] bg-[#8E5A5A]/5 rounded-xl px-4' : 'text-stone-400'}`}>
              <item.icon />
              <span className="text-[10px] uppercase tracking-widest font-bold">{item.label}</span>
            </Link>
          ))}
      </div>
    </div>
  )
}

export default About

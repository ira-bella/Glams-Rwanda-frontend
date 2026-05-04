import { useSearchParams, Link } from 'react-router-dom'
import { MdPerson, MdStorefront, MdContentCut, MdCheckCircle } from 'react-icons/md'
import Navbar from '../components/Navbar'

const Register = () => {
  const [searchParams] = useSearchParams()
  const role = searchParams.get('role')

  const roles = [
    {
      id: 'customer',
      title: 'Customer',
      subtitle: 'Book & Discover',
      description: 'Discover top-rated salons, book appointments instantly, and manage your beauty journey with ease.',
      icon: MdPerson,
      gradient: 'from-[#ff6b9d] to-[#c44569]',
      bg: 'bg-[#ff6b9d]/5',
      border: 'border-[#ff6b9d]/20',
      iconBg: 'bg-[#ff6b9d]/10',
      iconColor: 'text-[#ff6b9d]',
      buttonStyle: 'bg-[#ff6b9d] hover:bg-[#c44569] text-white',
      href: '/customer-register'
    },
    {
      id: 'manager',
      title: 'Salon Manager',
      subtitle: 'Grow Your Business',
      description: 'Register your salon, manage bookings, track analytics, and scale your beauty business.',
      icon: MdStorefront,
      gradient: 'from-[#ffd32a] to-[#ffa502]',
      bg: 'bg-[#ffd32a]/5',
      border: 'border-[#ffd32a]/20',
      iconBg: 'bg-[#ffd32a]/10',
      iconColor: 'text-[#ffd32a]',
      buttonStyle: 'bg-[#ffd32a] hover:bg-[#ffa502] text-white',
      href: '/manager-register',
      recommended: true
    },
      {
        id: 'stylist',
        title: 'Stylist',
        subtitle: 'Showcase & Grow',
        description: 'Build your portfolio, attract clients, and manage your schedule with professional tools.',
        icon: MdContentCut,
        gradient: 'from-[#8E5A5A] to-[#ff6b9d]',
        bg: 'bg-[#8E5A5A]/5',
        border: 'border-[#8E5A5A]/20',
        iconBg: 'bg-[#8E5A5A]/10',
        iconColor: 'text-[#8E5A5A]',
        buttonStyle: 'bg-[#8E5A5A] hover:bg-[#8E5A5A]/90 text-white',
        href: '/stylist-register'
      }
  ]

  return (
    <div className="bg-gradient-to-br from-[#fff5f0] via-white to-[#ffe8e0] min-h-screen">
      <Navbar />

      <main className="pt-[100px] pb-20 px-6 max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-16 animate-fade-in">
          <div className="inline-flex items-center gap-2 bg-white/80 backdrop-blur-sm px-6 py-3 rounded-full shadow-sm mb-6">
            <MdCheckCircle className="text-[#ff6b9d] text-xl" />
            <span className="text-sm font-semibold text-[#ff6b9d] uppercase tracking-widest">Registration</span>
          </div>
          
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-on-surface mb-6 leading-tight">
            {role
              ? `Join as ${role.charAt(0).toUpperCase() + role.slice(1)}`
              : 'Choose Your Role'}
          </h1>
          
          <p className="text-lg md:text-xl text-on-surface-variant max-w-2xl mx-auto leading-relaxed">
            {role
              ? `Complete your ${role} registration and start your journey with Glams Rwanda.`
              : 'Select how you want to experience Rwanda\'s premier beauty platform. Each role has tailored features designed just for you.'}
          </p>
        </div>

        {/* Role Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10 mb-16">
          {roles.map((r, index) => (
            <div
              key={r.id}
              className={`group relative bg-white rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden
                ${role === r.id ? 'ring-4 ring-[#ff6b9d] scale-105' : 'hover:-translate-y-2'}
                ${r.recommended ? 'md:scale-105 md:hover:scale-110' : ''}
              `}
              style={{ animationDelay: `${index * 150}ms` }}
            >
              {/* Recommended Badge */}
              {r.recommended && (
                <div className="absolute top-6 right-6 z-10">
                  <div className={`bg-gradient-to-r ${r.gradient} text-white text-[10px] font-bold uppercase tracking-widest py-2 px-4 rounded-full shadow-lg`}>
                    Recommended
                  </div>
                </div>
              )}

              {/* Colored Top Bar */}
              <div className={`h-2 bg-gradient-to-r ${r.gradient}`}></div>

              <div className="p-8 md:p-10">
                {/* Icon */}
                <div className={`w-20 h-20 md:w-24 md:h-24 ${r.iconBg} rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 shadow-lg`}>
                  <r.icon className={`text-4xl md:text-5xl ${r.iconColor}`} />
                </div>

                {/* Title & Subtitle */}
                <div className="mb-6">
                  <span className={`inline-block text-xs font-bold uppercase tracking-widest ${r.iconColor} mb-3`}>
                    {r.subtitle}
                  </span>
                  <h3 className="text-2xl md:text-3xl font-display font-bold text-on-surface group-hover:text-[#ff6b9d] transition-colors duration-300">
                    {r.title}
                  </h3>
                </div>

                {/* Description */}
                <p className="text-on-surface-variant leading-relaxed mb-8 text-sm md:text-base">
                  {r.description}
                </p>

                {/* Features List */}
                <div className="space-y-3 mb-8">
                  {r.id === 'customer' && (
                    <>
                      <div className="flex items-center gap-3">
                        <MdCheckCircle className="text-[#ff6b9d] text-lg flex-shrink-0" />
                        <span className="text-sm text-on-surface-variant">Browse verified salons</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <MdCheckCircle className="text-[#ff6b9d] text-lg flex-shrink-0" />
                        <span className="text-sm text-on-surface-variant">Instant booking system</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <MdCheckCircle className="text-[#ff6b9d] text-lg flex-shrink-0" />
                        <span className="text-sm text-on-surface-variant">Digital payments</span>
                      </div>
                    </>
                  )}
                  {r.id === 'manager' && (
                    <>
                      <div className="flex items-center gap-3">
                        <MdCheckCircle className="text-[#ffd32a] text-lg flex-shrink-0" />
                        <span className="text-sm text-on-surface-variant">Business registration</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <MdCheckCircle className="text-[#ffd32a] text-lg flex-shrink-0" />
                        <span className="text-sm text-on-surface-variant">Staff management</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <MdCheckCircle className="text-[#ffd32a] text-lg flex-shrink-0" />
                        <span className="text-sm text-on-surface-variant">Analytics dashboard</span>
                      </div>
                    </>
                  )}
                  {r.id === 'stylist' && (
                    <>
                      <div className="flex items-center gap-3">
                        <MdCheckCircle className="text-purple-500 text-lg flex-shrink-0" />
                        <span className="text-sm text-on-surface-variant">Portfolio showcase</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <MdCheckCircle className="text-purple-500 text-lg flex-shrink-0" />
                        <span className="text-sm text-on-surface-variant">Schedule management</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <MdCheckCircle className="text-purple-500 text-lg flex-shrink-0" />
                        <span className="text-sm text-on-surface-variant">Client reviews</span>
                      </div>
                    </>
                  )}
                </div>

                {/* CTA Button */}
                <Link
                  to={r.href}
                  className={`block w-full py-4 px-6 rounded-xl font-semibold text-center transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-[1.02] active:scale-95 ${r.buttonStyle}`}
                >
                  {r.id === 'manager' ? 'Register Business' : r.id === 'customer' ? 'Get Started' : 'Join as Stylist'}
                  <span className="inline-block ml-2 group-hover:translate-x-2 transition-transform">→</span>
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Trust Indicators */}
        <div className="text-center">
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="h-px flex-1 max-w-[100px] bg-gradient-to-r from-transparent to-[#ff6b9d]/30"></div>
            <span className="text-sm font-semibold text-on-surface-variant uppercase tracking-widest">Trusted by Professionals</span>
            <div className="h-px flex-1 max-w-[100px] bg-gradient-to-l from-transparent to-[#ff6b9d]/30"></div>
          </div>
          
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-12 opacity-60 hover:opacity-100 transition-opacity duration-500">
            <div className="font-display text-lg italic text-on-surface-variant">500+ Salons</div>
            <div className="w-px h-6 bg-[#ff6b9d]/20"></div>
            <div className="font-display text-lg italic text-on-surface-variant">10k+ Bookings</div>
            <div className="w-px h-6 bg-[#ff6b9d]/20"></div>
            <div className="font-display text-lg italic text-on-surface-variant">Kigali Wide</div>
          </div>
        </div>
      </main>
    </div>
  )
}

export default Register

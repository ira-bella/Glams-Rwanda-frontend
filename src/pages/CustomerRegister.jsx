import { useState } from 'react'
import { MdVisibility, MdVisibilityOff, MdPerson, MdEmail, MdPhone, MdLock, MdSpa, MdCheckCircle, MdArrowForward } from 'react-icons/md'
import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'

const CustomerRegister = () => {
  const [showPassword, setShowPassword] = useState(false)
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    password: ''
  })
  const [focusedField, setFocusedField] = useState('')

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log('Customer Registration:', formData)
  }

  const benefits = [
    { icon: MdSpa, text: 'Access to premium salons' },
    { icon: MdCheckCircle, text: 'Instant booking confirmation' },
    { icon: MdPhone, text: '24/7 customer support' }
  ]

  return (
    <div className="min-h-screen bg-background text-on-background font-body-md selection:bg-primary/30 selection:text-on-primary flex flex-col overflow-hidden">
      <Navbar />

      <main className="flex-grow pt-20 relative flex items-center justify-center min-h-[calc(100vh-80px)]">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <img
            alt="Luxurious high-end beauty salon interior in Rwanda"
            className="w-full h-full object-cover"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDhVn6dFAegaI8EcPBscx79YWpqgynKnbvhmw7Rqwlt9q89CQVUyhFRPGmB6-z7xv2tKgSXJczy1XrmqHGakDZ0p3pPD8fkkDMDs5zTIhhAvNucBXIInd51oLazVulRHEble98pkB7_SypC0UNYQimOzHXAiuRNS8GlnCnDpHsaKUnTAJIG_54-GkSdBAUXFJfo_LHDBVSJh0mUPBXKYHsKtbdqRMKF1nyV2wXWBDNu5A1_qbpnwcUdSUmPvemsYHTkR7cUy6LjB4hr"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background/90 via-background/60 to-background/40"></div>
          <div className="absolute inset-0 bg-gradient-to-br from-[#ff6b9d]/10 via-transparent to-[#ffd32a]/10"></div>
        </div>

        <div className="container mx-auto px-6 z-10 py-12">
          <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            {/* Left Content */}
            <div className="space-y-8 reveal active">
              <div>
                <div className="inline-flex items-center gap-2 bg-[#ff6b9d]/10 text-[#ff6b9d] px-4 py-2 rounded-full text-label-sm font-label-md mb-6">
                  <MdSpa className="text-[16px]" />
                  Join Glams Rwanda
                </div>
                <h1 className="font-display-lg text-display-xl text-primary mb-6 leading-tight">
                  Begin Your Journey to <span className="italic text-gradient">Refined Elegance</span>
                </h1>
                <p className="font-body-lg text-body-lg text-on-surface-variant max-w-md leading-relaxed">
                  Create your account and unlock Rwanda's most exclusive salon experiences, personalized treatments, and beauty services tailored just for you.
                </p>
              </div>

              {/* Benefits */}
              <div className="space-y-4">
                {benefits.map((benefit, idx) => (
                  <div key={idx} className="flex items-center gap-4 group">
                    <div className="w-12 h-12 rounded-xl bg-[#ff6b9d]/10 flex items-center justify-center group-hover:bg-[#ff6b9d]/20 transition-colors">
                      <benefit.icon className="text-[#ff6b9d] text-xl" />
                    </div>
                    <span className="font-body-md text-on-surface">{benefit.text}</span>
                  </div>
                ))}
              </div>

              {/* Stats */}
              <div className="flex gap-8 pt-6 border-t border-outline-variant/30">
                <div>
                  <p className="font-display-lg text-3xl text-primary">500+</p>
                  <p className="text-label-sm text-on-surface-variant">Premium Salons</p>
                </div>
                <div>
                  <p className="font-display-lg text-3xl text-primary">10K+</p>
                  <p className="text-label-sm text-on-surface-variant">Happy Customers</p>
                </div>
                <div>
                  <p className="font-display-lg text-3xl text-primary">50K+</p>
                  <p className="text-label-sm text-on-surface-variant">Bookings Made</p>
                </div>
              </div>
            </div>

            {/* Right Form */}
            <div className="reveal active" style={{ animationDelay: '0.2s' }}>
              <div className="relative">
                {/* Decorative Elements */}
                <div className="absolute -top-6 -right-6 w-24 h-24 bg-[#ffd32a]/20 rounded-full blur-xl"></div>
                <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-[#ff6b9d]/20 rounded-full blur-xl"></div>

                <div className="relative bg-white/90 backdrop-blur-xl p-8 md:p-10 rounded-3xl shadow-2xl shadow-[#8E5A5A]/10 border border-white/50">
                  <div className="mb-8 text-center">
                    <div className="w-16 h-16 bg-gradient-to-br from-[#ff6b9d] to-[#ffd32a] rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg shadow-[#ff6b9d]/20">
                      <MdPerson className="text-white text-3xl" />
                    </div>
                    <h2 className="font-headline-lg text-headline-lg text-on-surface mb-2">Create Account</h2>
                    <p className="text-on-surface-variant text-body-sm">Join thousands of beauty enthusiasts</p>
                  </div>

                  <form className="space-y-6" onSubmit={handleSubmit}>
                    {/* Full Name */}
                    <div className="relative group">
                      <label className="font-label-sm text-label-sm text-on-surface-variant block mb-2 uppercase tracking-wider" htmlFor="full-name">
                        Full Name
                      </label>
                      <div className={`flex items-center border-2 rounded-xl px-4 py-3 transition-all duration-300 ${
                        focusedField === 'name'
                          ? 'border-[#ff6b9d] bg-[#ff6b9d]/5'
                          : 'border-outline-variant bg-transparent hover:border-[#ff6b9d]/50'
                      }`}>
                        <MdPerson className={`text-xl transition-colors ${
                          focusedField === 'name' ? 'text-[#ff6b9d]' : 'text-outline'
                        }`} />
                        <input
                          className="flex-1 bg-transparent border-0 py-1 px-3 focus:ring-0 font-body-md placeholder:text-outline/40 outline-none"
                          id="full-name"
                          name="fullName"
                          type="text"
                          placeholder="Clarisse Umutoni"
                          value={formData.fullName}
                          onChange={handleChange}
                          onFocus={() => setFocusedField('name')}
                          onBlur={() => setFocusedField('')}
                        />
                      </div>
                    </div>

                    {/* Email */}
                    <div className="relative group">
                      <label className="font-label-sm text-label-sm text-on-surface-variant block mb-2 uppercase tracking-wider" htmlFor="email">
                        Email Address
                      </label>
                      <div className={`flex items-center border-2 rounded-xl px-4 py-3 transition-all duration-300 ${
                        focusedField === 'email'
                          ? 'border-[#ff6b9d] bg-[#ff6b9d]/5'
                          : 'border-outline-variant bg-transparent hover:border-[#ff6b9d]/50'
                      }`}>
                        <MdEmail className={`text-xl transition-colors ${
                          focusedField === 'email' ? 'text-[#ff6b9d]' : 'text-outline'
                        }`} />
                        <input
                          className="flex-1 bg-transparent border-0 py-1 px-3 focus:ring-0 font-body-md placeholder:text-outline/40 outline-none"
                          id="email"
                          name="email"
                          type="email"
                          placeholder="clarisse@glams.rw"
                          value={formData.email}
                          onChange={handleChange}
                          onFocus={() => setFocusedField('email')}
                          onBlur={() => setFocusedField('')}
                        />
                      </div>
                    </div>

                    {/* Phone */}
                    <div className="relative group">
                      <label className="font-label-sm text-label-sm text-on-surface-variant block mb-2 uppercase tracking-wider" htmlFor="phone">
                        Phone Number
                      </label>
                      <div className={`flex items-center border-2 rounded-xl px-4 py-3 transition-all duration-300 ${
                        focusedField === 'phone'
                          ? 'border-[#ff6b9d] bg-[#ff6b9d]/5'
                          : 'border-outline-variant bg-transparent hover:border-[#ff6b9d]/50'
                      }`}>
                        <MdPhone className={`text-xl transition-colors ${
                          focusedField === 'phone' ? 'text-[#ff6b9d]' : 'text-outline'
                        }`} />
                        <span className="font-body-md text-on-surface-variant pr-3 border-r border-outline-variant/50">+250</span>
                        <input
                          className="flex-1 bg-transparent border-0 py-1 pl-3 focus:ring-0 font-body-md placeholder:text-outline/40 outline-none"
                          id="phone"
                          name="phone"
                          type="tel"
                          placeholder="788 000 000"
                          value={formData.phone}
                          onChange={handleChange}
                          onFocus={() => setFocusedField('phone')}
                          onBlur={() => setFocusedField('')}
                        />
                      </div>
                    </div>

                    {/* Password */}
                    <div className="relative group">
                      <label className="font-label-sm text-label-sm text-on-surface-variant block mb-2 uppercase tracking-wider" htmlFor="password">
                        Password
                      </label>
                      <div className={`flex items-center border-2 rounded-xl px-4 py-3 transition-all duration-300 ${
                        focusedField === 'password'
                          ? 'border-[#ff6b9d] bg-[#ff6b9d]/5'
                          : 'border-outline-variant bg-transparent hover:border-[#ff6b9d]/50'
                      }`}>
                        <MdLock className={`text-xl transition-colors ${
                          focusedField === 'password' ? 'text-[#ff6b9d]' : 'text-outline'
                        }`} />
                        <input
                          className="flex-1 bg-transparent border-0 py-1 px-3 focus:ring-0 font-body-md placeholder:text-outline/40 outline-none"
                          id="password"
                          name="password"
                          type={showPassword ? 'text' : 'password'}
                          placeholder="••••••••"
                          value={formData.password}
                          onChange={handleChange}
                          onFocus={() => setFocusedField('password')}
                          onBlur={() => setFocusedField('')}
                        />
                        <button
                          type="button"
                          className="text-outline hover:text-[#ff6b9d] transition-colors p-1"
                          onClick={() => setShowPassword(!showPassword)}
                        >
                          {showPassword ? <MdVisibilityOff className="text-xl" /> : <MdVisibility className="text-xl" />}
                        </button>
                      </div>
                      <div className="mt-2 flex gap-1">
                        {[1,2,3,4].map((bar) => (
                          <div key={bar} className={`h-1 flex-1 rounded-full ${
                            formData.password.length >= bar * 2 ? 'bg-[#ff6b9d]' : 'bg-outline-variant'
                          }`}></div>
                        ))}
                      </div>
                    </div>

                    {/* Submit Button */}
                    <button
                      type="submit"
                      className="w-full bg-gradient-to-r from-[#ff6b9d] to-[#ff6b9d]/90 hover:from-[#ff6b9d]/90 hover:to-[#ff6b9d] text-white font-label-md text-label-md py-4 rounded-xl shadow-lg shadow-[#ff6b9d]/25 transition-all active:scale-[0.98] group flex items-center justify-center gap-2 mt-8"
                    >
                      Create Account
                      <MdArrowForward className="text-xl group-hover:translate-x-1 transition-transform" />
                    </button>

                    {/* Terms */}
                    <p className="text-center font-label-sm text-label-sm text-on-surface-variant">
                      By signing up, you agree to our{' '}
                      <a className="text-[#ff6b9d] hover:text-[#ff6b9d]/80 underline underline-offset-4 decoration-[#ff6b9d]/30 hover:decoration-[#ff6b9d] transition-all" href="#">
                        Terms of Service
                      </a>{' '}
                      and{' '}
                      <a className="text-[#ff6b9d] hover:text-[#ff6b9d]/80 underline underline-offset-4 decoration-[#ff6b9d]/30 hover:decoration-[#ff6b9d] transition-all" href="#">
                        Privacy Policy
                      </a>
                    </p>

                    {/* Login Link */}
                    <div className="text-center pt-4 border-t border-outline-variant/30">
                      <p className="text-on-surface-variant font-body-sm">
                        Already have an account?{' '}
                        <Link to="/login" className="text-[#ff6b9d] font-label-md hover:underline">
                          Sign In
                        </Link>
                      </p>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <footer className="bg-[#FFFDFB] dark:bg-stone-950 border-t border-[#8E5A5A]/10 dark:border-white/5 font-noto-serif text-sm tracking-wide mt-auto">
        <div className="flex flex-col md:flex-row justify-between items-center w-full px-8 py-12 max-w-7xl mx-auto gap-6">
          <div className="flex flex-col gap-2">
            <span className="font-serif italic text-lg text-[#8E5A5A] dark:text-[#A67B7B]">Glams Rwanda</span>
            <p className="text-stone-500 dark:text-stone-500">© 2024 Glams Rwanda. Refined Elegance.</p>
          </div>
          <div className="flex gap-8">
            <a className="text-stone-500 dark:text-stone-500 hover:text-[#8E5A5A] transition-colors" href="#">Privacy Policy</a>
            <a className="text-stone-500 dark:text-stone-500 hover:text-[#8E5A5A] transition-colors" href="#">Terms of Service</a>
            <a className="text-stone-500 dark:text-stone-500 hover:text-[#8E5A5A] transition-colors" href="#">Partner With Us</a>
            <a className="text-stone-500 dark:text-stone-500 hover:text-[#8E5A5A] transition-colors" href="#">Help Center</a>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default CustomerRegister

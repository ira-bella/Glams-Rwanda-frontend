import { useState } from 'react'
import { MdVisibility, MdVisibilityOff, MdPerson, MdEmail, MdPhone, MdLock, MdSpa, MdCheckCircle, MdArrowForward, MdContentCut, MdBrush, MdHandshake, MdAnalytics, MdVerifiedUser, MdSearch } from 'react-icons/md'
import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'

const StylistRegister = () => {
  const [showPassword, setShowPassword] = useState(false)
  const [currentStep, setCurrentStep] = useState(1)
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    specialty: '',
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
    if (currentStep === 1) {
      setCurrentStep(2)
    } else {
      console.log('Stylist Registration:', formData)
    }
  }

  const specialties = [
    { value: 'hair', label: 'Master Hair Stylist', icon: MdContentCut },
    { value: 'skin', label: 'Aesthetician & Skincare', icon: MdSpa },
    { value: 'makeup', label: 'Professional Makeup Artist', icon: MdBrush },
    { value: 'nails', label: 'Nail Technician', icon: MdHandshake },
    { value: 'wellness', label: 'Massage & Wellness', icon: MdVerifiedUser }
  ]

  const benefits = [
    { icon: MdAnalytics, title: 'Growth Tracking', desc: 'Detailed insights into your client retention and service popularity' },
    { icon: MdVerifiedUser, title: 'Smart Booking', desc: 'Effortless synchronization with salon calendar to eliminate double-bookings' },
    { icon: MdHandshake, title: 'Direct Payments', desc: 'Transparent commission splits and instant payout to your mobile wallet' }
  ]

  return (
    <div className="min-h-screen bg-background text-on-background font-body-md selection:bg-primary/30 selection:text-on-primary flex flex-col overflow-hidden">
      <Navbar />

      <main className="flex-grow pt-20 relative">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <img
            alt="Professional beauty stylist working in elegant studio"
            className="w-full h-full object-cover"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDiG38lIzsgR9NGlwTKGpobgGbvv92-zYaJ4lkrOVoEVXu-gWK3CZh9Qvasn6X5jGBsTl1L02abQ7fZ8lalGz44eI48AK06As6AUTXotIXawNuy7fIxhVRvgHprEhPuKyR4u9uGamWw4r9UOE_S3CoLLeA0HRn2-7oyvNJmuenGTdm924lmJM-5-b-w3bJOOeYTvzn2VJITj-_YfEKBK4ZE1G0GSHH4KjxaAnJ9dp2nJHpEILckdiPum7biSEk3st-zx_rD-fA2km7A"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background/90 via-background/60 to-background/40"></div>
          <div className="absolute inset-0 bg-gradient-to-br from-[#ff6b9d]/10 via-transparent to-[#ffd32a]/10"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 py-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-8">
              <div>
                <div className="inline-flex items-center gap-2 bg-primary-container/10 px-4 py-1.5 rounded-full text-primary mb-6">
                  <MdSpa className="text-[18px]" />
                  <span className="font-label-md text-label-md uppercase tracking-widest">Professional Network</span>
                </div>
                <h1 className="font-display-lg text-display-lg text-primary leading-none mb-6">
                  Define Your Legacy in <span className="italic font-normal">Rwandan Beauty</span>
                </h1>
                <p className="font-body-lg text-body-lg text-on-surface-variant max-w-xl leading-relaxed">
                  Join a community of elite artisans. Your profile on Glams Rwanda is more than a portfolio—it's your digital boutique in the heart of Kigali's luxury beauty scene.
                </p>
              </div>

              {/* Featured Image */}
              <div className="relative rounded-2xl overflow-hidden shadow-2xl h-[300px] md:h-[400px] group">
                <img
                  alt="Stylist working"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDiG38lIzsgR9NGlwTKGpobgGbvv92-zYaJ4lkrOVoEVXu-gWK3CZh9Qvasn6X5jGBsTl1L02abQ7fZ8lalGz44eI48AK06As6AUTXotIXawNuy7fIxhVRvgHprEhPuKyR4u9uGamWw4r9UOE_S3CoLLeA0HRn2-7oyvNJmuenGTdm924lmJM-5-b-w3bJOOeYTvzn2VJITj-_YfEKBK4ZE1G0GSHH4KjxaAnJ9dp2nJHpEILckdiPum7biSEk3st-zx_rD-fA2km7A"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/60 to-transparent flex items-end p-8">
                  <div className="text-white">
                    <p className="font-headline-sm text-headline-sm">"Success begins with the right placement."</p>
                    <p className="font-label-md text-label-md opacity-80 mt-2">ALICE UMUTONI, LEAD STYLIST AT KIGALI HEIGHTS</p>
                  </div>
                </div>
              </div>

              {/* Benefits */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {benefits.map((benefit, idx) => (
                  <div key={idx} className="p-6 bg-surface-container-low rounded-2xl border border-stone-200/50 hover:shadow-md transition-shadow">
                    <benefit.icon className="text-primary text-3xl mb-4" />
                    <h4 className="font-headline-sm text-headline-sm mb-2">{benefit.title}</h4>
                    <p className="text-body-md text-secondary text-sm">{benefit.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Side: Registration Form */}
            <div className="lg:col-span-5">
              <div className="bg-surface-container-lowest p-8 md:p-10 rounded-2xl shadow-[0_20px_50px_rgba(142,90,90,0.08)] border border-primary/5">
                <div className="mb-8">
                  <div className="flex items-center gap-2 mb-4">
                    <span className="font-label-md text-label-md text-primary uppercase tracking-widest">Step {currentStep} of 2</span>
                  </div>
                  <h2 className="font-headline-md text-headline-md text-primary mb-2">
                    {currentStep === 1 ? 'Create Your Profile' : 'Find Your Salon'}
                  </h2>
                  <p className="font-body-md text-body-md text-on-surface-variant">
                    {currentStep === 1 ? 'Account identification and credentials' : 'Link your profile to your workplace'}
                  </p>
                </div>

                <form className="space-y-6" onSubmit={handleSubmit}>
                  {currentStep === 1 ? (
                    <>
                      {/* Full Name */}
                      <div className="space-y-1">
                        <label className="font-label-md text-label-md text-on-surface-variant uppercase tracking-tighter block">Full Name</label>
                        <div className={`flex items-center border-2 rounded-xl px-4 py-3 transition-all duration-300 ${
                          focusedField === 'name' ? 'border-primary bg-primary/5' : 'border-outline-variant hover:border-primary/50'
                        }`}>
                          <MdPerson className={`text-xl transition-colors ${focusedField === 'name' ? 'text-primary' : 'text-outline'}`} />
                          <input
                            className="flex-1 bg-transparent border-0 py-1 px-3 focus:ring-0 font-body-md placeholder:text-outline/40 outline-none"
                            name="fullName"
                            type="text"
                            placeholder="e.g. Jean-Luc Nshuti"
                            value={formData.fullName}
                            onChange={handleChange}
                            onFocus={() => setFocusedField('name')}
                            onBlur={() => setFocusedField('')}
                          />
                        </div>
                      </div>

                      {/* Email */}
                      <div className="space-y-1">
                        <label className="font-label-md text-label-md text-on-surface-variant uppercase tracking-tighter block">Professional Email</label>
                        <div className={`flex items-center border-2 rounded-xl px-4 py-3 transition-all duration-300 ${
                          focusedField === 'email' ? 'border-primary bg-primary/5' : 'border-outline-variant hover:border-primary/50'
                        }`}>
                          <MdEmail className={`text-xl transition-colors ${focusedField === 'email' ? 'text-primary' : 'text-outline'}`} />
                          <input
                            className="flex-1 bg-transparent border-0 py-1 px-3 focus:ring-0 font-body-md placeholder:text-outline/40 outline-none"
                            name="email"
                            type="email"
                            placeholder="name@glams.rw"
                            value={formData.email}
                            onChange={handleChange}
                            onFocus={() => setFocusedField('email')}
                            onBlur={() => setFocusedField('')}
                          />
                        </div>
                      </div>

                      {/* Specialty */}
                      <div className="space-y-1">
                        <label className="font-label-md text-label-md text-on-surface-variant uppercase tracking-tighter block">Primary Specialty</label>
                        <div className={`border-2 rounded-xl transition-all duration-300 ${
                          focusedField === 'specialty' ? 'border-primary bg-primary/5' : 'border-outline-variant hover:border-primary/50'
                        }`}>
                          <select
                            className="w-full bg-transparent border-0 py-3 px-4 font-body-md outline-none appearance-none cursor-pointer"
                            name="specialty"
                            value={formData.specialty}
                            onChange={handleChange}
                            onFocus={() => setFocusedField('specialty')}
                            onBlur={() => setFocusedField('')}
                          >
                            <option value="" disabled>Select your expertise</option>
                            {specialties.map((spec) => (
                              <option key={spec.value} value={spec.value}>{spec.label}</option>
                            ))}
                          </select>
                        </div>
                      </div>

                      {/* Phone */}
                      <div className="space-y-1">
                        <label className="font-label-md text-label-md text-on-surface-variant uppercase tracking-tighter block">Phone Number</label>
                        <div className={`flex items-center border-2 rounded-xl px-4 py-3 transition-all duration-300 ${
                          focusedField === 'phone' ? 'border-primary bg-primary/5' : 'border-outline-variant hover:border-primary/50'
                        }`}>
                          <MdPhone className={`text-xl transition-colors ${focusedField === 'phone' ? 'text-primary' : 'text-outline'}`} />
                          <span className="font-body-md text-on-surface-variant pr-3 border-r border-outline-variant/50">+250</span>
                          <input
                            className="flex-1 bg-transparent border-0 py-1 pl-3 focus:ring-0 font-body-md placeholder:text-outline/40 outline-none"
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
                      <div className="space-y-1">
                        <label className="font-label-md text-label-md text-on-surface-variant uppercase tracking-tighter block">Security Password</label>
                        <div className={`flex items-center border-2 rounded-xl px-4 py-3 transition-all duration-300 ${
                          focusedField === 'password' ? 'border-primary bg-primary/5' : 'border-outline-variant hover:border-primary/50'
                        }`}>
                          <MdLock className={`text-xl transition-colors ${focusedField === 'password' ? 'text-primary' : 'text-outline'}`} />
                          <input
                            className="flex-1 bg-transparent border-0 py-1 px-3 focus:ring-0 font-body-md placeholder:text-outline/40 outline-none"
                            name="password"
                            type={showPassword ? 'text' : 'password'}
                            placeholder="••••••••"
                            value={formData.password}
                            onChange={handleChange}
                            onFocus={() => setFocusedField('password')}
                            onBlur={() => setFocusedField('')}
                          />
                          <button type="button" className="text-outline hover:text-primary transition-colors p-1" onClick={() => setShowPassword(!showPassword)}>
                            {showPassword ? <MdVisibilityOff className="text-xl" /> : <MdVisibility className="text-xl" />}
                          </button>
                        </div>
                      </div>

                      <button
                        type="submit"
                        className="w-full bg-primary text-on-primary py-4 rounded-xl font-label-md text-label-md uppercase tracking-widest shadow-lg shadow-primary/20 hover:shadow-primary/40 hover:-translate-y-0.5 transition-all active:scale-95 flex items-center justify-center gap-3"
                      >
                        Continue to Salon Discovery
                        <MdArrowForward className="text-[20px]" />
                      </button>
                    </>
                  ) : (
                    <>
                      {/* Step 2: Salon Discovery */}
                      <div className="space-y-4">
                        <div className="relative">
                          <MdSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-400 text-xl" />
                          <input
                            className="w-full pl-12 pr-4 py-3 bg-stone-100 border-none rounded-full focus:ring-2 focus:ring-primary-container/30 font-body-md outline-none"
                            type="text"
                            placeholder="Search salon name or location in Kigali..."
                          />
                        </div>

                        <div className="relative h-[300px] bg-stone-200 rounded-xl overflow-hidden group">
                          <img
                            className="w-full h-full object-cover grayscale-[20%] opacity-90 transition-transform duration-1000 group-hover:scale-105"
                            src="https://lh3.googleusercontent.com/aida-public/AB6AXuA1HysfXzeJU2MUW1O2vFcZ18s5naxHN1N-AHW3lvd-PDF-_9JzcgfCcFtv7Ee6ybMEgA4hUmfnOnnEPe1JeJwWG-O_fzsZmqntTud56tbHNv_qIA1voaGRs3j-WREqDoNQ52eBfrbgoIh31LO38oGnMne-sJ57oE9p6I7pTlMDxEGZgdNPcdwB7DuhUnU2pF47O3cBQq1d7L7rhtHgAFvktxcKiQIxRkVKHL1Vtv0OLPvL-wc5vYyaHJ-LWWYhK_FvbD_ZiqHuLWlM"
                            alt="Map of Kigali"
                          />
                          <div className="absolute top-1/3 left-1/4">
                            <div className="w-10 h-10 bg-primary-container border-4 border-white rounded-full shadow-lg flex items-center justify-center animate-bounce">
                              <MdSpa className="text-white text-sm" />
                            </div>
                          </div>
                        </div>

                        <div className="p-4 bg-tertiary-container/10 rounded-lg border border-tertiary-container/20 flex items-start gap-3">
                          <MdVerifiedUser className="text-tertiary text-[20px] mt-0.5" />
                          <p className="text-label-sm text-on-tertiary-fixed-variant italic">
                            Your profile will be visible to salon managers once your credentials are verified by our curation team.
                          </p>
                        </div>
                      </div>

                      <div className="flex gap-3 pt-4">
                        <button
                          type="button"
                          onClick={() => setCurrentStep(1)}
                          className="flex-1 border border-outline text-outline py-3 rounded-xl font-label-md hover:bg-stone-50 transition-colors"
                        >
                          Back
                        </button>
                        <button
                          type="submit"
                          className="flex-1 bg-primary text-on-primary py-3 rounded-xl font-label-md hover:bg-primary/90 transition-all flex items-center justify-center gap-2"
                        >
                          Send Join Request
                          <MdArrowForward className="text-[18px]" />
                        </button>
                      </div>
                    </>
                  )}
                </form>

                {currentStep === 1 && (
                  <p className="text-center font-label-sm text-label-sm text-on-surface-variant mt-6">
                    Already have an account?{' '}
                    <Link to="/login" className="text-primary hover:underline">Sign In</Link>
                  </p>
                )}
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

export default StylistRegister

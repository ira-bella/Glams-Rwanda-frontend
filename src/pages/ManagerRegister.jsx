import { useState } from 'react'
import { MdBusiness, MdLocationOn, MdContentCut, MdVerifiedUser, MdArrowForward, MdArrowBack, MdAdd, MdEdit, MdDelete, MdCloudUpload, MdAddAPhoto, MdMyLocation, MdCheckCircle, MdStar } from 'react-icons/md'
import Navbar from '../components/Navbar'

const ManagerRegister = () => {
  const [step, setStep] = useState(1);
  const totalSteps = 4;

  const nextStep = () => setStep(prev => Math.min(prev + 1, totalSteps));
  const prevStep = () => setStep(prev => Math.max(prev - 1, 1));

  const steps = [
    { id: 1, label: 'Business Info', icon: MdBusiness, number: '01' },
    { id: 2, label: 'Location', icon: MdLocationOn, number: '02' },
    { id: 3, label: 'Services', icon: MdContentCut, number: '03' },
    { id: 4, label: 'Verification', icon: MdVerifiedUser, number: '04' }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#fff5f0] via-white to-[#ffe8e0]">
      <Navbar />

      <main className="pt-[100px] pb-20 px-4 md:px-8 max-w-5xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12 animate-fade-in">
          <div className="inline-flex items-center gap-2 bg-white/80 backdrop-blur-sm px-6 py-3 rounded-full shadow-sm mb-6">
            <MdStar className="text-[#ff6b9d] text-xl" />
            <span className="text-sm font-semibold text-[#ff6b9d] uppercase tracking-widest">Manager Registration</span>
          </div>
          
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-on-surface mb-6 leading-tight">
            {step === 1 && 'Tell Us About Your Business'}
            {step === 2 && 'Where Is Your Salon Located?'}
            {step === 3 && 'Showcase Your Services'}
            {step === 4 && 'Verify & Launch Your Salon'}
          </h1>
          
          <p className="text-lg md:text-xl text-on-surface-variant max-w-2xl mx-auto leading-relaxed">
            {step === 1 && 'Enter your personal and business details to get started with Glams Rwanda.'}
            {step === 2 && 'Provide your salon\'s location details for better customer discovery.'}
            {step === 3 && 'Add the services you offer with pricing and duration information.'}
            {step === 4 && 'Upload verification documents and launch your beauty business.'}
          </p>
        </div>

        {/* Progress Steps */}
        <div className="mb-12">
          <div className="flex items-center justify-center gap-2 md:gap-4 mb-8">
            {steps.map((s, index) => (
              <div key={s.id} className="flex items-center">
                <div
                  className={`relative flex items-center justify-center transition-all duration-500 ${
                    step === s.id
                      ? 'scale-110'
                      : step > s.id
                      ? 'cursor-pointer'
                      : 'opacity-50'
                  }`}
                  onClick={() => step > s.id && setStep(s.id)}
                >
                  <div className={`w-12 h-12 md:w-14 md:h-14 rounded-2xl flex items-center justify-center font-bold text-sm md:text-base transition-all duration-500 ${
                    step === s.id
                      ? 'bg-[#ff6b9d] text-white shadow-lg shadow-[#ff6b9d]/30 scale-110'
                      : step > s.id
                      ? 'bg-[#ff6b9d]/10 text-[#ff6b9d]'
                      : 'bg-white text-stone-400 border-2 border-stone-200'
                  }`}>
                    {step > s.id ? <MdCheckCircle className="text-xl md:text-2xl" /> : s.number}
                  </div>
                  <span className={`absolute -bottom-6 whitespace-nowrap text-[10px] md:text-xs font-semibold uppercase tracking-wider transition-all ${
                    step === s.id ? 'text-[#ff6b9d]' : 'text-stone-400'
                  }`}>
                    {s.label}
                  </span>
                </div>
                {index < steps.length - 1 && (
                  <div className={`w-12 md:w-24 h-1 mx-2 md:mx-4 rounded-full transition-all duration-500 ${
                    step > s.id ? 'bg-[#ff6b9d]' : 'bg-stone-200'
                  }`}></div>
                )}
              </div>
            ))}
          </div>
          
          {/* Progress Bar */}
          <div className="w-full h-1 bg-stone-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-[#ff6b9d] to-[#c44569] transition-all duration-700 rounded-full"
              style={{ width: `${(step / totalSteps) * 100}%` }}
            ></div>
          </div>
          <div className="flex justify-between mt-3">
            <span className="text-sm text-on-surface-variant">Step {step} of {totalSteps}</span>
            <span className="text-sm font-semibold text-[#ff6b9d]">{Math.round((step / totalSteps) * 100)}% Complete</span>
          </div>
        </div>

        {/* Form Content */}
        <div className="bg-white rounded-3xl shadow-2xl shadow-[#ff6b9d]/5 p-8 md:p-12 animate-fade-in">
          {/* Step 1: Business Info */}
          {step === 1 && (
            <div className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="group">
                  <label className="block text-sm font-semibold text-on-surface-variant mb-2">Full Name</label>
                  <div className="relative">
                    <input className="w-full bg-[#fff5f0] border-2 border-transparent focus:border-[#ff6b9d] focus:bg-white py-4 px-4 rounded-xl transition-all outline-none" placeholder="Enter your full name" />
                  </div>
                </div>
                <div className="group">
                  <label className="block text-sm font-semibold text-on-surface-variant mb-2">Email Address</label>
                  <div className="relative">
                    <input className="w-full bg-[#fff5f0] border-2 border-transparent focus:border-[#ff6b9d] focus:bg-white py-4 px-4 rounded-xl transition-all outline-none" type="email" placeholder="manager@example.com" />
                  </div>
                </div>
              </div>
              
              <div className="group">
                <label className="block text-sm font-semibold text-on-surface-variant mb-2">Phone Number</label>
                <div className="flex items-center bg-[#fff5f0] border-2 border-transparent focus-within:border-[#ff6b9d] focus-within:bg-white rounded-xl transition-all p-4">
                  <span className="pr-3 text-on-surface-variant font-semibold">+250</span>
                  <div className="w-px h-6 bg-stone-300"></div>
                  <input className="w-full bg-transparent pl-3 outline-none" placeholder="788 000 000" />
                </div>
              </div>

              <div className="pt-8 border-t border-stone-100">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-xl bg-[#ff6b9d]/10 flex items-center justify-center">
                    <MdBusiness className="text-[#ff6b9d] text-xl" />
                  </div>
                  <div>
                    <h3 className="font-bold text-on-surface">Business Information</h3>
                    <p className="text-sm text-on-surface-variant">Tell us about your salon</p>
                  </div>
                </div>
                
                <div className="space-y-6">
                  <div className="group">
                    <label className="block text-sm font-semibold text-on-surface-variant mb-2">Salon Name</label>
                    <input className="w-full bg-[#fff5f0] border-2 border-transparent focus:border-[#ff6b9d] focus:bg-white py-4 px-4 rounded-xl transition-all outline-none" placeholder="Official Business Name" />
                  </div>
                  <div className="group">
                    <label className="block text-sm font-semibold text-on-surface-variant mb-2">Business Phone</label>
                    <div className="flex items-center bg-[#fff5f0] border-2 border-transparent focus-within:border-[#ff6b9d] focus-within:bg-white rounded-xl transition-all p-4">
                      <span className="pr-3 text-on-surface-variant font-semibold">+250</span>
                      <div className="w-px h-6 bg-stone-300"></div>
                      <input className="w-full bg-transparent pl-3 outline-none" placeholder="788 000 000" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Step 2: Location */}
          {step === 2 && (
            <div className="space-y-8">
              <div className="group">
                <label className="block text-sm font-semibold text-on-surface-variant mb-2">Salon Name</label>
                <input className="w-full bg-[#fff5f0] border-2 border-transparent focus:border-[#ff6b9d] focus:bg-white py-4 px-4 rounded-xl transition-all outline-none" placeholder="Salon Name" />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="group">
                  <label className="block text-sm font-semibold text-on-surface-variant mb-2">District</label>
                  <select className="w-full bg-[#fff5f0] border-2 border-transparent focus:border-[#ff6b9d] focus:bg-white py-4 px-4 rounded-xl transition-all outline-none appearance-none cursor-pointer">
                    <option value="">Select District</option>
                    <option value="nyarugenge">Nyarugenge</option>
                    <option value="gasabo">Gasabo</option>
                    <option value="kicukiro">Kicukiro</option>
                  </select>
                </div>
                <div className="group">
                  <label className="block text-sm font-semibold text-on-surface-variant mb-2">Sector</label>
                  <select className="w-full bg-[#fff5f0] border-2 border-transparent focus:border-[#ff6b9d] focus:bg-white py-4 px-4 rounded-xl transition-all outline-none appearance-none cursor-pointer">
                    <option value="">Sector</option>
                    <option value="kiyovu">Kiyovu</option>
                    <option value="remera">Remera</option>
                  </select>
                </div>
                <div className="group">
                  <label className="block text-sm font-semibold text-on-surface-variant mb-2">Cell</label>
                  <select className="w-full bg-[#fff5f0] border-2 border-transparent focus:border-[#ff6b9d] focus:bg-white py-4 px-4 rounded-xl transition-all outline-none appearance-none cursor-pointer">
                    <option value="">Cell</option>
                    <option value="muhima">Muhima</option>
                  </select>
                </div>
              </div>

              <div className="group">
                <label className="block text-sm font-semibold text-on-surface-variant mb-2">Physical Address</label>
                <div className="flex items-start gap-3 bg-[#fff5f0] border-2 border-transparent focus-within:border-[#ff6b9d] focus-within:bg-white rounded-xl transition-all p-4">
                  <MdLocationOn className="text-[#ff6b9d] mt-1 flex-shrink-0" />
                  <textarea className="w-full bg-transparent outline-none resize-none" rows="3" placeholder="Street name, Building, District, Kigali"></textarea>
                </div>
              </div>

              {/* Map Placeholder */}
              <div className="rounded-2xl overflow-hidden border-2 border-[#ff6b9d]/10 bg-[#fff5f0] relative h-64">
                <div className="w-full h-full flex items-center justify-center">
                  <div className="text-center">
                    <MdMyLocation className="text-6xl text-[#ff6b9d]/30 mb-4" />
                    <p className="text-on-surface-variant">Interactive Map of Kigali</p>
                    <p className="text-sm text-stone-400 mt-2">Select your salon\'s precise location</p>
                  </div>
                </div>
                <div className="absolute inset-0 flex items-center justify-center bg-white/40 backdrop-blur-sm">
                  <button className="bg-[#ff6b9d] text-white px-8 py-4 rounded-xl font-semibold shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-300 flex items-center gap-3">
                    <MdMyLocation className="text-xl" />
                    Confirm Precise Location
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Step 3: Services */}
          {step === 3 && (
            <div className="space-y-8">
              <p className="text-on-surface-variant">Define the services your salon offers. Add high-quality imagery to showcase your expertise.</p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {/* Add New Service */}
                <button className="group relative flex flex-col items-center justify-center border-2 border-dashed border-[#ff6b9d]/30 hover:border-[#ff6b9d] rounded-2xl aspect-[4/5] bg-[#fff5f0] hover:bg-[#fff5f0] transition-all duration-300">
                  <div className="w-16 h-16 rounded-2xl bg-[#ff6b9d]/10 flex items-center justify-center mb-4 group-hover:scale-110 group-hover:bg-[#ff6b9d]/20 transition-all duration-300">
                    <MdAdd className="text-[#ff6b9d] text-3xl" />
                  </div>
                  <span className="font-semibold text-[#ff6b9d]">Add New Service</span>
                </button>

                {/* Existing Service Cards */}
                {[
                  { name: 'Signature Blowout', duration: '45 Mins', price: 'RWF 25,000', color: 'from-[#ff6b9d]/10 to-[#ffd32a]/10' },
                  { name: 'Radiance Facial', duration: '60 Mins', price: 'RWF 45,000', color: 'from-purple-500/10 to-pink-500/10' }
                ].map((service) => (
                  <div key={service.name} className="rounded-2xl overflow-hidden bg-white shadow-lg hover:shadow-2xl transition-all duration-300 group">
                    <div className="aspect-[4/5] relative">
                      <div className={`w-full h-full bg-gradient-to-br ${service.color} flex items-center justify-center`}>
                        <MdContentCut className="text-6xl text-[#ff6b9d]/20" />
                      </div>
                      <div className="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-all duration-300">
                        <button className="w-10 h-10 rounded-xl bg-white shadow-lg flex items-center justify-center text-[#ff6b9d] hover:bg-[#ff6b9d] hover:text-white transition-all">
                          <MdEdit />
                        </button>
                        <button className="w-10 h-10 rounded-xl bg-white shadow-lg flex items-center justify-center text-red-500 hover:bg-red-500 hover:text-white transition-all">
                          <MdDelete />
                        </button>
                      </div>
                    </div>
                    <div className="p-6">
                      <h3 className="text-lg font-bold text-on-surface mb-4">{service.name}</h3>
                      <div className="flex items-center justify-between">
                        <div>
                          <span className="text-[10px] uppercase tracking-widest text-on-surface-variant font-bold">Duration</span>
                          <p className="text-sm text-on-surface-variant mt-1">{service.duration}</p>
                        </div>
                        <div className="text-right">
                          <span className="text-[10px] uppercase tracking-widest text-on-surface-variant font-bold">Price</span>
                          <p className="text-xl font-bold text-[#ff6b9d] mt-1">{service.price}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Step 4: Verification */}
          {step === 4 && (
            <div className="space-y-8">
              <div>
                <h3 className="font-bold text-on-surface mb-2">Upload Verification Documents</h3>
                <p className="text-sm text-on-surface-variant mb-6">Please upload your RDB registration or Business License (PDF, JPG up to 10MB)</p>
                <div className="border-2 border-dashed border-[#ff6b9d]/30 rounded-2xl p-12 flex flex-col items-center justify-center hover:border-[#ff6b9d] transition-all cursor-pointer bg-[#fff5f0]/50">
                  <div className="w-20 h-20 rounded-2xl bg-[#ff6b9d]/10 flex items-center justify-center mb-4">
                    <MdCloudUpload className="text-[#ff6b9d] text-4xl" />
                  </div>
                  <span className="font-semibold text-[#ff6b9d]">Click to upload or drag and drop</span>
                  <span className="text-sm text-on-surface-variant mt-2">Verification_Docs_2024.pdf (Example)</span>
                </div>
              </div>

              <div className="pt-8 border-t border-stone-100">
                <h3 className="font-bold text-on-surface mb-2">Salon Header Image</h3>
                <p className="text-sm text-on-surface-variant mb-6">Upload a high-quality image that represents your salon</p>
                <div className="w-full aspect-[21/9] rounded-2xl overflow-hidden border-2 border-dashed border-[#ff6b9d]/30 flex flex-col items-center justify-center hover:border-[#ff6b9d] transition-all cursor-pointer bg-[#fff5f0]/50">
                  <MdAddAPhoto className="text-4xl text-[#ff6b9d] mb-3" />
                  <p className="font-semibold text-[#ff6b9d]">Upload Salon Header Image</p>
                  <p className="text-xs text-on-surface-variant mt-2">Recommended: 1920x800px (Max 5MB)</p>
                </div>
              </div>
            </div>
          )}

          {/* Navigation Buttons */}
          <div className="flex items-center justify-between pt-10 mt-10 border-t border-stone-100">
            <button
              className={`px-8 py-4 rounded-xl font-semibold uppercase tracking-widest text-sm transition-all ${
                step === 1 ? 'invisible' : 'text-on-surface-variant hover:bg-[#fff5f0]'
              }`}
              onClick={prevStep}
            >
              <MdArrowBack className="inline mr-2" />
              Back
            </button>
            
            {step < totalSteps ? (
              <button
                className="bg-[#ff6b9d] text-white px-10 py-4 rounded-xl font-semibold uppercase tracking-widest text-sm shadow-xl hover:shadow-2xl hover:scale-[1.02] active:scale-95 transition-all duration-300 flex items-center gap-3"
                onClick={nextStep}
              >
                Continue
                <MdArrowForward className="text-xl" />
              </button>
            ) : (
              <button
                className="bg-gradient-to-r from-[#ff6b9d] to-[#c44569] text-white px-10 py-4 rounded-xl font-semibold uppercase tracking-widest text-sm shadow-xl hover:shadow-2xl hover:scale-[1.02] active:scale-95 transition-all duration-300 flex items-center gap-3"
              >
                Complete Registration
                <MdArrowForward className="text-xl" />
              </button>
            )}
          </div>
        </div>
      </main>
    </div>
  )
}

export default ManagerRegister

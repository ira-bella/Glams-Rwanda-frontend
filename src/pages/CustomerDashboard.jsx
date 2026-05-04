import { useState } from 'react'
import { MdCalendarToday, MdHistory, MdFavorite, MdStar, MdLocationOn, MdArrowForward, MdNotifications, MdEdit, MdSchedule, MdDateRange, MdPerson } from 'react-icons/md'
import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'

const CustomerDashboard = () => {
  const [activeTab, setActiveTab] = useState('upcoming')

  const upcomingBookings = [
    {
      id: 1,
      salon: 'Royal Serenity Spa',
      service: 'Luxury Facial & Massage',
      date: 'Today',
      time: '2:00 PM',
      status: 'Confirmed',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCrdA8icsqz0p_Kkp_NySjXCrNhTy3zklySgXtHtOwOQdVl_siKvCacvVIO6GuM1fgcVbHkTPQP7IhIQdLhICnVyrjGm-35ozvWG6yjIOKTvBb9geCpknkdIqqel0HXNhj48p2Zcx465VPc10a0llsq0_0VJJpqBZKUttRLrI8cQPbUJIYHNeEJYiTLoX3O76SPtJNKO_mBtW0P6a9F91OQKUfC_0R1NgQj1T9nk0SKDXvrSB5vKpUGupCyiBZdRHFMx4gYnOoZkUN6'
    },
    {
      id: 2,
      salon: 'Luxe Glow Artistry',
      service: 'Hair Styling & Blowout',
      date: 'Tomorrow',
      time: '10:00 AM',
      status: 'Pending',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAGUQP37h21QKhR99RnxJh79lty8W0s8BkfaL6ydSuF4nznCj8P4zZSGg3OP7Be3JB7jtTPqwW7GVpZsgYgJ3g3H-RmFvdXla3Jo73nTR5TC71qzREZ0DasybJ2goZygg9Zq00CiMH8PfM3ruNROcBPeoC8K-esN-8wmv_P0dqYKYEYnhHtqRqHAPlCXULUQvwtA_8UHI8MACu1sI1Ip4s-xfn3LqaErlpzy4xPEWnoOiYS9X3JA65Tg2Z1n9OIpEb-_nqWXOW4t_oa6cA0UTt3BqPaWA6losc6'
    }
  ]

  const favorites = [
    {
      id: 1,
      name: 'Royal Serenity Spa',
      rating: 4.9,
      reviews: 128,
      area: 'Nyarutarama, Kigali',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCrdA8icsqz0p_Kkp_NySjXCrNhTy3zklySgXtHtOwOQdVl_siKvCacvVIO6GuM1fgcVbHkTPQP7IhIQdLhICnVyrjGm-35ozvWG6yjIOKTvBb9geCpknkdIqqel0HXNhj48p2Zcx465VPc10a0llsq0_0VJJpqBZKUttRLrI8cQPbUJIYHNeEJYiTLoX3O76SPtJNKO_mBtW0P6a9F91OQKUfC_0R1NgQj1T9nk0SKDXvrSB5vKpUGupCyiBZdRHFMx4gYnOoZkUN6'
    },
    {
      id: 2,
      name: 'Heritage Braids & Co.',
      rating: 5.0,
      reviews: 200,
      area: 'Kiyovu, Kigali',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAobK7JPetq5U36MboRmTsz6PmtSU4OmAF4Gg3OP7Be3JB7jtTPqwW7GVpZsgYgJ3g3H-RmFvdXla3Jo73nTR5TC71qzREZ0DasybJ2goZygg9Zq00CiMH8PfM3ruNROcBPeoC8K-esN-8wmv_P0dqYKYEYnhHtqRqHAPlCXULUQvwtA_8UHI8MACu1sI1Ip4s-xfn3LqaErlpzy4xPEWnoOiYS9X3JA65Tg2Z1n9OIpEb-_nqWXOW4t_oa6cA0UTt3BqPaWA6losc6'
    }
  ]

  const bookingHistory = [
    { id: 1, salon: 'Luxe Glow Artistry', service: 'Hair Coloring', date: 'Apr 28, 2026', amount: 'RWF 25,000', status: 'Completed' },
    { id: 2, salon: 'Royal Serenity Spa', service: 'Deep Tissue Massage', date: 'Apr 20, 2026', amount: 'RWF 18,000', status: 'Completed' },
    { id: 3, salon: 'Heritage Braids & Co.', service: 'Box Braids', date: 'Apr 15, 2026', amount: 'RWF 35,000', status: 'Completed' }
  ]

  return (
    <div className="bg-background text-on-background font-body-md min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-grow pt-20">
        {/* Hero Section */}
        <section className="relative bg-gradient-to-r from-[#8E5A5A] to-[#ff6b9d] text-white py-16 overflow-hidden">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-10 left-10 w-32 h-32 rounded-full bg-white animate-float"></div>
            <div className="absolute bottom-10 right-20 w-24 h-24 rounded-full bg-white animate-float" style={{ animationDelay: '1s' }}></div>
          </div>

          <div className="max-w-7xl mx-auto px-6 relative z-10">
            <div className="flex flex-col md:flex-row items-center justify-between gap-8">
              <div className="flex items-center gap-6">
                <div className="w-20 h-20 rounded-full bg-white/20 backdrop-blur flex items-center justify-center text-3xl font-display border-4 border-white/30">
                  C
                </div>
                <div>
                  <h1 className="font-display-lg text-display-md mb-2">Welcome Back, Clarisse!</h1>
                  <p className="font-body-md text-white/80">Manage your beauty journey with ease</p>
                </div>
              </div>

              <div className="flex gap-3">
                <button className="bg-white/20 backdrop-blur hover:bg-white/30 text-white px-5 py-2.5 rounded-full font-label-md transition-all flex items-center gap-2">
                  <MdEdit className="text-[18px]" /> Edit Profile
                </button>
                <button className="bg-white text-[#8E5A5A] px-5 py-2.5 rounded-full font-label-md hover:shadow-lg transition-all flex items-center gap-2">
                  <MdDateRange className="text-[18px]" /> Book Now
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Stats Cards */}
        <section className="max-w-7xl mx-auto px-6 -mt-8 relative z-20">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { icon: MdCalendarToday, label: 'Upcoming', value: '2', color: 'bg-[#ff6b9d]' },
              { icon: MdHistory, label: 'Bookings', value: '12', color: 'bg-[#ffd32a] text-[#8E5A5A]' },
              { icon: MdFavorite, label: 'Favorites', value: '5', color: 'bg-white text-[#ff6b9d]' },
              { icon: MdStar, label: 'Reviews', value: '8', color: 'bg-[#8E5A5A] text-white' }
            ].map((stat, idx) => (
              <div key={idx} className="bg-white rounded-2xl p-5 shadow-lg hover:shadow-xl transition-all border border-stone-100 group hover:-translate-y-1 duration-300">
                <div className={`w-12 h-12 rounded-xl ${stat.color} flex items-center justify-center mb-3 group-hover:scale-110 transition-transform`}>
                  <stat.icon className="text-[24px]" />
                </div>
                <p className="font-headline-sm text-2xl text-on-surface">{stat.value}</p>
                <p className="font-label-sm text-on-surface-variant uppercase tracking-wider text-sm">{stat.label}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Main Content */}
        <section className="max-w-7xl mx-auto px-6 py-12">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left Column - Bookings */}
            <div className="lg:col-span-2 space-y-6">
              {/* Tabs */}
              <div className="flex gap-2 border-b border-outline-variant">
                {['upcoming', 'history'].map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`px-6 py-3 font-label-md uppercase tracking-wider transition-all relative ${
                      activeTab === tab
                        ? 'text-[#8E5A5A]'
                        : 'text-on-surface-variant hover:text-on-surface'
                    }`}
                  >
                    {tab === 'upcoming' ? 'Upcoming Bookings' : 'Booking History'}
                    {activeTab === tab && (
                      <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#8E5A5A] rounded-full"></div>
                    )}
                  </button>
                ))}
              </div>

              {/* Upcoming Bookings */}
              {activeTab === 'upcoming' && (
                <div className="space-y-4 animate-fade-up">
                  {upcomingBookings.map((booking) => (
                    <div key={booking.id} className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all border border-stone-100 group">
                      <div className="flex flex-col md:flex-row">
                        <div className="md:w-48 h-40 md:h-auto relative overflow-hidden">
                          <img src={booking.image} alt={booking.salon} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                          <div className="absolute top-3 left-3">
                            <span className={`px-3 py-1 rounded-full text-label-sm font-label-md ${
                              booking.status === 'Confirmed'
                                ? 'bg-[#ff6b9d]/10 text-[#ff6b9d]'
                                : 'bg-yellow-100 text-yellow-700'
                            }`}>
                              {booking.status}
                            </span>
                          </div>
                        </div>

                        <div className="flex-1 p-6 flex flex-col justify-between">
                          <div>
                            <h3 className="font-headline-sm text-primary text-lg mb-1">{booking.salon}</h3>
                            <p className="text-on-surface-variant font-body-md mb-3">{booking.service}</p>
                            <div className="flex items-center gap-4 text-sm text-on-surface-variant">
                              <span className="flex items-center gap-1">
                                <MdCalendarToday className="text-[#ff6b9d]" /> {booking.date}
                              </span>
                              <span className="flex items-center gap-1">
                                <MdSchedule className="text-[#ff6b9d]" /> {booking.time}
                              </span>
                            </div>
                          </div>

                          <div className="flex gap-3 mt-4">
                            <button className="flex-1 border border-[#8E5A5A] text-[#8E5A5A] py-2.5 rounded-lg font-label-md hover:bg-[#8E5A5A]/5 transition-colors">
                              Reschedule
                            </button>
                            <button className="flex-1 bg-[#8E5A5A] text-white py-2.5 rounded-lg font-label-md hover:opacity-90 transition-opacity flex items-center justify-center gap-2">
                              View Details <MdArrowForward className="text-[18px]" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Booking History */}
              {activeTab === 'history' && (
                <div className="space-y-3 animate-fade-up">
                  {bookingHistory.map((booking) => (
                    <div key={booking.id} className="bg-white rounded-xl p-5 shadow-sm hover:shadow-md transition-all border border-stone-100 flex items-center justify-between group">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-xl bg-[#ff6b9d]/10 flex items-center justify-center">
                          <MdHistory className="text-[#ff6b9d] text-xl" />
                        </div>
                        <div>
                          <h4 className="font-headline-sm text-on-surface">{booking.salon}</h4>
                          <p className="text-label-sm text-on-surface-variant">{booking.service} • {booking.date}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-label-md text-on-surface">{booking.amount}</p>
                        <span className="text-label-sm text-[#ff6b9d] bg-[#ff6b9d]/10 px-3 py-1 rounded-full">{booking.status}</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Right Column - Favorites & Quick Actions */}
            <div className="space-y-6">
              {/* Favorites */}
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-stone-100">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="font-headline-sm text-on-surface flex items-center gap-2">
                    <MdFavorite className="text-[#ff6b9d]" /> Favorite Salons
                  </h2>
                  <Link to="/nearby-salons" className="text-label-sm text-[#8E5A5A] hover:underline flex items-center gap-1">
                    View All <MdArrowForward className="text-[14px]" />
                  </Link>
                </div>

                <div className="space-y-4">
                  {favorites.map((salon) => (
                    <div key={salon.id} className="group flex gap-4 p-3 rounded-xl hover:bg-[#fff5f0] transition-colors cursor-pointer">
                      <img src={salon.image} alt={salon.name} className="w-16 h-16 rounded-lg object-cover" />
                      <div className="flex-1">
                        <h4 className="font-label-md text-on-surface group-hover:text-[#ff6b9d] transition-colors">{salon.name}</h4>
                        <div className="flex items-center gap-1 mt-1">
                          <MdStar className="text-yellow-500 text-[14px]" />
                          <span className="text-label-sm text-on-surface">{salon.rating}</span>
                          <span className="text-label-sm text-on-surface-variant">({salon.reviews})</span>
                        </div>
                        <p className="text-label-sm text-on-surface-variant flex items-center gap-1 mt-0.5">
                          <MdLocationOn className="text-[12px]" /> {salon.area}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Quick Actions */}
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-stone-100">
                <h2 className="font-headline-sm text-on-surface mb-6">Quick Actions</h2>
                <div className="space-y-3">
                  {[
                    { icon: MdDateRange, label: 'Book New Appointment', color: 'bg-[#ff6b9d]/10 text-[#ff6b9d]' },
                    { icon: MdLocationOn, label: 'Find Nearby Salons', color: 'bg-[#ffd32a]/20 text-[#8E5A5A]' },
                    { icon: MdFavorite, label: 'View Favorites', color: 'bg-[#ff6b9d]/10 text-[#ff6b9d]' },
                    { icon: MdPerson, label: 'Update Profile', color: 'bg-[#8E5A5A]/10 text-[#8E5A5A]' }
                  ].map((action, idx) => (
                    <button key={idx} className="w-full flex items-center gap-4 p-4 rounded-xl hover:bg-[#fff5f0] transition-all group text-left">
                      <div className={`w-10 h-10 rounded-lg ${action.color} flex items-center justify-center group-hover:scale-110 transition-transform`}>
                        <action.icon className="text-[20px]" />
                      </div>
                      <span className="font-label-md text-on-surface group-hover:text-[#ff6b9d] transition-colors">{action.label}</span>
                      <MdArrowForward className="ml-auto text-on-surface-variant group-hover:text-[#ff6b9d] transition-colors" />
                    </button>
                  ))}
                </div>
              </div>

              {/* Notifications */}
              <div className="bg-gradient-to-br from-[#ff6b9d]/5 to-[#ffd32a]/5 rounded-2xl p-6 border border-[#ff6b9d]/10">
                <div className="flex items-center gap-2 mb-4">
                  <MdNotifications className="text-[#ff6b9d] text-xl" />
                  <h3 className="font-headline-sm text-on-surface">Notifications</h3>
                </div>
                <p className="text-label-sm text-on-surface-variant mb-3">You have 2 upcoming appointments this week!</p>
                <button className="text-label-sm text-[#ff6b9d] font-label-md hover:underline flex items-center gap-1">
                  View Details <MdArrowForward className="text-[14px]" />
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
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

export default CustomerDashboard

import { useState } from 'react'
import { MdSpa, MdContentCut, MdFace, MdStar, MdLocationOn, MdArrowForward, MdSearch, MdTune, MdNotifications, MdAccountCircle, MdDateRange } from 'react-icons/md'
import Navbar from '../components/Navbar'

const NearbySalons = () => {
  const [selectedFilter, setSelectedFilter] = useState('all')

  const salons = [
    {
      id: 1,
      name: 'Royal Serenity Spa',
      rating: 4.9,
      reviews: 128,
      distance: '0.8 km',
      area: 'Nyarutarama, Kigali',
      status: 'Open Now',
      statusColor: 'bg-[#ff6b9d]/10 text-[#ff6b9d]',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCrdA8icsqz0p_Kkp_NySjXCrNhTy3zklySgXtHtOwOQdVl_siKvCacvVIO6GuM1fgcVbHkTPQP7IhIQdLhICnVyrjGm-35ozvWG6yjIOKTvBb9geCpknkdIqqel0HXNhj48p2Zcx465VPc10a0llsq0_0VJJpqBZKUttRLrI8cQPbUJIYHNeEJYiTLoX3O76SPtJNKO_mBtW0P6a9F91OQKUfC_0R1NgQj1T9nk0SKDXvrSB5vKpUGupCyiBZdRHFMx4gYnOoZkUN6'
    },
    {
      id: 2,
      name: 'Luxe Glow Artistry',
      rating: 4.7,
      reviews: 95,
      distance: '1.2 km',
      area: 'Kimihurura, Kigali',
      status: 'Opens 9 AM',
      statusColor: 'bg-stone-100 text-stone-500',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAGUQP37h21QKhR99RnxJh79lty8W0s8BkfaL6ydSuF4nznCj8P4zZSGg3OP7Be3JB7jtTPqwW7GVpZsgYgJ3g3H-RmFvdXla3Jo73nTR5TC71qzREZ0DasybJ2goZygg9Zq00CiMH8PfM3ruNROcBPeoC8K-esN-8wmv_P0dqYKYEYnhHtqRqHAPlCXULUQvwtA_8UHI8MACu1sI1Ip4s-xfn3LqaErlpzy4xPEWnoOiYS9X3JA65Tg2Z1n9OIpEb-_nqWXOW4t_oa6cA0UTt3BqPaWA6losc6'
    },
    {
      id: 3,
      name: 'Heritage Braids & Co.',
      rating: 5.0,
      reviews: 200,
      distance: '2.4 km',
      area: 'Kiyovu, Kigali',
      status: 'Open Now',
      statusColor: 'bg-[#ff6b9d]/10 text-[#ff6b9d]',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAobK7JPetq5U36MboRmTsz6PmtSU4OmAF4Gg3OP7Be3JB7jtTPqwW7GVpZsgYgJ3g3H-RmFvdXla3Jo73nTR5TC71qzREZ0DasybJ2goZygg9Zq00CiMH8PfM3ruNROcBPeoC8K-esN-8wmv_P0dqYKYEYnhHtqRqHAPlCXULUQvwtA_8UHI8MACu1sI1Ip4s-xfn3LqaErlpzy4xPEWnoOiYS9X3JA65Tg2Z1n9OIpEb-_nqWXOW4t_oa6cA0UTt3BqPaWA6losc6'
    }
  ]

  return (
    <div className="bg-background text-on-background font-body-md min-h-screen flex flex-col">
      <Navbar />

      <main className="relative min-h-[calc(100vh-80px)] flex flex-col md:flex-row">
        {/* Interactive Map Background */}
        <div className="w-full md:flex-1 h-[512px] md:h-auto sticky top-20 bg-surface-container-highest overflow-hidden">
          <img
            className="w-full h-full object-cover grayscale opacity-40 mix-blend-multiply"
            alt="Map of Kigali"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBrZhsA3X3ftEaweZahMBIKMyInnTU2tJ6pZi0vYtxVIk3AaUL7oJdu-_D6lO0PsXzSPaOEtvjmzEco-iAlOO4Qbn-vXLCevpHfyukrb14s_MBHsUQm-i3U8H2gvt_Gg8N4jQRhGDb2-qCSh0MohXwm4lizLUAr5D1H_1PEArtM0N1pVp3ICwAVfu9jo4b5iDOkkaXM9NRA83b5eA6Yddn5IZri4Gub2RlkVPAkV5WQYZXalpxyTbg-EWmQzxR0ybLFQDBNXcr_1c3xP"
          />
          
          {/* Map Markers */}
          <div className="absolute top-1/3 left-1/4 animate-bounce">
            <div className="relative flex flex-col items-center">
              <div className="bg-[#8E5A5A] text-white p-2 rounded-full shadow-xl">
                <MdSpa className="text-[18px]" />
              </div>
              <div className="w-0.5 h-3 bg-[#8E5A5A] shadow-sm"></div>
            </div>
          </div>
          
          <div className="absolute top-1/2 left-1/2">
            <div className="relative flex flex-col items-center">
              <div className="bg-white text-[#8E5A5A] p-2 rounded-full shadow-xl border-2 border-[#8E5A5A]">
                <MdContentCut className="text-[18px]" />
              </div>
              <div className="w-0.5 h-3 bg-[#8E5A5A] shadow-sm"></div>
            </div>
          </div>
          
          <div className="absolute bottom-1/3 right-1/4">
            <div className="relative flex flex-col items-center">
              <div className="bg-[#8E5A5A] text-white p-2 rounded-full shadow-xl">
                <MdFace className="text-[18px]" />
              </div>
              <div className="w-0.5 h-3 bg-[#8E5A5A] shadow-sm"></div>
            </div>
          </div>

          <div className="absolute inset-0 pointer-events-none map-gradient-overlay md:hidden"></div>
          
          {/* Floating Location Button */}
          <button className="fixed bottom-24 right-6 md:right-auto md:left-[calc(100%-540px)] z-40 bg-white text-[#8E5A5A] p-4 rounded-full shadow-2xl border border-stone-100 hover:scale-105 active:scale-95 transition-all">
            <MdLocationOn className="text-xl" />
          </button>
        </div>

        {/* Sidebar / Discovery Panel */}
        <aside className="w-full md:w-[480px] bg-background z-10 p-6 md:p-8 flex flex-col gap-6 md:h-[calc(100vh-80px)] md:overflow-y-auto custom-scrollbar shadow-[-10px_0_30px_rgba(0,0,0,0.02)]">
          <header>
            <h1 className="font-display-lg text-headline-md text-primary mb-2">Salons Near You</h1>
            <p className="text-secondary font-body-md">Discover {salons.length} premium salons in Kigali offering world-class beauty services.</p>
          </header>

          {/* Search & Filters */}
          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
            <button className="flex items-center gap-1.5 bg-[#8E5A5A] text-white px-4 py-1.5 rounded-full text-label-sm whitespace-nowrap">
              <MdTune className="text-[14px]" /> Filters
            </button>
            <button
              className={`px-4 py-1.5 rounded-full text-label-sm whitespace-nowrap hover:bg-surface-container-highest transition-colors ${
                selectedFilter === 'skincare' ? 'bg-surface-container-high text-on-surface' : 'bg-surface-container-high text-on-surface-variant'
              }`}
              onClick={() => setSelectedFilter('skincare')}
            >
              Skincare
            </button>
            <button
              className={`px-4 py-1.5 rounded-full text-label-sm whitespace-nowrap hover:bg-surface-container-highest transition-colors ${
                selectedFilter === 'hair' ? 'bg-surface-container-high text-on-surface' : 'bg-surface-container-high text-on-surface-variant'
              }`}
              onClick={() => setSelectedFilter('hair')}
            >
              Hair Styling
            </button>
            <button
              className={`px-4 py-1.5 rounded-full text-label-sm whitespace-nowrap hover:bg-surface-container-highest transition-colors ${
                selectedFilter === 'nails' ? 'bg-surface-container-high text-on-surface' : 'bg-surface-container-high text-on-surface-variant'
              }`}
              onClick={() => setSelectedFilter('nails')}
            >
              Nails
            </button>
          </div>

          {/* Salon Cards */}
          <div className="flex flex-col gap-6">
            {salons.map((salon) => (
              <div
                key={salon.id}
                className="group bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl hover:shadow-[#8E5A5A]/5 transition-all duration-500 border border-transparent hover:border-stone-100"
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    alt={salon.name}
                    src={salon.image}
                  />
                  <div className="absolute top-3 right-3 bg-white/90 backdrop-blur px-2 py-1 rounded-lg flex items-center gap-1 shadow-sm">
                    <MdStar className="text-yellow-500 text-[16px]" />
                    <span className="text-label-sm text-on-surface">{salon.rating}</span>
                    <span className="text-label-sm text-stone-400">({salon.reviews})</span>
                  </div>
                </div>
                
                <div className="p-5">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h3 className="font-headline-sm text-primary">{salon.name}</h3>
                      <p className="text-label-sm text-secondary flex items-center gap-1 mt-1">
                        <MdLocationOn className="text-[14px]" /> {salon.area}
                      </p>
                    </div>
                    <div className="text-right">
                      <span className={`text-label-sm ${salon.statusColor} px-2 py-1 rounded`}>
                        {salon.status}
                      </span>
                    </div>
                  </div>

                  <div className="flex gap-4 mt-4 pt-4 border-t border-stone-50">
                    <button className="flex-1 border border-outline text-outline py-2.5 rounded-lg font-label-md hover:bg-stone-50 transition-colors">
                      View Details
                    </button>
                    <button className="flex-1 bg-[#8E5A5A] text-white py-2.5 rounded-lg font-label-md hover:opacity-90 transition-opacity flex items-center justify-center gap-2">
                      Join Salon <MdArrowForward className="text-[18px]" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Spacer for Bottom Nav */}
          <div className="h-20 md:hidden"></div>
        </aside>
      </main>

      {/* BottomNavBar */}
      <nav className="fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-4 pb-safe pt-3 bg-stone-50/90 backdrop-blur-lg md:hidden border-t border-stone-200/40 shadow-[0_-4px_20px_rgba(142,90,90,0.08)] rounded-t-3xl">
        <a className="flex flex-col items-center justify-center text-stone-400 transition-all font-['Noto_Serif'] text-[10px] uppercase tracking-widest" href="#">
          <MdSearch className="mb-1" />
          <span>Explore</span>
        </a>
        <a className="flex flex-col items-center justify-center text-[#8E5A5A] scale-110 transition-transform font-['Noto_Serif'] text-[10px] uppercase tracking-widest" href="#">
          <MdLocationOn className="mb-1" />
          <span>Map</span>
        </a>
        <a className="flex flex-col items-center justify-center text-stone-400 transition-all font-['Noto_Serif'] text-[10px] uppercase tracking-widest" href="#">
          <MdDateRange className="mb-1" />
          <span>Bookings</span>
        </a>
        <a className="flex flex-col items-center justify-center text-stone-400 transition-all font-['Noto_Serif'] text-[10px] uppercase tracking-widest" href="#">
          <MdAccountCircle className="mb-1" />
          <span>Profile</span>
        </a>
      </nav>
    </div>
  )
}

export default NearbySalons

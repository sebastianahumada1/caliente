
import React from 'react';
import { FEATURED_YACHTS, VIBE_EXPERIENCES } from '../constants';

interface HomeProps {
  onExplore: () => void;
}

const Home: React.FC<HomeProps> = ({ onExplore }) => {
  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
      {/* Hero Section */}
      <section className="relative">
        <div 
          className="h-[520px] w-full bg-cover bg-center flex flex-col justify-end p-6 relative overflow-hidden" 
          style={{ 
            backgroundImage: `linear-gradient(to bottom, rgba(21, 21, 51, 0.2), #151533), url('https://lh3.googleusercontent.com/aida-public/AB6AXuAmVTCGTKdVqq1b6dVG_PQ4aKLm6gRydDUvAdH-VTUu89pckPInY4pSY3Lzi3X5EfV3WXNnTDWx5o3qGKEs93Xh9eBOJ8_-xGwFv7SpzgrZEeeAS62vnxxYllECtwgtmKtcbJy-p_3h64mPRVDGbyxcYhqNi0cMfTKjd6RiHFz_u-lP6pV-mAOKtJhUn8fN6W67R_18vDADB2pWcdLfTD-V_1XQYHsrXQPa6CjNFI9mU9ChIN6Zk_qLhGOzgQlfLr2KvmCjH-snplqX')` 
          }}
        >
          {/* Decorative Circle */}
          <div className="absolute top-10 right-[-50px] rotate-12 opacity-20 pointer-events-none">
            <div className="w-96 h-96 border border-accent-blue rounded-full"></div>
          </div>
          
          <div className="relative z-10 max-w-md space-y-4 mb-8">
            <span className="inline-block px-3 py-1 rounded-full bg-primary/20 border border-primary/40 text-primary text-[10px] font-bold tracking-widest uppercase">
              Miami Exclusive
            </span>
            <h2 className="text-5xl font-black leading-[0.9] tracking-tight uppercase italic">
              Book Your <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-accent-orange to-accent-blue">Private Escape</span>
            </h2>
            <p className="text-white/70 text-sm leading-relaxed max-w-xs">
              Pulse-pounding luxury on the Atlantic. Miami's premier yacht fleet at your fingertips.
            </p>
          </div>
        </div>

        {/* Floating Search Widget */}
        <div className="px-4 -mt-12 relative z-20">
          <div className="glass-panel rounded-xl p-4 neon-glow-blue space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-white/5 rounded-lg p-3 border border-white/10 hover:border-accent-blue transition-colors cursor-pointer">
                <p className="text-[10px] uppercase font-bold text-accent-blue mb-1">When</p>
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-sm">calendar_today</span>
                  <span className="text-sm font-medium">Oct 12-14</span>
                </div>
              </div>
              <div className="bg-white/5 rounded-lg p-3 border border-white/10 hover:border-accent-blue transition-colors cursor-pointer">
                <p className="text-[10px] uppercase font-bold text-accent-blue mb-1">Guests</p>
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-sm">group</span>
                  <span className="text-sm font-medium">8 people</span>
                </div>
              </div>
            </div>
            <button 
              onClick={onExplore}
              className="w-full bg-primary text-white font-black py-4 rounded-lg tracking-widest uppercase neon-glow-pink hover:brightness-110 active:scale-[0.98] transition-all flex items-center justify-center gap-2"
            >
              <span>Explore Fleet</span>
              <span className="material-symbols-outlined">arrow_forward</span>
            </button>
          </div>
        </div>
      </section>

      {/* Featured Fleet Horizontal Scroll */}
      <section className="mt-12 retro-grid py-4">
        <div className="px-6 flex items-end justify-between mb-6">
          <div>
            <h3 className="text-2xl font-black italic uppercase">Featured <span className="text-primary">Fleet</span></h3>
            <div className="h-1 w-12 bg-accent-blue mt-1"></div>
          </div>
          <button onClick={onExplore} className="text-[10px] font-bold text-white/50 uppercase tracking-widest hover:text-white transition-colors">View All</button>
        </div>
        <div className="flex overflow-x-auto gap-5 px-6 pb-8 hide-scrollbar snap-x snap-mandatory">
          {FEATURED_YACHTS.map(yacht => (
            <div key={yacht.id} className="flex-shrink-0 w-72 group snap-start">
              <div className="relative h-96 rounded-xl overflow-hidden mb-3 border border-white/10">
                <div 
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110" 
                  style={{ backgroundImage: `url('${yacht.image}')` }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background-dark/80 via-transparent to-transparent"></div>
                {yacht.status && (
                  <div className={`absolute top-4 right-4 ${yacht.status === 'Popular' ? 'bg-primary' : 'bg-accent-blue text-background-dark'} px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-tighter`}>
                    {yacht.status}
                  </div>
                )}
                <div className="absolute bottom-4 left-4 right-4">
                  <p className="text-[10px] font-bold text-accent-blue uppercase mb-1 tracking-widest">{yacht.model}</p>
                  <h4 className="text-xl font-bold leading-tight uppercase italic">{yacht.name}</h4>
                </div>
              </div>
              <div className="flex items-center justify-between px-1">
                <div>
                  <p className="text-lg font-black text-white">${yacht.price}<span className="text-xs text-white/50 font-normal">/hr</span></p>
                  <p className="text-[10px] text-white/50 font-medium">Up to {yacht.guests} Guests</p>
                </div>
                <button className="bg-white/10 hover:bg-primary transition-all p-2 rounded-lg group/btn active:scale-90">
                  <span className="material-symbols-outlined text-white">bolt</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* The Vibe Section */}
      <section className="px-6 mt-6">
        <div className="mb-6">
          <h3 className="text-2xl font-black italic uppercase">The <span className="text-accent-orange">Vibe</span></h3>
          <div className="h-1 w-12 bg-primary mt-1"></div>
        </div>
        <div className="grid grid-cols-2 gap-4 h-[400px]">
          {VIBE_EXPERIENCES.map((exp) => (
            <div 
              key={exp.id} 
              className={`${exp.type === 'large' ? 'row-span-2' : ''} relative rounded-xl overflow-hidden group border border-white/10`}
            >
              <div 
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110" 
                style={{ backgroundImage: `url('${exp.image}')` }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background-dark/90 to-transparent"></div>
              <div className="absolute bottom-4 left-4 right-4">
                <h5 className={`${exp.type === 'large' ? 'text-lg' : 'text-sm'} font-black uppercase italic leading-none mb-1`}>
                  {exp.title}
                </h5>
                {exp.subtitle && (
                  <p className="text-[10px] font-bold text-accent-orange uppercase tracking-widest">{exp.subtitle}</p>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Ticker Tape */}
      <section className="mt-12 overflow-hidden border-y border-white/5 py-4 bg-white/[0.02]">
        <div className="flex items-center gap-8 animate-marquee whitespace-nowrap">
          {[...Array(3)].map((_, i) => (
            <React.Fragment key={i}>
              <span className="flex items-center gap-2 text-[10px] font-bold text-white/30 uppercase tracking-[0.2em]">
                <span className="material-symbols-outlined text-primary text-sm">verified</span> Luxury Concierge Included
              </span>
              <span className="flex items-center gap-2 text-[10px] font-bold text-white/30 uppercase tracking-[0.2em]">
                <span className="material-symbols-outlined text-accent-blue text-sm">water_drop</span> Premium Open Bar
              </span>
              <span className="flex items-center gap-2 text-[10px] font-bold text-white/30 uppercase tracking-[0.2em]">
                <span className="material-symbols-outlined text-accent-orange text-sm">stars</span> 5-Star Captains
              </span>
            </React.Fragment>
          ))}
        </div>
      </section>

      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          display: flex;
          width: 200%;
          animation: marquee 20s linear infinite;
        }
      `}</style>
    </div>
  );
};

export default Home;


import React, { useState } from 'react';
import { FEATURED_YACHTS } from '../constants';

const Fleet: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState('All');

  const filters = ['Price', 'Size', 'Type'];

  return (
    <div className="animate-in fade-in slide-in-from-right-4 duration-500 px-4">
      {/* Title */}
      <div className="py-8">
        <h2 className="text-5xl font-bold tracking-tighter italic uppercase text-white leading-[0.85]">
          Select Your <br/>
          <span className="text-primary italic">Vibe</span>
        </h2>
      </div>

      {/* Horizontal Filter Chips */}
      <div className="flex gap-3 pb-6 overflow-x-auto no-scrollbar scroll-smooth">
        {filters.map((filter) => (
          <button 
            key={filter}
            className={`flex h-10 shrink-0 items-center justify-center gap-x-2 rounded-full px-5 text-sm font-bold uppercase tracking-widest transition-all
              ${activeFilter === filter 
                ? 'bg-primary text-white neon-glow-pink' 
                : 'border border-primary/40 bg-white/5 text-white/80 hover:bg-white/10'}`}
            onClick={() => setActiveFilter(filter)}
          >
            <span>{filter}</span>
            <span className="material-symbols-outlined text-lg">expand_more</span>
          </button>
        ))}
      </div>

      {/* Fleet Listing */}
      <div className="space-y-6">
        {FEATURED_YACHTS.map((yacht, idx) => (
          <div 
            key={yacht.id} 
            className="group relative flex flex-col items-stretch justify-start rounded-xl overflow-hidden glass-panel hover:border-primary/50 transition-all duration-300"
          >
            {/* Image Section */}
            <div className="relative w-full aspect-[4/3] bg-center bg-no-repeat bg-cover transition-transform duration-700 overflow-hidden">
              <div 
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110" 
                style={{ backgroundImage: `url('${yacht.image}')` }}
              />
              
              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-background-dark/90 via-transparent to-transparent opacity-80" />

              {/* Price Badge */}
              <div className="absolute top-4 right-4 bg-accent-orange px-3 py-1 rounded-full text-black font-black text-[10px] uppercase tracking-tighter">
                ${yacht.price} / hr
              </div>

              {/* Status Indicator (Optional) */}
              {yacht.status === 'Available Tonight' && (
                <div className="absolute bottom-4 left-4">
                  <span className="inline-flex items-center gap-1.5 bg-accent-blue/20 backdrop-blur-md border border-accent-blue/40 px-3 py-1 rounded text-[10px] text-accent-blue font-bold uppercase tracking-widest">
                    <span className="size-1.5 rounded-full bg-accent-blue animate-pulse"></span>
                    Available Tonight
                  </span>
                </div>
              )}
            </div>

            {/* Details Section */}
            <div className="flex flex-col p-5 gap-4">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-2xl font-bold italic uppercase tracking-tighter text-white group-hover:text-primary transition-colors">
                    {yacht.name}
                  </h3>
                  <p className="text-[10px] text-primary font-bold tracking-[0.2em] uppercase mt-1">
                    Up to {yacht.guests} Guests • {yacht.length}ft
                  </p>
                </div>
                <div className="flex gap-2 text-accent-blue">
                  <span className="material-symbols-outlined text-xl opacity-80">wifi</span>
                  <span className="material-symbols-outlined text-xl opacity-80">speaker_group</span>
                </div>
              </div>

              <div className="flex items-center justify-between mt-2">
                <div className="flex flex-col text-[10px] text-white/50 uppercase tracking-widest leading-relaxed">
                  {idx % 2 === 0 ? (
                    <>
                      <span>Open Bar, DJ Booth</span>
                      <span>Jacuzzi on Deck</span>
                    </>
                  ) : (
                    <>
                      <span>Luxury Concierge</span>
                      <span>Premium Catering</span>
                    </>
                  )}
                </div>
                
                <button className="bg-primary hover:bg-primary/80 text-white font-black py-2.5 px-6 rounded-lg uppercase text-xs tracking-widest neon-glow-pink active:scale-95 transition-all">
                  Book Now
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Spacing for mobile nav */}
      <div className="h-10" />
    </div>
  );
};

export default Fleet;

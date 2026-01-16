
import React, { useState } from 'react';
import { View } from './types';
import Home from './components/Home';
import Fleet from './components/Fleet';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<View>(View.HOME);

  const renderView = () => {
    switch (currentView) {
      case View.HOME:
        return <Home onExplore={() => setCurrentView(View.FLEET)} />;
      case View.FLEET:
        return <Fleet />;
      default:
        return <Home onExplore={() => setCurrentView(View.FLEET)} />;
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-background-dark text-white selection:bg-primary/30">
      {/* Top Header */}
      <header className="sticky top-0 z-50 glass-panel border-b border-white/10 px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="size-10 rounded-full bg-gradient-to-tr from-primary to-accent-orange p-0.5">
            <div 
              className="size-full rounded-full bg-center bg-cover" 
              style={{ backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuDAfBfUzoZbHM2rJfXAWTcYbPkge1-H_0e_vl50fajniR5QGx0qIEyIaijYkIGTwVACh5m3XHG_YYcb38wJ_cb7v8IixqjS0P_mHz84tv4dE7Mo_RFYxyJ8p08KkFOAD67_51WQ4vQP951kV_QKEblgs1w4UsLAiJTppAfS6jcl53J_Jse6cS3SCqWEi7-4ATx2fzPNgLHWeV7gwzkAkJr7u-X3IwHU7pGdkeQ5mrnParXz12Tj4kHUEvBMHQwwzyUoWK0cxuLOFkDV')` }}
            />
          </div>
          <h1 className="text-xl font-bold tracking-tighter italic uppercase">
            CALIENTE<span className="text-primary">TOURS</span>
          </h1>
        </div>
        <div className="flex gap-2">
          <button className="size-10 flex items-center justify-center rounded-full bg-white/5 hover:bg-white/10 transition-colors">
            <span className="material-symbols-outlined text-accent-blue">search</span>
          </button>
          <button className="size-10 flex items-center justify-center rounded-full bg-white/5 hover:bg-white/10 transition-colors relative">
            <span className="material-symbols-outlined">notifications</span>
            <span className="absolute top-2.5 right-2.5 size-2 bg-primary rounded-full"></span>
          </button>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-grow pb-32">
        {renderView()}
      </main>

      {/* Bottom Floating Navigation */}
      <nav className="fixed bottom-6 left-1/2 -translate-x-1/2 w-[90%] max-w-md z-50">
        <div className="glass-panel rounded-full px-8 py-4 flex items-center justify-between shadow-2xl">
          <button 
            onClick={() => setCurrentView(View.HOME)}
            className={`relative flex flex-col items-center justify-center group ${currentView === View.HOME ? 'text-primary' : 'text-white/40'}`}
          >
            {currentView === View.HOME && <div className="absolute -top-1 size-8 bg-primary/20 blur-xl rounded-full opacity-100"></div>}
            <span className={`material-symbols-outlined text-2xl font-bold`}>home</span>
            {currentView === View.HOME && <div className="size-1 bg-primary rounded-full mt-1"></div>}
          </button>
          
          <button 
            onClick={() => setCurrentView(View.FLEET)}
            className={`flex flex-col items-center justify-center transition-all ${currentView === View.FLEET ? 'text-primary' : 'text-white/40 hover:text-white'}`}
          >
            <span className="material-symbols-outlined text-2xl">directions_boat</span>
            {currentView === View.FLEET && <div className="size-1 bg-primary rounded-full mt-1"></div>}
          </button>

          <button className="flex flex-col items-center justify-center text-white/40 hover:text-white transition-all">
            <span className="material-symbols-outlined text-2xl">explore</span>
          </button>

          <button className="flex flex-col items-center justify-center text-white/40 hover:text-white transition-all">
            <span className="material-symbols-outlined text-2xl">person</span>
          </button>
        </div>
      </nav>
    </div>
  );
};

export default App;

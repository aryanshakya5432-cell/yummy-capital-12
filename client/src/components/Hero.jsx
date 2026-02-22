import React from 'react';
import { ChevronRight, Clock, Star, Zap } from 'lucide-react';

export default function Hero({ onOrder }) {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden pt-20">
      {/* Background effects */}
      <div className="absolute inset-0">
        <div
          className="absolute inset-0 opacity-20"
          style={{
            background: 'radial-gradient(ellipse at 70% 50%, #FFD700 0%, transparent 60%), radial-gradient(ellipse at 20% 80%, #FF6B35 0%, transparent 50%)',
          }}
        />
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, rgba(255,215,0,0.05) 1px, transparent 0)`,
          backgroundSize: '40px 40px',
        }} />
      </div>

      <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-2 gap-12 items-center relative z-10 py-16">
        {/* Left content */}
        <div>
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-accent/10 border border-accent/30 text-accent px-4 py-2 rounded-full text-sm font-medium mb-6 animate-fade-up opacity-0 stagger-1">
            <Zap size={14} />
            <span>30 min delivery guaranteed</span>
          </div>

          <h1 className="font-display text-5xl md:text-7xl font-bold leading-tight mb-6 animate-fade-up opacity-0 stagger-2">
            Delicious Food
            <br />
            <span className="text-accent">Delivered Fast</span>
            <br />
            <span className="text-3xl md:text-4xl text-gray-400 font-normal">to your door</span>
          </h1>

          <p className="text-gray-400 text-lg mb-8 leading-relaxed animate-fade-up opacity-0 stagger-3">
            Explore 56+ mouth-watering dishes from the best restaurants. Fresh, hot, and delivered in 30 minutes or less.
          </p>

          <div className="flex flex-wrap gap-4 animate-fade-up opacity-0 stagger-4">
            <button
              onClick={onOrder}
              className="btn-primary flex items-center gap-2 text-base px-8 py-4"
            >
              Order Now
              <ChevronRight size={18} />
            </button>
            <button
              onClick={onOrder}
              className="px-8 py-4 rounded-full border border-white/20 text-white hover:border-accent/50 hover:text-accent transition-all duration-300 font-semibold"
            >
              View Menu
            </button>
          </div>

          {/* Stats */}
          <div className="flex gap-8 mt-10 animate-fade-up opacity-0 stagger-5">
            {[
              { icon: Star, label: '4.8 Rating', sub: '10k+ reviews' },
              { icon: Clock, label: '30 Min', sub: 'Avg delivery' },
              { icon: Zap, label: '56+ Items', sub: 'On the menu' },
            ].map(({ icon: Icon, label, sub }) => (
              <div key={label} className="text-center">
                <div className="flex items-center gap-1 text-accent font-bold text-lg">
                  <Icon size={16} />
                  <span>{label}</span>
                </div>
                <div className="text-gray-500 text-xs">{sub}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Right - floating food cards */}
        <div className="hidden md:flex flex-col gap-4 items-center justify-center relative">
          <div className="float-animation">
            <div className="glass rounded-3xl p-2 shadow-2xl" style={{ border: '1px solid rgba(255,215,0,0.3)' }}>
              <img
                src="https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=500"
                alt="Biryani"
                className="w-72 h-48 object-cover rounded-2xl"
              />
              <div className="p-3">
                <div className="font-display font-bold text-white">Hyderabadi Biryani</div>
                <div className="flex items-center justify-between mt-1">
                  <span className="text-accent font-bold">₹299</span>
                  <span className="flex items-center gap-1 text-yellow-400 text-sm">
                    <Star size={12} fill="currentColor" /> 4.9
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Floating discount bubble */}
          <div
            className="absolute top-4 right-0 bg-accent text-primary font-bold text-sm rounded-full w-16 h-16 flex items-center justify-center text-center leading-tight shadow-xl float-animation pulse-glow"
            style={{ animationDelay: '1s' }}
          >
            30%<br/>OFF
          </div>

          <div className="glass rounded-2xl p-3 flex items-center gap-3 float-animation" style={{ animationDelay: '0.5s' }}>
            <img
              src="https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=100"
              alt="Pizza"
              className="w-14 h-14 object-cover rounded-xl"
            />
            <div>
              <div className="font-medium text-white text-sm">Margherita Pizza</div>
              <div className="text-accent font-bold">₹199</div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-primary to-transparent" />
    </section>
  );
}

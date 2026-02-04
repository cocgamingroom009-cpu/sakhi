
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Star } from 'lucide-react';

const Home: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="animate-fade-in">
      {/* Hero Section */}
      <section className="relative h-[85vh] w-full overflow-hidden flex items-center justify-center">
        {/* Background - using a soft gradient to match the pink rose aesthetic */}
        <div className="absolute inset-0 bg-gradient-to-b from-sakhi-bg to-white z-0"></div>
        {/* Decorative elements simulating the logo leaves */}
        <div className="absolute top-0 left-0 w-64 h-64 border-l-2 border-t-2 border-sakhi-light/20 rounded-tl-3xl -translate-x-10 -translate-y-10"></div>
        <div className="absolute bottom-0 right-0 w-64 h-64 border-r-2 border-b-2 border-sakhi-light/20 rounded-br-3xl translate-x-10 translate-y-10"></div>
        
        <div className="relative z-10 text-center max-w-4xl px-4">
          <h2 className="text-sakhi-light text-sm md:text-base tracking-[0.4em] uppercase mb-6 animate-slide-up">
            Welcome to Sakhi Attires
          </h2>
          <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl text-sakhi-dark mb-8 leading-tight animate-slide-up delay-100">
            Elegance <span className="italic text-sakhi-accent">Tailored</span> <br /> 
            To Your Soul
          </h1>
          <p className="font-sans text-stone-600 text-lg md:text-xl font-light mb-10 max-w-2xl mx-auto leading-relaxed animate-slide-up delay-200">
            Handcrafted ethnic wear that blends tradition with modern grace. 
            Customize your perfect fit in our signature floral aesthetic.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center animate-slide-up delay-300">
            <button 
              onClick={() => navigate('/order')}
              className="bg-sakhi-dark text-white px-10 py-4 rounded-full font-serif text-lg tracking-wide hover:bg-sakhi-light transition-colors shadow-lg hover:shadow-xl hover:-translate-y-1 duration-300"
            >
              Start Custom Order
            </button>
          </div>
        </div>
      </section>

      {/* Value Props / Aesthetic Divider */}
      <section className="py-20 bg-sakhi-dark text-sakhi-bg">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
          <div className="p-6">
            <div className="mb-4 flex justify-center"><Star className="text-sakhi-accent" size={32} /></div>
            <h3 className="font-serif text-2xl mb-2">Premium Fabric</h3>
            <p className="font-light opacity-80">Sourced from the finest artisans across the country.</p>
          </div>
          <div className="p-6 border-l-0 md:border-l border-r-0 md:border-r border-white/10">
            <div className="mb-4 flex justify-center"><Star className="text-sakhi-accent" size={32} /></div>
            <h3 className="font-serif text-2xl mb-2">Perfect Fit</h3>
            <p className="font-light opacity-80">Tailored to your exact body measurements.</p>
          </div>
          <div className="p-6">
            <div className="mb-4 flex justify-center"><Star className="text-sakhi-accent" size={32} /></div>
            <h3 className="font-serif text-2xl mb-2">Custom Design</h3>
            <p className="font-light opacity-80">Choose your colors, cuts, and styles.</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;

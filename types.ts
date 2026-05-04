import React from 'react';
import * as motion from "motion/react-client";

export function About() {
  return (
    <div className="pt-24 pb-20 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Hero Section */}
        <div className="text-center mb-24 mt-12 relative">
           <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-[#B200FF] rounded-full mix-blend-screen filter blur-[100px] opacity-40 -z-10" />
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-display text-6xl md:text-8xl font-black italic uppercase tracking-tighter mb-6 leading-[0.85]"
          >
            We Are <br className="md:hidden" /><span className="text-transparent bg-clip-text bg-gradient-to-r from-[#39FF14] to-[#FF00FF]">Sweet Sips.</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-white/50 max-w-2xl mx-auto leading-relaxed font-light"
          >
            A collective of flavor chasers, night owls, and gamers dedicated to bringing you the most vibrant drinks and snacks on the planet.
          </motion.p>
        </div>

        {/* Content Section 1: The Mission */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center mb-32">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="order-2 md:order-1 relative"
          >
            <div className="absolute inset-0 bg-[#FF00FF] translate-x-4 translate-y-4 rounded-sm -z-10 opacity-30" />
            <img 
              src="https://images.unsplash.com/photo-1579546929518-9e396f3cc809?auto=format&fit=crop&q=80&w=800" 
              alt="Colorful abstract" 
              className="w-full rounded-sm grayscale hover:grayscale-0 transition-all duration-700 border border-white/10" 
            />
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="order-1 md:order-2"
          >
            <h2 className="font-display text-4xl md:text-5xl font-black italic uppercase tracking-tighter mb-8 text-[#39FF14]">Our Mission</h2>
            <p className="text-white/60 leading-relaxed text-lg mb-6 font-light">
              It started with a simple problem: the drinks that kept us awake tasted like battery acid, and the snacks that tasted good put us to sleep. We wanted both.
            </p>
            <p className="text-white/60 leading-relaxed text-lg font-light">
              Sweet Sips was born from a desire to curate and create products that fuel your late-night sessions—whether you're pushing rank, studying for finals, or just hanging out—without compromising on incredible flavor or premium ingredients.
            </p>
          </motion.div>
        </div>

        {/* Value Props */}
        <div className="mb-32">
           <h2 className="font-display text-4xl md:text-5xl font-black italic text-center uppercase tracking-tighter mb-16">What We Stand For</h2>
           <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
             {[
               { title: "Bold Flavors", desc: "No more boring. We source and create taste profiles that wake up your senses.", color: "text-[#39FF14]", border: "hover:border-[#39FF14]/50", glow: "group-hover:bg-[#39FF14]/10" },
               { title: "Clean Energy", desc: "We prioritize products with transparent dosing and no jitters.", color: "text-[#FF00FF]", border: "hover:border-[#FF00FF]/50", glow: "group-hover:bg-[#FF00FF]/10" },
               { title: "Curated Selection", desc: "If it's on our store, we've tested it, loved it, and probably consumed too much of it.", color: "text-white", border: "hover:border-white/50", glow: "group-hover:bg-white/10" }
             ].map((val, i) => (
               <motion.div 
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className={`bg-white/5 border border-white/10 p-10 rounded-sm text-center transition-colors group relative overflow-hidden ${val.border}`}
                >
                 <div className={`absolute -right-8 -top-8 w-32 h-32 blur-3xl transition-colors pointer-events-none ${val.glow}`}></div>
                 <h3 className={`font-display text-2xl font-black italic mb-4 uppercase tracking-tighter relative z-10 ${val.color}`}>{val.title}</h3>
                 <p className="text-white/50 leading-relaxed font-light relative z-10">{val.desc}</p>
               </motion.div>
             ))}
           </div>
        </div>

      </div>
    </div>
  );
}

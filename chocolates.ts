import React from 'react';
import { Mail, Instagram } from 'lucide-react';
import * as motion from "motion/react-client";

export function Contact() {
  return (
    <div className="pt-28 pb-20 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-16">
          <h1 className="font-display text-5xl md:text-7xl font-black italic uppercase tracking-tighter mb-4 text-[#39FF14]">Hit Us Up</h1>
          <p className="text-white/50 font-light text-xl">Questions? Collabs? Just want to say hi?</p>
        </div>

        <div className="max-w-4xl mx-auto">
          
          {/* Contact Info */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-8"
          >
            <div className="bg-white/5 p-8 rounded-sm flex items-start gap-6 border border-white/10 hover:border-[#FF00FF]/50 transition-colors group relative overflow-hidden">
              <div className="absolute -right-4 -top-4 w-24 h-24 bg-[#FF00FF]/5 blur-2xl group-hover:bg-[#FF00FF]/10 transition-colors pointer-events-none"></div>
              <div className="w-12 h-12 bg-[#FF00FF]/10 rounded-sm flex items-center justify-center flex-shrink-0 relative z-10">
                <Mail className="text-[#FF00FF] w-6 h-6" />
              </div>
              <div className="relative z-10">
                <h3 className="font-display text-2xl font-black italic uppercase tracking-tighter mb-2 text-white">Email</h3>
                <p className="text-white/50 mb-1 font-light text-sm">For support and general inquiries</p>
                <a href="mailto:hello@sweetsips.com" className="text-[#FF00FF] hover:text-white transition-colors font-bold uppercase tracking-widest text-xs">hello@sweetsips.com</a>
              </div>
            </div>

            <div className="bg-white/5 p-8 rounded-sm flex items-start gap-6 border border-white/10 hover:border-[#39FF14]/50 transition-colors group relative overflow-hidden">
              <div className="absolute -right-4 -top-4 w-24 h-24 bg-[#39FF14]/5 blur-2xl group-hover:bg-[#39FF14]/10 transition-colors pointer-events-none"></div>
              <div className="w-12 h-12 bg-[#39FF14]/10 rounded-sm flex items-center justify-center flex-shrink-0 relative z-10">
                <Instagram className="text-[#39FF14] w-6 h-6" />
              </div>
              <div className="relative z-10">
                <h3 className="font-display text-2xl font-black italic uppercase tracking-tighter mb-2 text-white">Instagram</h3>
                <p className="text-white/50 mb-1 font-light text-sm">Slide into our DMs</p>
                <a href="https://instagram.com/sweet._.sip" target="_blank" rel="noopener noreferrer" className="text-[#39FF14] hover:text-white transition-colors font-bold uppercase tracking-widest text-xs">@sweet._.sip</a>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </div>
  );
}

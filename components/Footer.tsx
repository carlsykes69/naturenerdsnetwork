
import React from 'react';
import Logo from './Logo';

const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="mt-20 border-t border-emerald-100 bg-white">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-12 border-b border-emerald-50 pb-16">
          <div className="space-y-6 max-w-sm">
            <div className="flex items-center gap-3">
              <Logo size={32} />
              <h2 className="text-xl font-bold text-emerald-900 tracking-tight">Nature Nerds Network</h2>
            </div>
            <p className="text-sm text-emerald-700 leading-relaxed font-medium italic">
              "Intelligence in Nature. A community-curated sanctuary for those who find wonder in the wild."
            </p>
            <div className="flex gap-4">
              <button 
                onClick={scrollToTop}
                className="w-10 h-10 rounded-full border border-emerald-100 flex items-center justify-center text-emerald-900 hover:bg-emerald-900 hover:text-white transition-all shadow-sm"
                title="Back to Top"
              >
                ↑
              </button>
            </div>
          </div>

          <div className="flex flex-col items-start md:items-end gap-4">
            <p className="text-[10px] font-black uppercase tracking-[0.3em] text-emerald-400">Join the Conversation</p>
            <a 
              href="mailto:naturenerdsnetwork@gmail.com"
              className="group relative px-8 py-4 bg-emerald-50 rounded-2xl border border-emerald-100/50 flex flex-col items-center md:items-end gap-1 hover:bg-emerald-900 hover:border-emerald-900 transition-all shadow-sm"
            >
              <span className="text-emerald-400 group-hover:text-emerald-300 text-[10px] font-bold uppercase tracking-widest">Official Habitat Email</span>
              <span className="text-emerald-900 group-hover:text-white font-bold text-lg md:text-xl transition-colors">naturenerdsnetwork@gmail.com</span>
              <div className="absolute -top-1 -right-1 w-3 h-3 bg-orange-400 rounded-full animate-pulse border-2 border-white"></div>
            </a>
          </div>
        </div>

        <div className="mt-12 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex flex-wrap justify-center gap-6 text-[10px] font-black uppercase tracking-[0.2em] text-emerald-400">
            <span>© 2024 Nature Nerds Network</span>
            <span className="w-1.5 h-1.5 bg-emerald-100 rounded-full hidden md:block"></span>
            <span>Intelligence in Nature</span>
            <span className="w-1.5 h-1.5 bg-emerald-100 rounded-full hidden md:block"></span>
            <span className="text-emerald-600">Built for Beginners & Experts alike</span>
          </div>
          
          <div className="flex items-center gap-4 text-[10px] text-emerald-300 font-bold italic">
            <span>Curiosity Over Ego</span>
            <span className="text-emerald-100">|</span>
            <span>Kindness Always</span>
          </div>
        </div>
      </div>
      
      {/* Decorative Bottom Stripe */}
      <div className="h-1 bg-gradient-to-r from-emerald-50 via-emerald-900 to-emerald-50 opacity-20"></div>
    </footer>
  );
};

export default Footer;

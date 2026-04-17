import { motion } from 'motion/react';
import { ArrowLeft, Compass } from 'lucide-react';
import { NavLink } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="h-screen w-full relative bg-void flex items-center justify-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://picsum.photos/seed/lost/1920/1080" 
          alt="Lost in the void" 
          className="w-full h-full object-cover opacity-20 split-tone grayscale"
          referrerPolicy="no-referrer"
        />
      </div>

      <div className="relative z-10 text-center flex flex-col items-center">
        <motion.h1 
          animate={{ 
            x: [0, -5, 5, -5, 0],
            opacity: [0.3, 0.4, 0.2, 0.5, 0.3]
          }}
          transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
          className="text-[25vw] leading-none font-bebas text-stroke text-moss/30 mb-8"
        >
          404
        </motion.h1>

        <div className="flex flex-col items-center gap-6">
          <p className="font-sans text-[10px] tracking-[0.5em] text-moss animate-pulse">??.????° N, ??.????° W</p>
          <h2 className="text-4xl md:text-6xl text-mist">YOU'VE WANDERED OFF THE MAP</h2>
          <p className="font-serif italic text-xl text-sand opacity-60 max-w-md">Even the best explorers get lost sometimes. The road ahead has vanished.</p>
          
          <NavLink 
            to="/"
            className="mt-12 group flex items-center gap-4 bg-moss text-void px-12 py-6 font-bebas text-3xl hover:bg-mist transition-colors"
          >
            <ArrowLeft size={32} className="group-hover:-translate-x-2 transition-transform" />
            FIND YOUR WAY BACK
          </NavLink>
        </div>
      </div>

      <div className="absolute bottom-12 right-12 opacity-20">
         <Compass size={120} className="animate-spin-slow text-moss" style={{ animationDuration: '20s' }} />
      </div>

      <style>{`
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .animate-spin-slow {
          animation: spin-slow 20s linear infinite;
        }
      `}</style>
    </div>
  );
}

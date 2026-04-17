import { motion } from 'motion/react';
import { Volume2 } from 'lucide-react';

export default function HomeVariant3() {
  return (
    <div className="h-screen w-full relative bg-void overflow-hidden">
      {/* Video Background Placeholder */}
      <div className="absolute inset-0 z-0">
        <div className="w-full h-full bg-graphite flex items-center justify-center">
           <img 
            src="https://picsum.photos/seed/video-placeholder/1920/1080?blur=5" 
            className="w-full h-full object-cover opacity-60" 
            referrerPolicy="no-referrer"
           />
           <div className="absolute inset-0 flex items-center justify-center">
              <span className="font-bebas text-moss tracking-[2em] animate-pulse">CINEMATIC REEL</span>
           </div>
        </div>
      </div>

      <nav className="absolute top-12 right-12 z-50">
         <button className="text-moss border border-moss p-4 rounded-full hover:bg-moss hover:text-void transition-colors">
            <Volume2 size={24} />
         </button>
      </nav>

      <div className="relative z-10 h-full flex flex-col justify-center items-center text-center px-6">
         <motion.div
           initial={{ opacity: 0, y: 30 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ duration: 1 }}
         >
           <h1 className="text-8xl md:text-[15vw] font-bebas leading-none mb-4 tracking-tighter">
             DOCUMENT <br /> EVERYTHING
           </h1>
           <p className="font-sans text-[10px] tracking-[0.6em] uppercase text-sand opacity-60">
             Est. 2013 · Recorded Worldwide
           </p>
         </motion.div>
      </div>

      <div className="absolute bottom-12 left-12 flex items-center gap-6">
         <div className="w-16 h-[1px] bg-moss" />
         <span className="font-bebas text-2xl">LATEST EXPEDITION: ALPS VR.01</span>
      </div>
    </div>
  );
}

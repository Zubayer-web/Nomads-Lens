import { motion } from 'motion/react';

export default function HomeVariant2() {
  return (
    <div className="bg-sand text-void min-h-screen">
      <section className="h-screen w-full flex flex-col md:flex-row">
        {/* Left: Headline */}
        <div className="w-full md:w-1/2 h-1/2 md:h-full flex items-center p-6 md:p-24 border-r border-void/10">
           <motion.h1 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-6xl md:text-[10vw] font-serif italic leading-[0.85] tracking-tight"
           >
            The World Is <br /> The Studio.
           </motion.h1>
        </div>

        {/* Right: Portrait Image */}
        <div className="w-full md:w-1/2 h-1/2 md:h-full p-6 md:p-24 bg-void">
           <motion.div 
            initial={{ scale: 1.1, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1.5 }}
            className="w-full h-full relative overflow-hidden group"
           >
             <img 
              src="https://picsum.photos/seed/portrait-v2/1200/1800" 
              alt="Portrait" 
              className="w-full h-full object-cover grayscale brightness-125 contrast-125"
              referrerPolicy="no-referrer"
             />
             <div className="absolute inset-0 bg-moss/20 mix-blend-multiply opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
           </motion.div>
        </div>
      </section>

      {/* Horizontal storytelling section */}
      <section className="py-32 px-6 overflow-hidden">
         <div className="flex gap-24 items-end mb-24">
            <span className="font-bebas text-9xl text-void/10">01</span>
            <h2 className="text-4xl font-serif italic max-w-xl">Every shadow has a story. Every highlight is a whisper from a moment that will never repeat.</h2>
         </div>
      </section>
    </div>
  );
}

import { motion } from 'motion/react';
import { ArrowRight, MapPin } from 'lucide-react';
import { NavLink } from 'react-router-dom';

export default function Home() {
  return (
    <div className="w-full">
      {/* HERO SECTION */}
      <section className="relative h-screen w-full bg-void flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0 flex items-center justify-center">
          <img 
            src="https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?auto=format&fit=crop&q=80&w=1024" 
            alt="Camping in the wild" 
            className="w-[70%] h-[85%] object-cover contrast-[1.1] saturate-[0.85] sepia-[10%] opacity-80"
            referrerPolicy="no-referrer"
          />
        </div>

        <div className="relative z-10 w-full px-6 md:px-12 h-full flex flex-col justify-between py-24 pointer-events-none">
          <motion.h1 
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="text-[14vw] leading-[0.8] tracking-tighter mix-blend-difference pointer-events-none"
          >
            NOMAD
          </motion.h1>

          <div className="flex justify-center -translate-x-4">
             <motion.p 
               initial={{ opacity: 0 }}
               animate={{ opacity: 1 }}
               transition={{ duration: 2, delay: 1 }}
               className="font-serif italic text-2xl md:text-3xl text-sand -rotate-4 transition-transform hover:rotate-0 duration-500 pointer-events-auto"
             >
               The World, Unfiltered.
             </motion.p>
          </div>

          <div className="flex justify-between items-end">
            <div className="flex flex-col gap-1 pointer-events-auto">
              <span className="text-[10px] tracking-[0.3em] text-moss uppercase">Now Shooting</span>
              <div className="flex items-center gap-3 font-bebas text-xl md:text-2xl text-sand uppercase">
                <span>PATAGONIA, ARGENTINA</span>
              </div>
            </div>
            
            <motion.h1 
              initial={{ y: -50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 1, delay: 0.7 }}
              className="text-[14vw] leading-[0.8] tracking-tighter text-stroke self-end pointer-events-none"
            >
              LENS
            </motion.h1>
          </div>
        </div>

        {/* Floating Coordinates */}
        <div className="absolute top-1/2 right-[40px] translate-y-[-50%] rotate-90 origin-right transition-all hidden md:block z-20">
           <span className="font-sans text-[12px] tracking-[0.4em] text-dust uppercase">
             51.5074° N, 0.1278° W
           </span>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-[40px] right-[40px] flex flex-col items-center gap-4 z-20">
          <span className="font-sans text-[10px] uppercase tracking-[0.2em] text-mist vertical-rl">Scroll To Explore</span>
          <motion.div 
            animate={{ height: [0, 60, 0], y: [0, 0, 60] }}
            transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
            className="w-[1px] bg-gradient-to-b from-moss to-transparent"
          />
        </div>
      </section>

      {/* DESTINATION COUNT STRIP */}
      <section className="relative z-5 -mt-32 w-full border-y border-mist/10 py-6 overflow-hidden flex whitespace-nowrap bg-void/60 backdrop-blur-md">
        <motion.div 
          animate={{ x: [0, -1000] }}
          transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
          className="flex gap-16 items-center px-12"
        >
          {Array(4).fill(0).map((_, i) => (
            <div key={i} className="flex gap-16 items-center uppercase font-bebas text-lg tracking-widest text-dust">
              <div className="flex gap-3">
                <span className="text-moss">68</span> <span>COUNTRIES</span>
              </div>
              <div className="flex gap-3">
                <span className="text-moss">340</span> <span>EXPEDITIONS</span>
              </div>
              <div className="flex gap-3">
                <span className="text-moss">12</span> <span>YEARS</span>
              </div>
              <div className="flex gap-3">
                <span className="text-moss">∞</span> <span>STORIES</span>
              </div>
            </div>
          ))}
        </motion.div>
      </section>

      {/* FEATURED STORY */}
      <section className="relative h-screen w-full bg-graphite flex items-center justify-center p-6 md:p-24 overflow-hidden">
        <motion.div 
          initial={{ scale: 1.1 }}
          whileInView={{ scale: 1 }}
          transition={{ duration: 1.5 }}
          className="absolute inset-0"
        >
          <img 
            src="https://picsum.photos/seed/iceland/1920/1080" 
            alt="Iceland" 
            className="w-full h-full object-cover opacity-40 split-tone photo-hover transition-transform duration-700"
            referrerPolicy="no-referrer"
          />
        </motion.div>
        
        <div className="relative z-10 text-center flex flex-col items-center max-w-5xl">
          <h2 className="text-[10vw] md:text-[8vw] leading-none mb-4">
            WHERE THE MAP <br />
            <span className="text-moss">ENDS</span>
          </h2>
          <div className="flex flex-col items-center gap-6">
            <p className="font-serif italic text-xl text-sand">Icelandic Highlands · 2025</p>
            <button className="group flex items-center gap-3 font-sans text-xs tracking-widest uppercase border border-mist/20 px-8 py-4 bg-void hover:bg-moss hover:text-void transition-all duration-300">
              Read The Story <ArrowRight size={16} className="group-hover:translate-x-2 transition-transform" />
            </button>
          </div>
        </div>
      </section>

      {/* PHILOSOPHY STRIP */}
      <section className="bg-sand text-void py-32 px-6 flex flex-col items-center text-center">
        <motion.div
           initial={{ opacity: 0, y: 30 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           transition={{ duration: 1 }}
        >
          <blockquote className="font-serif italic text-3xl md:text-6xl max-w-4xl leading-tight mb-8">
            "I don't photograph places. I photograph the feeling of being there."
          </blockquote>
          <p className="font-sans text-xs tracking-[0.3em] uppercase opacity-60">— The Pathless Traveler</p>
        </motion.div>
      </section>

      {/* RECENT EXPEDITIONS - Horizontal Scroll Idea (Simulated for now) */}
      <section className="py-24 bg-void">
        <div className="px-6 md:px-12 mb-16 flex justify-between items-end">
          <h2 className="text-6xl md:text-8xl">LATEST SIGHTS</h2>
          <span className="font-sans text-[10px] tracking-widest opacity-40 pb-4">01 // 05</span>
        </div>
        
        <div className="flex overflow-x-auto no-scrollbar gap-0 pl-6 md:pl-12">
          {[
            { tag: 'KYOTO', img: 'tokyo' },
            { tag: 'NAMIBIA', img: 'desert' },
            { tag: 'VENEZIA', img: 'venice' },
            { tag: 'ALASKA', img: 'snow' },
          ].map((item, idx) => (
            <motion.div 
              key={idx}
              className="flex-shrink-0 w-[80vw] md:w-[60vw] h-[70vh] relative group overflow-hidden border-r border-mist/10"
              whileHover={{ width: '85vw' }}
              transition={{ duration: 0.6, ease: 'circOut' }}
            >
              <img 
                src={`https://picsum.photos/seed/${item.img}/1200/800`} 
                alt={item.tag} 
                className="w-full h-full object-cover split-tone group-hover:scale-110 transition-transform duration-[2s] ease-out"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-void/20 group-hover:bg-void/0 transition-colors" />
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full text-center pointer-events-none">
                <h3 className="text-[12vw] text-stroke opacity-10 group-hover:opacity-100 transition-opacity duration-500 font-bebas">
                  {item.tag}
                </h3>
              </div>
              <div className="absolute bottom-8 left-8">
                <p className="font-sans text-[10px] tracking-widest uppercase text-moss">View Gallery</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-graphite py-32 px-6 md:px-12 border-t border-mist/10">
        <div className="flex flex-col items-center gap-12 text-center mb-24">
          <h2 className="text-[15vw] leading-none text-stroke opacity-20 hover:opacity-100 transition-opacity cursor-default uppercase">
            NOMAD LENS
          </h2>
          <div className="flex gap-12 font-sans text-xs tracking-widest uppercase mb-12">
            <a href="#" className="hover:text-moss">Instagram</a>
            <a href="#" className="hover:text-moss">Behance</a>
            <a href="#" className="hover:text-moss">Email</a>
          </div>

          <div className="flex flex-wrap justify-center gap-6 font-sans text-[9px] tracking-[0.3em] uppercase opacity-30 border-t border-mist/5 pt-8">
            <NavLink to="/home-2" className="hover:text-moss">Home v2</NavLink>
            <NavLink to="/home-3" className="hover:text-moss">Home v3</NavLink>
            <NavLink to="/gallery-2" className="hover:text-moss">Gallery v2</NavLink>
            <NavLink to="/gallery-3" className="hover:text-moss">Gallery v3</NavLink>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center gap-8 border-t border-mist/10 pt-12 text-[10px] tracking-[0.2em] uppercase text-dust">
          <div className="flex items-center gap-4">
             <div className="w-2 h-2 rounded-full bg-moss animate-pulse" />
             <span>Available for expeditions worldwide</span>
          </div>
          <div className="flex gap-12">
            <span>© 2026 NOMAD LENS</span>
            <span>Est. 2013</span>
          </div>
          <div>
            <span>GMT+1 14:24</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

import { motion } from 'motion/react';

const filmRoll = [
  { id: 1, seed: 'f1', loc: 'KYOTO' },
  { id: 2, seed: 'f2', loc: 'OSAKA' },
  { id: 3, seed: 'f3', loc: 'NARA' },
  { id: 4, seed: 'f4', loc: 'TOKYO' },
  { id: 5, seed: 'f5', loc: 'HAKONE' },
  { id: 6, seed: 'f6', loc: 'SAPPORO' },
];

export default function GalleryVariant2() {
  return (
    <div className="pt-32 min-h-screen bg-void flex flex-col justify-center overflow-hidden">
      <header className="px-6 md:px-12 mb-12">
        <h1 className="text-6xl font-bebas text-sand italic mix-blend-difference">FILM ROLL // 001</h1>
      </header>

      {/* FILM STRIP CONTAINER */}
      <div className="w-full relative py-12">
        {/* Sprocket Holes Top */}
        <div className="absolute top-0 left-0 w-full flex justify-around px-2 opacity-20 pointer-events-none">
          {Array(40).fill(0).map((_, i) => (
            <div key={i} className="w-6 h-8 border border-mist rounded-sm" />
          ))}
        </div>

        <div className="flex overflow-x-auto no-scrollbar gap-12 px-12 items-center">
          {filmRoll.map((img) => (
            <motion.div 
              key={img.id}
              className="flex-shrink-0 w-[80vw] md:w-[40vw] h-[60vh] bg-graphite relative group overflow-hidden border-x-[20px] border-void"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.6, ease: 'circOut' }}
            >
              <img 
                src={`https://picsum.photos/seed/roll-${img.seed}/1000/1000`} 
                alt={img.loc} 
                className="w-full h-full object-cover sepia-[0.3] contrast-125 brightness-90 group-hover:sepia-0 transition-all duration-1000"
                referrerPolicy="no-referrer"
              />
              <div className="absolute bottom-6 right-6 font-bebas text-4xl text-stroke opacity-10 group-hover:opacity-100 transition-opacity">
                {img.loc}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Sprocket Holes Bottom */}
        <div className="absolute bottom-0 left-0 w-full flex justify-around px-2 opacity-20 pointer-events-none">
          {Array(40).fill(0).map((_, i) => (
            <div key={i} className="w-6 h-8 border border-mist rounded-sm" />
          ))}
        </div>
      </div>

      <div className="mt-12 text-center">
        <span className="font-sans text-[10px] tracking-widest text-dust">DRAG TO EXPLORE THE NEGATIVES_</span>
      </div>
    </div>
  );
}

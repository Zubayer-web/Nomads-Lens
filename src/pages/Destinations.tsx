import { motion } from 'motion/react';

const destinations = [
  { name: 'Iceland', city: 'Reykjavík', year: '2025', count: 124, img: 'iceland' },
  { name: 'Japan', city: 'Kyoto', year: '2024', count: 86, img: 'kyoto' },
  { name: 'Morocco', city: 'Sahara', year: '2023', count: 52, img: 'desert' },
  { name: 'Norway', city: 'Tromsø', year: '2022', count: 91, img: 'norway' },
  { name: 'Brazil', city: 'Amazon', year: '2021', count: 45, img: 'jungle' },
];

export default function Destinations() {
  return (
    <div className="pt-32 min-h-screen">
      <header className="px-6 md:px-12 mb-24">
        <motion.h1 
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="text-8xl md:text-[12vw] leading-none mb-8"
        >
          THE MAP
        </motion.h1>
        <div className="flex gap-8 font-sans text-[10px] tracking-widest uppercase text-dust border-b border-mist/10 pb-4">
          <span className="text-moss">ALL</span> / <span>ASIA</span> / <span>EUROPE</span> / <span>AFRICA</span> / <span>AMERICAS</span> / <span>ARCTIC</span>
        </div>
      </header>

      <section className="flex flex-col w-full">
        {destinations.map((dest, i) => (
          <motion.div 
            key={dest.name}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 1 }}
            className={`w-full flex flex-col ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} border-b border-mist/10 group cursor-none`}
          >
            {/* Photo Section */}
            <div className="w-full md:w-3/5 h-[60vh] md:h-[80vh] overflow-hidden relative">
              <img 
                src={`https://picsum.photos/seed/${dest.img}/1600/1000`} 
                alt={dest.name} 
                className="w-full h-full object-cover split-tone group-hover:scale-105 transition-transform duration-[3s] ease-out"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-moss/0 group-hover:bg-moss/20 transition-colors duration-700" />
            </div>

            {/* Details Section */}
            <div className="w-full md:w-2/5 p-8 md:p-16 flex flex-col justify-center bg-void group-hover:bg-graphite transition-colors duration-500">
              <span className="font-bebas text-moss text-2xl mb-4 italic">0{i + 1}</span>
              <h2 className="text-7xl md:text-[8vw] leading-none mb-4 font-bebas group-hover:text-stroke transition-all duration-500">
                {dest.name}
              </h2>
              <div className="flex flex-col gap-2 font-sans text-xs tracking-widest uppercase opacity-60">
                <p>{dest.city} · {dest.year}</p>
                <p className="text-moss">{dest.count} PHOTOGRAPHS DOCUMENTED</p>
              </div>
              <div className="mt-12 h-[1px] w-0 group-hover:w-full bg-moss transition-all duration-700" />
            </div>
          </motion.div>
        ))}
      </section>

      <footer className="py-32 flex justify-center border-t border-mist/10">
        <button className="font-bebas text-3xl md:text-5xl hover:text-moss transition-colors">
          Explore The Full Archive →
        </button>
      </footer>
    </div>
  );
}

import { motion } from 'motion/react';
import { NavLink } from 'react-router-dom';

const entries = [
  { id: 1, title: 'The Silent Plains of Gobi', date: 'April 2026', read: '8 min', loc: 'MONGOLIA', img: 'plain', wide: true },
  { id: 2, title: 'Kyoto at 4AM: A Visual Essay', date: 'March 2026', read: '5 min', loc: 'JAPAN', img: 'kyoto', wide: false },
  { id: 3, title: 'Desert Light: Mastering Contrast', date: 'Feb 2026', read: '12 min', loc: 'MOROCCO', img: 'desert', wide: false },
  { id: 4, title: 'The Last Glaciers', date: 'Jan 2026', read: '15 min', loc: 'PATAGONIA', img: 'glacier', wide: true },
];

export default function Journal() {
  return (
    <div className="pt-32">
      <header className="px-6 md:px-12 mb-24 flex flex-col md:flex-row justify-between items-end gap-12">
        <div className="max-w-2xl">
          <motion.h1 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-8xl md:text-[10vw] leading-none mb-6"
          >
            DISPATCHES
          </motion.h1>
          <p className="font-serif italic text-3xl text-sand">From the Field · Notes & Essays</p>
        </div>
        
        <div className="flex gap-4 font-sans text-[10px] tracking-widest uppercase opacity-40">
           <span>GEAR</span> / <span>TIPS</span> / <span>VOICES</span> / <span>FILM</span>
        </div>
      </header>

      <section className="px-6 md:px-12 space-y-12 pb-32">
        <div className="grid grid-cols-1 md:grid-cols-10 gap-12">
          {entries.map((entry, idx) => (
            <motion.div 
              key={entry.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className={`flex flex-col group cursor-none ${entry.wide ? 'md:col-span-10' : idx % 3 === 1 ? 'md:col-span-6' : 'md:col-span-4'}`}
            >
              <NavLink to={`/journal/${entry.id}`} className="block relative h-[50vh] md:h-[70vh] overflow-hidden mb-6">
                 <img 
                  src={`https://picsum.photos/seed/${entry.img}/1600/1000`} 
                  alt={entry.title}
                  className="w-full h-full object-cover split-tone group-hover:scale-105 group-hover:saturate-150 transition-all duration-[2s]"
                  referrerPolicy="no-referrer"
                 />
                 <div className="absolute top-6 left-6 font-bebas text-moss text-xl tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">
                    READ STORY
                 </div>
              </NavLink>

              <div className="flex flex-col gap-2">
                <div className="flex justify-between items-center text-[10px] tracking-widest uppercase opacity-60">
                   <span>{entry.loc} · {entry.date}</span>
                   <span>{entry.read} READ</span>
                </div>
                <h2 className="text-4xl md:text-6xl font-serif italic text-mist group-hover:text-moss transition-colors">
                  {entry.title}
                </h2>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}

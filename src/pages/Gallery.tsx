import { motion } from 'motion/react';
import { useState } from 'react';

const mockPhotos = [
  { id: 1, seed: 'mountains', span: 'col-span-2 row-span-2', title: 'Eternal Peaks', loc: 'Himalayas' },
  { id: 2, seed: 'portrait', span: 'col-span-1 row-span-1', title: 'The Weaver', loc: 'Peru' },
  { id: 3, seed: 'coast', span: 'col-span-1 row-span-2', title: 'Shattered Tides', loc: 'Iceland' },
  { id: 4, seed: 'street', span: 'col-span-1 row-span-1', title: 'Mid-Day Blur', loc: 'Tokyo' },
  { id: 5, seed: 'wilderness', span: 'col-span-2 row-span-1', title: 'Quiet Pines', loc: 'Oregon' },
  { id: 6, seed: 'nomad', span: 'col-span-1 row-span-2', title: 'The Long Walk', loc: 'Gobi Desert' },
  { id: 7, seed: 'waterfall', span: 'col-span-1 row-span-1', title: 'Gravity', loc: 'Fiji' },
  { id: 8, seed: 'tundra', span: 'col-span-2 row-span-2', title: 'White Void', loc: 'Antarctica' },
];

export default function Gallery() {
  const [filter, setFilter] = useState('ALL');

  return (
    <div className="pt-32">
       <header className="px-6 md:px-12 mb-24 flex flex-col items-center">
        <motion.h1 
          className="text-[15vw] leading-none mb-8 text-stroke opacity-10 font-bebas"
          style={{ WebkitTextStroke: '1px var(--color-moss)' }}
        >
          THE ARCHIVE
        </motion.h1>
        
        <div className="flex flex-wrap justify-center gap-6 font-sans text-[10px] tracking-[0.3em] uppercase opacity-60">
          {['ALL', 'LANDSCAPE', 'PORTRAIT', 'STREET', 'WILDLIFE', 'AERIAL', 'MONOCHROME'].map(f => (
            <button 
              key={f}
              onClick={() => setFilter(f)}
              className={`hover:text-moss transition-colors ${filter === f ? 'text-moss' : ''}`}
            >
              {f}
            </button>
          ))}
        </div>
      </header>

      <section className="px-6 md:px-12 pb-32">
        <div className="grid grid-cols-2 md:grid-cols-4 auto-rows-[250px] md:auto-rows-[300px] gap-8 md:gap-12">
          {mockPhotos.map((photo) => (
            <motion.div 
              key={photo.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className={`relative overflow-hidden group ${photo.span}`}
            >
              <img 
                src={`https://picsum.photos/seed/${photo.seed}/1000/1000`} 
                alt={photo.title} 
                className="w-full h-full object-cover split-tone group-hover:scale-110 group-hover:sepia-0 group-hover:saturate-150 transition-all duration-[2s] ease-out"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-void/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-6">
                <span className="font-bebas text-moss text-2xl mb-1">{photo.title}</span>
                <span className="font-sans text-[10px] tracking-widest uppercase text-sand opacity-80">{photo.loc} · 2026</span>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}

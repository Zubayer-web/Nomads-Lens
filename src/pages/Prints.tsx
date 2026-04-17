import { motion } from 'motion/react';
import { useState } from 'react';

const prints = [
  { id: 1, title: 'MONOLITH', series: 'Arctic Norway', price: '$450', img: 'norway' },
  { id: 2, title: 'THE WEAVER', series: 'Peru Hinterlands', price: '$380', img: 'pottery' },
  { id: 3, title: 'DESERT VEILS', series: 'Sahara Sands', price: '$520', img: 'desert' },
  { id: 4, title: 'CITADEL', series: 'Machu Picchu', price: '$410', img: 'peru' },
  { id: 5, title: 'GLACIER EYE', series: 'Patagonia', price: '$580', img: 'mountain' },
];

export default function Prints() {
  const [filter, setFilter] = useState('ALL');

  return (
    <div className="pt-32 min-h-screen pb-32">
      <header className="px-6 md:px-12 mb-32 flex flex-col items-center">
        <motion.h1 
          className="text-[15vw] leading-none mb-8 font-bebas text-sand"
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 1, scale: 1 }}
        >
          THE COLLECTION
        </motion.h1>
        
        <div className="flex flex-wrap justify-center gap-8 font-sans text-[10px] tracking-[0.4em] uppercase opacity-40">
          {['ALL', 'LANDSCAPES', 'PORTRAITS', 'ABSTRACT', 'SERIES'].map(f => (
            <button key={f} onClick={() => setFilter(f)} className={`hover:text-moss transition-colors ${filter === f ? 'text-moss' : ''}`}>{f}</button>
          ))}
        </div>
      </header>

      <section className="flex flex-col">
        {prints.map((print, i) => (
          <motion.div 
            key={print.id}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className={`w-full flex flex-col ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} items-center gap-12 py-24 mb-12 px-6 md:px-12 group`}
          >
            <div className="w-full md:w-2/3 h-[70vh] relative overflow-hidden">
               <img 
                src={`https://picsum.photos/seed/${print.img}/1200/800`} 
                alt={print.title} 
                className="w-full h-full object-cover split-tone group-hover:scale-105 transition-transform duration-[3s]"
                referrerPolicy="no-referrer"
               />
               <div className="absolute inset-0 bg-void/10 group-hover:bg-void/0 transition-colors" />
            </div>

            <div className="w-full md:w-1/3 flex flex-col gap-6">
               <span className="font-bebas text-moss text-3xl italic">Limited Edition // 1:50</span>
               <h2 className="text-7xl font-bebas leading-none">{print.title}</h2>
               <div className="font-sans text-xs tracking-widest uppercase opacity-60">
                 <p className="text-sand">{print.series}</p>
                 <p className="mt-2">Museum-quality archival paper · Signed + Numbered</p>
               </div>
               <div className="flex items-center gap-12 mt-8">
                 <span className="text-4xl font-bebas text-sand">{print.price}</span>
                 <button className="font-sans text-[10px] tracking-widest uppercase border-b border-moss text-mist py-1 hover:text-moss transition-colors">
                    Add To Cart →
                 </button>
               </div>
            </div>
          </motion.div>
        ))}
      </section>

      <div className="mt-32 px-6 text-center">
         <p className="font-serif italic text-2xl text-sand opacity-60">Custom size enquiries welcome via the contact portal.</p>
      </div>
    </div>
  );
}

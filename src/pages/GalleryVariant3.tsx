import { motion } from 'motion/react';

const chapters = [
  { id: 1, name: 'CHAPTER I: THE ARCTIC VESTIGE', photos: ['c1', 'c2', 'c3'] },
  { id: 2, name: 'CHAPTER II: THE SIROCCO WHISPER', photos: ['c4', 'c5'] },
  { id: 3, name: 'CHAPTER III: THE MIST OF THE AGES', photos: ['c6', 'c7', 'c8'] },
];

export default function GalleryVariant3() {
  return (
    <div className="pt-32">
      {chapters.map((chapter) => (
        <section key={chapter.id} className="min-h-screen flex flex-col justify-center px-6 md:px-12 mb-32">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
            <h2 className="text-6xl md:text-[8vw] font-bebas leading-none tracking-tighter">
              {chapter.name}
            </h2>
            <span className="font-serif italic text-2xl text-sand">0{chapter.id} / 0{chapters.length}</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
            {chapter.photos.map((p, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className={`overflow-hidden relative ${i === 0 ? 'md:col-span-2 aspect-video' : 'aspect-square'}`}
              >
                <img 
                  src={`https://picsum.photos/seed/chapter-${chapter.id}-${i}/1200/800`} 
                  className="w-full h-full object-cover split-tone opacity-80 hover:opacity-100 hover:scale-105 transition-all duration-[2s]"
                  referrerPolicy="no-referrer"
                />
              </motion.div>
            ))}
          </div>
          
          <div className="mt-24 w-full h-[1px] bg-mist/10" />
        </section>
      ))}
      
      <div className="py-32 flex justify-center">
         <button className="font-bebas text-5xl hover:text-moss transition-colors">END OF VOLUME I</button>
      </div>
    </div>
  );
}

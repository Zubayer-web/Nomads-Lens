import { motion } from 'motion/react';
import { useParams, NavLink } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export default function JournalPost() {
  const { id } = useParams();

  return (
    <div className="bg-void min-h-screen">
      {/* Article Hero */}
      <section className="relative h-screen w-full flex items-end p-6 md:p-24 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src={`https://picsum.photos/seed/post-${id}/1920/1080`} 
            alt="Hero" 
            className="w-full h-full object-cover opacity-60 split-tone"
            referrerPolicy="no-referrer"
          />
        </div>
        
        <motion.div 
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1 }}
          className="relative z-10 w-full"
        >
          <div className="flex items-center gap-4 text-moss font-sans text-xs tracking-[0.3em] uppercase mb-8">
             <span>April 17, 2026</span>
             <span className="w-8 h-[1px] bg-moss/20" />
             <span>Patagonia, Argentina</span>
          </div>
          <h1 className="text-6xl md:text-[10vw] font-serif italic text-sand leading-none mb-12">
            The Silent Edge of <br /> The World.
          </h1>
          
          <div className="flex justify-between items-end border-t border-mist/10 pt-8">
             <NavLink to="/journal" className="flex items-center gap-4 font-sans text-[10px] tracking-widest uppercase opacity-40 hover:opacity-100 hover:text-moss transition-all">
                <ArrowLeft size={16} /> All Dispatches
             </NavLink>
             <span className="font-bebas text-5xl text-stroke opacity-20">01 / 01</span>
          </div>
        </motion.div>
      </section>

      {/* Article Content */}
      <article className="max-w-4xl mx-auto py-32 px-6">
        <div className="space-y-12">
          <p className="font-serif text-3xl leading-relaxed text-sand italic">
            <span className="float-left text-9xl font-bebas text-moss leading-[0.7] pr-6 pt-2">T</span>
            he light here behaves differently. It doesn't illuminate; it interrogates. Standing at the southern-most tip of the continent, the camera feels heavy, not with weight, but with the responsibility of silence. 
          </p>
          
          <p className="font-sans text-lg leading-loose text-mist/80 first-letter:">
            To document Patagonia is to accept that you will eventually fail. You can capture the scale, the turquoise veins of the Perito Moreno, or the jagged teeth of Fitz Roy, but you cannot capture the wind. That constant, violent pressure that reminds you that you are merely a guest on a very old, very indifferent theater.
          </p>

          <div className="py-24 w-screen relative -left-[50vw] ml-[50%] flex gap-8 px-6 md:px-0 scroll-x-auto no-scrollbar">
             <img src="https://picsum.photos/seed/sub1/1000/600" className="w-[80vw] md:w-[60vw] h-[60vh] object-cover split-tone flex-shrink-0" referrerPolicy="no-referrer" />
             <img src="https://picsum.photos/seed/sub2/1000/600" className="w-[80vw] md:w-[60vw] h-[60vh] object-cover split-tone flex-shrink-0" referrerPolicy="no-referrer" />
          </div>

          <blockquote className="w-screen relative -left-[50vw] ml-[50%] bg-graphite py-32 px-6 md:px-48 text-center">
             <p className="font-serif italic text-4xl md:text-6xl text-sand mb-8 leading-tight">
               "The lens is not a window. It is a filter of intent."
             </p>
             <cite className="font-sans text-[10px] tracking-[0.4em] uppercase opacity-40">— Field Notes, Day 14</cite>
          </blockquote>

          <p className="font-sans text-lg leading-loose text-mist/80">
            I spent three days waiting for the storm to break over the granite spires. In that time, I learned that the best shots aren't planned, they are negotiated. You exchange hours of freezing stillness for five minutes of electric gold. This is the trade we make as nomads.
          </p>

          <footer className="pt-24 border-t border-mist/10 mt-32">
             <div className="flex flex-col md:flex-row justify-between gap-12">
                <div className="flex gap-8">
                   <div className="w-24 h-24 bg-graphite flex-shrink-0">
                      <img src="https://picsum.photos/seed/avatar/200/200" className="w-full h-full object-cover split-tone opacity-80" referrerPolicy="no-referrer" />
                   </div>
                   <div>
                      <span className="font-sans text-[10px] tracking-widest text-moss uppercase mb-2 block">THE AUTHOR</span>
                      <p className="font-serif italic text-2xl text-sand">Nomad</p>
                      <p className="max-w-xs text-xs tracking-wide text-dust mt-2">Documenting the disappearing, the remote, and the unfiltered. Est. 2013.</p>
                   </div>
                </div>
                <NavLink to="/journal" className="group self-end flex items-center gap-6 font-bebas text-5xl md:text-8xl hover:text-moss transition-colors">
                  NEXT EXPEDTION →
                </NavLink>
             </div>
          </footer>
        </div>
      </article>
    </div>
  );
}

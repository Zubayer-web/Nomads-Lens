import { motion } from 'motion/react';
import { Send } from 'lucide-react';

export default function Contact() {
  return (
    <div className="min-h-screen pt-32 bg-void flex flex-col justify-between">
      <section className="px-6 md:px-12 max-w-6xl mx-auto w-full mb-32">
        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-6xl md:text-[10vw] font-serif italic text-sand mb-24 leading-none"
        >
          Let's go <br /> somewhere.
        </motion.h1>

        <form className="space-y-16 w-full">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
            <div className="flex flex-col gap-4 border-b border-mist/20 py-4 group focus-within:border-moss transition-colors">
              <label className="font-sans text-[10px] uppercase tracking-widest opacity-40 italic">Explorer Name</label>
              <input type="text" className="bg-transparent border-none outline-none text-2xl font-serif text-mist w-full" placeholder="_____________" />
            </div>
            
            <div className="flex flex-col gap-4 border-b border-mist/20 py-4 group focus-within:border-moss transition-colors">
              <label className="font-sans text-[10px] uppercase tracking-widest opacity-40 italic">Signal Address (Email)</label>
              <input type="email" className="bg-transparent border-none outline-none text-2xl font-serif text-mist w-full" placeholder="_____________" />
            </div>
          </div>

          <div className="flex flex-col gap-4 border-b border-mist/20 py-4 group focus-within:border-moss transition-colors">
            <label className="font-sans text-[10px] uppercase tracking-widest opacity-40 italic">The Mission Brief</label>
            <textarea className="bg-transparent border-none outline-none text-2xl font-serif text-mist w-full min-h-[100px] resize-none" placeholder="Tell me about the project..." />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
            <div className="flex flex-col gap-4 border-b border-mist/20 py-4 group focus-within:border-moss transition-colors">
              <label className="font-sans text-[10px] uppercase tracking-widest opacity-40 italic">Target Destination</label>
              <input type="text" className="bg-transparent border-none outline-none text-2xl font-serif text-mist w-full" placeholder="_____________" />
            </div>
            
            <div className="flex flex-col gap-4 border-b border-mist/20 py-4 group focus-within:border-moss transition-colors">
              <label className="font-sans text-[10px] uppercase tracking-widest opacity-40 italic">Temporal Timeline</label>
              <input type="text" className="bg-transparent border-none outline-none text-2xl font-serif text-mist w-full" placeholder="_____________" />
            </div>
          </div>

          <button className="flex items-center gap-6 font-bebas text-5xl md:text-8xl text-moss hover:text-mist transition-colors group">
            SEND THE SIGNAL <Send size={48} className="group-hover:translate-x-4 transition-transform duration-500" />
          </button>
        </form>
      </section>

      <footer className="bg-graphite py-16 px-6 md:px-12 flex flex-col md:flex-row justify-between items-center gap-8 text-[10px] tracking-widest uppercase opacity-40 border-t border-mist/10 mt-auto">
        <p>Usually responsive within 48 hours wherever signal is available.</p>
        <div className="flex gap-12">
          <span>Instagram</span>
          <span>WhatsApp</span>
          <span>Behance</span>
        </div>
      </footer>
    </div>
  );
}

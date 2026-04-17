import { motion } from 'motion/react';

export default function About() {
  return (
    <div className="pt-32">
      <section className="relative px-6 md:px-12 flex flex-col md:flex-row gap-12 items-center mb-32 h-[80vh]">
        <div className="absolute top-0 left-0 w-full h-full -z-10 flex items-center justify-center opacity-5">
           <span className="text-[30vw] font-bebas whitespace-nowrap">VISUAL STORYTELLER</span>
        </div>
        
        <div className="w-full md:w-1/2 h-full">
           <img 
            src="https://picsum.photos/seed/photographer/800/1200" 
            alt="The Photographer" 
            className="w-full h-full object-cover split-tone"
            referrerPolicy="no-referrer"
           />
        </div>

        <div className="w-full md:w-1/2 flex flex-col gap-6">
          <h1 className="text-8xl md:text-[10vw] leading-none mb-4">NOMAD</h1>
          <p className="font-serif italic text-3xl text-sand leading-tight">
            "I Arrive Before Dawn. <br /> Stay After Dusk. <br /> Never Stop Moving."
          </p>
          <div className="max-w-md font-sans text-sm tracking-wide text-dust space-y-4">
             <p> Born in the gray light of a coastal town, I found my voice in the silence of the high desert and the roar of the arctic winds. NOMAD LENS is the culmination of 12 years of restless wandering across 68 countries. </p>
             <p> This is not travel photography in the scenic sense. It is a visual dialogue with the soul of a place. A documentation of the disappearing, the remote, and the unfiltered. </p>
          </div>
        </div>
      </section>

      {/* EXPEDITION TIMELINE */}
      <section className="bg-void py-32 border-y border-mist/10">
        <div className="px-6 md:px-12 mb-16">
          <h2 className="text-6xl text-moss">TIMELINE</h2>
        </div>
        <div className="px-6 md:px-12 space-y-24">
          {[
            { year: '2013', desc: 'First solo expedition · Southeast Asia', meta: 'The journey begins with a film Leica and 40 rolls of Portra.' },
            { year: '2017', desc: 'Aurora Series · Iceland', meta: 'Selected by Nat Geo as the series of the year.' },
            { year: '2021', desc: 'Conservation Documentary · Amazon', meta: 'Documenting the frontline of environmental change.' },
            { year: '2025', desc: 'End of The World · Antarctica', meta: 'The most remote project attempt in history.' },
          ].map((item, idx) => (
            <motion.div 
              key={idx}
              initial={{ x: -100, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              className="flex gap-12 items-start"
            >
              <span className="text-6xl md:text-8xl font-bebas text-stroke">{item.year}</span>
              <div className="pt-4 md:pt-8">
                <h3 className="text-2xl font-serif italic text-sand mb-2">{item.desc}</h3>
                <p className="font-sans text-xs tracking-widest text-dust">{item.meta}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* GEAR SECTION */}
      <section className="py-32 px-6 md:px-12 bg-sand text-void">
        <div className="flex flex-col md:flex-row justify-between items-end mb-24">
           <h2 className="text-8xl md:text-[12vw] leading-none mb-0">THE GEAR</h2>
           <p className="font-sans text-xs tracking-[0.2em] opacity-60 max-w-xs text-right">Function over form. Reliability over specification. Built for the field.</p>
        </div>

        <div className="relative h-[60vh] flex items-center justify-center">
           {/* Conceptual gear layout illustration using text/icons */}
           <div className="grid grid-cols-2 md:grid-cols-4 gap-12 w-full text-center">
             <div className="group cursor-none">
                <span className="text-4xl md:text-6xl font-bebas group-hover:text-moss transition-colors">LEICA SL3</span>
                <p className="text-[10px] uppercase tracking-widest opacity-40">Primary Body</p>
             </div>
             <div className="group cursor-none">
                <span className="text-4xl md:text-6xl font-bebas group-hover:text-moss transition-colors">35MM LUX</span>
                <p className="text-[10px] uppercase tracking-widest opacity-40">Main Eye</p>
             </div>
             <div className="group cursor-none">
                <span className="text-4xl md:text-6xl font-bebas group-hover:text-moss transition-colors">90MM APO</span>
                <p className="text-[10px] uppercase tracking-widest opacity-40">Portrait Specialist</p>
             </div>
             <div className="group cursor-none">
                <span className="text-4xl md:text-6xl font-bebas group-hover:text-moss transition-colors">MAVIC 3P</span>
                <p className="text-[10px] uppercase tracking-widest opacity-40">Aerial Unit</p>
             </div>
           </div>
        </div>
      </section>
    </div>
  );
}

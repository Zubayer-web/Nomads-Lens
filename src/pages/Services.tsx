import { motion } from 'motion/react';
import { NavLink } from 'react-router-dom';

const services = [
  { 
    id: '01', 
    title: 'EXPEDITION PHOTOGRAPHY', 
    desc: 'Long-form documentary coverage in remote locations worldwide. Minimum 7 days.',
    ghost: 'REMOTE'
  },
  { 
    id: '02', 
    title: 'EDITORIAL & COMMERCIAL', 
    desc: 'Brands, magazines, and NGOs. Location scouting and narrative strategy included.',
    ghost: 'SIGNAL'
  },
  { 
    id: '03', 
    title: 'WORKSHOPS & MASTERCLASSES', 
    desc: 'Learn to shoot in the field. International locations, max 8 participants.',
    ghost: 'LEARN'
  },
  { 
    id: '04', 
    title: 'PRINT COLLECTION', 
    desc: 'Museum-quality limited edition fine art prints. Signed and numbered.',
    ghost: 'CRAFT'
  },
  { 
    id: '05', 
    title: 'LICENSING', 
    desc: 'Stock and exclusive rights for global publication and brand use.',
    ghost: 'RIGHTS'
  }
];

export default function Services() {
  return (
    <div className="pt-32">
      <header className="px-6 md:px-12 mb-32">
        <motion.h1 
          className="text-[15vw] leading-none text-stroke opacity-10 font-bebas mb-8"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 0.1, y: 0 }}
        >
          WHAT I DO
        </motion.h1>
      </header>

      <section className="flex flex-col w-full">
        {services.map((service) => (
          <div key={service.id} className="relative w-full border-b border-mist/10 py-16 md:py-24 px-6 md:px-12 group overflow-hidden">
             {/* Ghost Text Background */}
             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-5 transition-opacity duration-1000 z-0">
                <span className="text-[25vw] font-bebas leading-none select-none">{service.ghost}</span>
             </div>

             <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-end gap-12">
                <div className="flex gap-8 items-start">
                   <span className="font-bebas text-moss text-4xl italic">{service.id}</span>
                   <div className="max-w-xl">
                      <h2 className="text-5xl md:text-7xl font-bebas mb-6 leading-none group-hover:text-moss transition-colors">
                        {service.title}
                      </h2>
                      <p className="font-sans text-sm tracking-widest text-dust opacity-80">
                        {service.desc}
                      </p>
                   </div>
                </div>

                <NavLink to="/contact" className="font-bebas text-3xl hover:text-moss transition-colors border-b border-moss/0 hover:border-moss/100 pb-1">
                  Enquire →
                </NavLink>
             </div>

             {/* Animated moss line */}
             <div className="absolute left-0 bottom-0 top-0 w-0 md:group-hover:w-1 bg-moss transition-all duration-700" />
          </div>
        ))}
      </section>

      {/* Process Section */}
      <section className="py-32 px-6 md:px-12 bg-graphite flex flex-col items-center">
         <h2 className="text-bebas text-5xl mb-16 text-sand italic">The Workflow</h2>
         <div className="flex flex-col md:flex-row justify-between items-center w-full max-w-5xl gap-12 md:gap-4 relative">
            <div className="absolute top-1/2 left-0 w-full h-[1px] bg-mist/10 hidden md:block z-0" />
            {['BRIEF', 'SCOUT', 'SHOOT', 'EDIT', 'DELIVER'].map((step, i) => (
              <div key={step} className="relative z-10 flex flex-col items-center gap-4">
                 <div className="w-12 h-12 rounded-full bg-void border border-moss flex items-center justify-center font-bebas text-moss">
                    {i + 1}
                 </div>
                 <span className="font-sans text-[10px] tracking-widest uppercase text-sand">{step}</span>
              </div>
            ))}
         </div>
      </section>
    </div>
  );
}

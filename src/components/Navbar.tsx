import { motion } from 'motion/react';
import { NavLink } from 'react-router-dom';
import { useState } from 'react';
import { Menu, X } from 'lucide-react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Destinations', path: '/destinations' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'About', path: '/about' },
    { name: 'Journal', path: '/journal' },
    { name: 'Services', path: '/services' },
    { name: 'Prints', path: '/prints' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <nav className="fixed top-0 w-full z-[9000] flex justify-between items-center px-6 py-8 md:px-12 pointer-events-none">
      <NavLink 
        to="/" 
        className="font-bebas text-3xl md:text-4xl text-mist tracking-tighter mix-blend-difference pointer-events-auto"
      >
        NOMAD LENS
      </NavLink>

      {/* Central Compass Indicator */}
      <div className="absolute left-1/2 -translate-x-1/2 w-8 h-8 rounded-full border border-dust flex items-center justify-center text-[10px] text-moss font-sans pointer-events-none transition-transform hover:scale-125 duration-500">
        N
      </div>

      {/* Desktop Nav */}
      <div className="hidden md:flex gap-8 pointer-events-auto">
        {navLinks.map((link) => (
          <NavLink
            key={link.path}
            to={link.path}
            className={({ isActive }) => 
              `font-sans text-[11px] uppercase tracking-widest transition-colors mix-blend-difference hover:text-moss ${isActive ? 'text-moss border-b border-moss' : 'text-mist'}`
            }
          >
            {link.name}
          </NavLink>
        ))}
      </div>

      {/* Mobile Toggle */}
      <button 
        className="md:hidden text-mist pointer-events-auto mix-blend-difference"
        onClick={() => setIsOpen(true)}
      >
        <Menu size={24} />
      </button>

      {/* Mobile Menu Overlay */}
      <motion.div
        initial={false}
        animate={{ x: isOpen ? 0 : '100%' }}
        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
        className="fixed inset-0 bg-void z-[9500] flex flex-col items-center justify-center pointer-events-auto"
      >
        <button 
          className="absolute top-8 right-8 text-mist"
          onClick={() => setIsOpen(false)}
        >
          <X size={32} />
        </button>
        
        <div className="flex flex-col items-center gap-8">
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              onClick={() => setIsOpen(false)}
              className="font-bebas text-6xl text-mist hover:text-moss transition-colors"
            >
              {link.name}
            </NavLink>
          ))}
        </div>
      </motion.div>
    </nav>
  );
}

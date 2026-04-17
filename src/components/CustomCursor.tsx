import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'motion/react';

export default function CustomCursor() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);
  const [cursorText, setCursorText] = useState('EXPLORE · EXPLORE · ');

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const springConfig = { damping: 25, stiffness: 250 };
  const springX = useSpring(cursorX, springConfig);
  const springY = useSpring(cursorY, springConfig);

  useEffect(() => {
    const moveMouse = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      setMousePos({ x: e.clientX, y: e.clientY });
    };

    const handleHover = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const isInteractive = target.closest('a, button, [data-cursor-hover]');
      setIsHovering(!!isInteractive);
      
      const photoHover = target.closest('img, [data-photo-hover]');
      if (photoHover) {
        setCursorText('VIEW · VIEW · ');
      } else {
        setCursorText('EXPLORE · EXPLORE · ');
      }
    };

    window.addEventListener('mousemove', moveMouse);
    window.addEventListener('mouseover', handleHover);

    return () => {
      window.removeEventListener('mousemove', moveMouse);
      window.removeEventListener('mouseover', handleHover);
    };
  }, [cursorX, cursorY]);

  return (
    <>
      <motion.div
        className="fixed top-0 left-0 w-8 h-8 pointer-events-none z-[10000] flex items-center justify-center mix-blend-difference"
        style={{
          x: springX,
          y: springY,
          translateX: '-50%',
          translateY: '-50%',
        }}
      >
        <motion.div 
          className="relative w-24 h-24 flex items-center justify-center"
          animate={{ scale: isHovering ? 1.5 : 1 }}
        >
          {/* Rotating Text */}
          <motion.div
            className="absolute w-full h-full text-[10px] uppercase font-sans tracking-widest text-moss"
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: 8, ease: "linear" }}
          >
            <svg viewBox="0 0 100 100" className="w-full h-full overflow-visible">
              <path
                id="curve"
                d="M 50, 50 m -37, 0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0"
                fill="none"
              />
              <text className="fill-moss">
                <textPath xlinkHref="#curve">
                  {cursorText}
                </textPath>
              </text>
            </svg>
          </motion.div>
        </motion.div>
      </motion.div>
    </>
  );
}

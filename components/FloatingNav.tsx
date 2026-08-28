'use client';

import {
  MotionValue,
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from 'framer-motion';
import { useRef, useState, useEffect } from 'react';

const SCALE = 2.25;
const DISTANCE = 110;
const NUDGE = 40;
const SPRING = { mass: 0.1, stiffness: 170, damping: 12 };
const SECTIONS = ['About', 'Skills', 'Projects', 'Education', 'Contact'];

export default function FloatingNav() {
  const mouseLeft = useMotionValue(-Infinity);
  const mouseRight = useMotionValue(-Infinity);

  const left = useTransform(mouseLeft, [0, 40], [0, -40]);
  const right = useTransform(mouseRight, [0, 40], [0, -40]);

  const leftSpring = useSpring(left, SPRING);
  const rightSpring = useSpring(right, SPRING);

  const [activeSection, setActiveSection] = useState('');
  const [isLightBg, setIsLightBg] = useState(false);

  useEffect(() => {
    const observers: IntersectionObserver[] = [];
    SECTIONS.forEach((section) => {
      const el = document.querySelector(`#${section.toLowerCase()}`);
      if (!el) return;
      const observer = new IntersectionObserver(
        ([entry]) => { if (entry.isIntersecting) setActiveSection(section); },
        { threshold: 0.5 }
      );
      observer.observe(el);
      observers.push(observer);
    });

    const whiteSections = ['skills', 'education'];

    const handleScroll = () => {
      const viewportMiddle = window.innerHeight / 2;

      const isWhite = whiteSections.some((id) => {
        const el = document.querySelector(`#${id}`);
        if (!el) return false;
        const rect = el.getBoundingClientRect();
        return rect.top <= viewportMiddle && rect.bottom >= viewportMiddle;
      });

      setIsLightBg(isWhite);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // run once on mount

    return () => {
      observers.forEach((o) => o.disconnect());
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <motion.div
      onMouseMove={(e) => {
        const { left, right } = e.currentTarget.getBoundingClientRect();
        mouseLeft.set(e.clientX - left);
        mouseRight.set(right - e.clientX);
      }}
      onMouseLeave={() => {
        mouseLeft.set(-Infinity);
        mouseRight.set(-Infinity);
      }}
      style={{
        position: 'fixed',
        top: '1.5rem',
        right: '2rem',
        zIndex: 50,
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'flex-start',
        gap: '0.25rem',
        padding: '0.4rem 0.75rem',
      }}
    >
      <motion.div
        style={{
          position: 'absolute',
          insetBlock: 0,
          left: leftSpring,
          right: rightSpring,
          background: isLightBg
            ? 'rgba(0, 0, 0, 0.08)'
            : 'rgba(255, 255, 255, 0.08)',
          backdropFilter: 'blur(12px)',
          WebkitBackdropFilter: 'blur(12px)',
          border: isLightBg
            ? '1px solid rgba(0, 0, 0, 0.2)'
            : '1px solid rgba(255, 255, 255, 0.2)',
          borderRadius: '999px',
          zIndex: -1,
          transition: 'background 0.3s ease, border 0.3s ease',
        }}
      />
      {SECTIONS.map((section) => (
        <NavItem
          key={section}
          mouseLeft={mouseLeft}
          isActive={activeSection === section}
          isLightBg={isLightBg}
          onClick={() =>
            document.querySelector(`#${section.toLowerCase()}`)
              ?.scrollIntoView({ behavior: 'smooth' })
          }
        >
          {section}
        </NavItem>
      ))}
    </motion.div>
  );
}

function NavItem({
  mouseLeft,
  children,
  isActive,
  isLightBg,
  onClick,
}: {
  mouseLeft: MotionValue;
  children: string;
  isActive: boolean;
  isLightBg: boolean;
  onClick: () => void;
}) {
  const ref = useRef<HTMLButtonElement>(null);

  const distance = useTransform(() => {
    const bounds = ref.current
      ? { x: ref.current.offsetLeft, width: ref.current.offsetWidth }
      : { x: 0, width: 0 };
    return mouseLeft.get() - bounds.x - bounds.width / 2;
  });

  const scale = useTransform(
    distance,
    [-DISTANCE, 0, DISTANCE],
    [1, SCALE, 1]
  );

  const x = useTransform(() => {
    const d = distance.get();
    if (d === -Infinity) return 0;
    else if (d < -DISTANCE || d > DISTANCE) return Math.sign(d) * -1 * NUDGE;
    else return (-d / DISTANCE) * NUDGE * scale.get();
  });

  const scaleSpring = useSpring(scale, SPRING);
  const xSpring = useSpring(x, SPRING);

  return (
    <motion.button
      ref={ref}
      onClick={onClick}
      style={{
        x: xSpring,
        scale: scaleSpring,
        transformOrigin: 'top center',
        background: isActive
          ? isLightBg
            ? 'rgba(0, 0, 0, 0.1)'
            : 'rgba(255, 255, 255, 0.1)'
          : 'transparent',
        border: 'none',
        borderRadius: '999px',
        padding: '0.4rem 1rem',
        color: isLightBg
          ? isActive ? '#000000' : 'rgba(0, 0, 0, 0.65)'
          : isActive ? '#FFFFFF' : 'rgba(255, 255, 255, 0.65)',
        transition: 'color 0.3s ease, background 0.3s ease',
        fontFamily: 'Inter, sans-serif',
        fontSize: '0.8rem',
        fontWeight: 500,
        letterSpacing: '0.05em',
        whiteSpace: 'nowrap',
        cursor: 'pointer',
      }}
    >
      {children}
    </motion.button>
  );
}

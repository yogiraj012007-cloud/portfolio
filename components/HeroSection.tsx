"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

export default function HeroSection() {
  const [titleRevealed, setTitleRevealed] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setTitleRevealed(true), 800);
    return () => clearTimeout(timer);
  }, []);

  const subtitle = "Computer Science & Business Systems Student";
  const words = subtitle.split(" ");

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center z-10 pointer-events-none"
    >
      <div className="max-w-5xl mx-auto px-6 text-center pointer-events-auto">
        {/* Name */}
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-heading font-bold tracking-tight mb-6"
        >
          <motion.span
            className="gradient-text inline-block"
            animate={{ y: [0, -6, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          >
            Yogiraj
          </motion.span>
          <br />
          <motion.span
            className="gradient-text inline-block"
            animate={{ y: [0, -6, 0] }}
            transition={{
              duration: 6,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 0.5,
            }}
          >
            Kulkarni
          </motion.span>
        </motion.h1>

        {/* Typewriter Subtitle */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.5 }}
          className="text-base sm:text-lg md:text-xl text-text-secondary font-body max-w-2xl mx-auto mb-8 flex flex-wrap justify-center gap-x-1.5 gap-y-1"
          style={{ textShadow: "0 2px 15px rgba(0,0,0,0.7)" }}
        >
          {words.map((word, i) => (
            <motion.span
              key={i}
              initial={{ opacity: 0, y: 10 }}
              animate={titleRevealed ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.06, duration: 0.3, ease: "easeOut" }}
              className="inline-block"
            >
              {word}
            </motion.span>
          ))}
        </motion.p>

        {/* CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.6 }}
          className="flex items-center justify-center"
        >
          <a
            href="/resume.pdf"
            download="Yogiraj_Kulkarni_Resume.pdf"
            className="px-8 py-3.5 rounded-full bg-white text-bg-primary font-medium text-sm hover:shadow-lg hover:shadow-white/20 transition-all duration-300"
          >
            Download Resume
          </a>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 3, duration: 0.8 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-5 h-8 rounded-full border-2 border-text-secondary/30 flex items-start justify-center p-1"
          >
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-1 h-2 rounded-full bg-accent-blue"
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

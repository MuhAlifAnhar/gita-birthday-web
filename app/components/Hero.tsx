"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

interface HeroProps {
  onUnlock: () => void;
  isUnlocked: boolean;
}

export default function Hero({ onUnlock, isUnlocked }: HeroProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const particles = Array.from({ length: 40 });

  return (
    <section className="relative w-full h-screen flex flex-col items-center justify-center bg-black overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-[var(--color-port-mafia)] rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-40 h-40 bg-[var(--color-detective-blue)] rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
      </div>

      {/* Floating Particles (Rendered only on client to avoid hydration mismatch) */}
      {mounted && (
        <div className="absolute inset-0 pointer-events-none z-0">
          {particles.map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-white rounded-full"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                y: [0, -150],
                x: [0, (Math.random() - 0.5) * 50],
                opacity: [0, Math.random() * 0.5 + 0.3, 0],
                scale: [0, Math.random() + 0.5, 0],
              }}
              transition={{
                duration: Math.random() * 4 + 4,
                repeat: Infinity,
                ease: "linear",
                delay: Math.random() * 5,
              }}
            />
          ))}
        </div>
      )}

      {!isUnlocked ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="z-10 flex flex-col items-center gap-8 text-center px-4"
        >
          {/* Mysterious Detective/Mafia Text */}
          <div className="font-mono text-sm md:text-base flex flex-col gap-2 tracking-[0.2em] md:tracking-[0.3em]">
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.1, delay: 0.5 }}
              className="text-[var(--color-valo)]"
            >
              [ SYSTEM BREACH DETECTED ]
            </motion.span>
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.1, delay: 1.5 }}
              className="text-gray-400"
            >
              ACCESSING CLASSIFIED FILES...
            </motion.span>
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.1, delay: 2.5 }}
              className="text-gray-300"
            >
              TARGET: <span className="text-white font-bold">GITA</span>
            </motion.span>
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 3.5 }}
              className="text-gray-500 mt-2 lowercase italic tracking-widest"
            >
              Haii gitaa👋
            </motion.span>
          </div>

          <motion.button
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 4.5 }}
            onClick={onUnlock}
            className="mt-4 px-8 py-4 border border-red-900/50 bg-black/50 backdrop-blur-sm rounded-full text-white hover:bg-white hover:text-black transition-all duration-300 font-mono uppercase tracking-widest shadow-[0_0_15px_rgba(122,31,31,0.3)] hover:shadow-[0_0_30px_rgba(255,255,255,0.6)] cursor-pointer relative overflow-hidden group"
          >
            <span className="relative z-10">Press START to Play</span>
            <div className="absolute inset-0 bg-gradient-to-r from-[var(--color-port-mafia)] to-[var(--color-detective-blue)] opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
          </motion.button>
        </motion.div>
      ) : (
        <div className="z-10 text-center px-4 flex flex-col items-center">
          <motion.h1 
            initial={{ opacity: 0, y: 100 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            className="text-4xl md:text-6xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-200 via-white to-gray-400 mb-6 font-serif"
          >
            Happy 24th Birthday, <br className="hidden md:block" />
            <span className="text-white drop-shadow-[0_0_10px_rgba(255,255,255,0.3)]">Gitavidi Riza Angeline</span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 1 }}
            className="text-gray-400 text-lg md:text-xl font-light italic"
          >
            Scroll down to unfold the memories...
          </motion.p>

          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5, duration: 1 }}
            className="mt-12 animate-bounce flex justify-center"
          >
            <div className="w-1 h-12 bg-gradient-to-b from-gray-400 to-transparent rounded-full"></div>
          </motion.div>
        </div>
      )}
    </section>
  );
}

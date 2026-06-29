"use client";

import { motion, useInView, animate } from "framer-motion";
import { useEffect, useRef, useState } from "react";

export default function ValoStats() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [kdRatio, setKdRatio] = useState("0.00");
  const [winRate, setWinRate] = useState("0");

  useEffect(() => {
    if (isInView) {
      const controlsKd = animate(0, 9.99, {
        duration: 2,
        onUpdate(value) {
          setKdRatio(value.toFixed(2));
        }
      });
      const controlsWin = animate(0, 100, {
        duration: 2,
        onUpdate(value) {
          setWinRate(value.toFixed(0));
        }
      });

      return () => {
        controlsKd.stop();
        controlsWin.stop();
      };
    }
  }, [isInView]);

  return (
    <section className="relative w-full min-h-screen py-20 px-4 md:px-20 bg-zinc-900 flex flex-col items-center justify-center">
      <motion.div 
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <h2 className="text-3xl md:text-5xl font-bold text-white mb-4 uppercase tracking-widest font-mono">
          <span className="text-[var(--color-valo)]">MVP</span> of Real Life
        </h2>
        <p className="text-gray-400">You carry in Valorant, and you carry yourself through life.</p>
      </motion.div>

      <motion.div 
        ref={ref}
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="relative w-full max-w-4xl bg-[#0f1923] border border-gray-700 rounded-lg overflow-hidden flex flex-col md:flex-row shadow-[0_0_30px_rgba(255,70,85,0.2)]"
      >
        {/* Decorative corner accents typical in Valorant UI */}
        <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-[var(--color-valo)] m-2 z-10"></div>
        <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-[var(--color-valo)] m-2 z-10"></div>

        {/* Player Banner / Image */}
        <div className="w-full md:w-1/2 h-64 md:h-auto relative">
          <img src="/cloveValo/clove.jpg" alt="Clove Valorant" className="w-full h-full object-cover opacity-80" />
          <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[#0f1923] hidden md:block"></div>
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#0f1923] md:hidden"></div>
          
          <div className="absolute bottom-4 left-4 md:bottom-8 md:left-8">
            <h3 className="text-4xl font-bold text-white uppercase tracking-wider">Gita</h3>
            <p className="text-[var(--color-valo)] text-xl tracking-widest font-semibold uppercase">The Carry</p>
          </div>
        </div>

        {/* Stats */}
        <div className="w-full md:w-1/2 p-8 md:p-12 flex flex-col justify-center gap-8">
          
          <div className="flex justify-between items-end border-b border-gray-700 pb-4">
            <div>
              <p className="text-gray-400 text-sm uppercase tracking-wider mb-1">Current Rank</p>
              <p className="text-2xl text-white font-bold text-[var(--color-valo)]">Radiant <span className="text-white text-lg">(Immortal Friendship)</span></p>
            </div>
            <div className="w-12 h-12 rounded bg-[var(--color-valo)] opacity-80 flex items-center justify-center">
              <span className="text-white font-bold text-xl">R</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8">
            <div>
              <p className="text-gray-400 text-sm uppercase tracking-wider mb-1">Survival Rate</p>
              <p className="text-4xl text-white font-bold font-mono">{winRate}%</p>
            </div>
            <div>
              <p className="text-gray-400 text-sm uppercase tracking-wider mb-1">K/D Ratio</p>
              <p className="text-4xl text-white font-bold font-mono">{kdRatio}</p>
            </div>
          </div>

          <div className="bg-white/5 p-4 rounded border border-white/10 mt-4">
            <p className="text-gray-400 text-sm uppercase tracking-wider mb-2">Special Ability: <span className="text-white font-bold">Independent Woman</span></p>
            <p className="text-sm text-gray-300">
              "Mandiri tingkat dewa, survive di kosan Makassar sendirian, jago cosplay, cantik pula! No support needed, she is the entire team."
            </p>
          </div>

        </div>
      </motion.div>
    </section>
  );
}

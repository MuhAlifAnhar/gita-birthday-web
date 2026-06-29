"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function BsdSection() {
  const [activeQuote, setActiveQuote] = useState<"ranpo" | "chuuya" | null>(null);

  const ranpoQuotes = [
    "Even the greatest detective knows you've been working too hard. Take a break, you've earned it!",
    "Elementary! The deduction is simple: You are amazing, Gita.",
    "I don't need Ultra Deduction to see how far you've come!"
  ];

  const chuuyaQuotes = [
    "Hah? You think you can give up now? Don't make me laugh. You're stronger than this!",
    "Tch, fine. I'll admit you did a good job today. But don't let it go to your head!",
    "It's your birthday, idiot. You better celebrate properly, got it?"
  ];

  const [currentRanpoQuote, setCurrentRanpoQuote] = useState(ranpoQuotes[0]);
  const [currentChuuyaQuote, setCurrentChuuyaQuote] = useState(chuuyaQuotes[0]);

  const handleRanpoClick = () => {
    const random = ranpoQuotes[Math.floor(Math.random() * ranpoQuotes.length)];
    setCurrentRanpoQuote(random);
    setActiveQuote(activeQuote === "ranpo" ? null : "ranpo");
  };

  const handleChuuyaClick = () => {
    const random = chuuyaQuotes[Math.floor(Math.random() * chuuyaQuotes.length)];
    setCurrentChuuyaQuote(random);
    setActiveQuote(activeQuote === "chuuya" ? null : "chuuya");
  };

  return (
    <section className="relative w-full min-h-screen py-20 px-4 md:px-20 bg-gradient-to-b from-black to-zinc-900 flex flex-col items-center justify-center">
      <motion.div 
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <h2 className="text-3xl md:text-5xl font-serif text-white mb-4">The Anime Canvas</h2>
        <p className="text-gray-400 italic">Click on your favorite characters for a message...</p>
      </motion.div>

      <div className="flex flex-col md:flex-row items-center justify-center gap-10 md:gap-20 w-full max-w-5xl">
        {/* Ranpo Section */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="flex flex-col items-center relative w-full md:w-1/2"
        >
          <div 
            className="w-48 h-48 md:w-64 md:h-64 rounded-full overflow-hidden border-4 border-[var(--color-detective-blue)] shadow-[0_0_20px_var(--color-detective-blue)] cursor-pointer transition-transform hover:scale-105"
            onClick={handleRanpoClick}
          >
            <img src="/ranpo/ranpo.jpg" alt="Ranpo Edogawa" className="w-full h-full object-cover" />
          </div>
          <AnimatePresence>
            {activeQuote === "ranpo" && (
              <motion.div
                initial={{ opacity: 0, scale: 0.8, y: -20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.8, y: -20 }}
                className="absolute top-full mt-6 bg-[var(--color-detective-blue)] text-white p-4 rounded-xl rounded-tl-none shadow-lg max-w-xs text-center z-10"
              >
                <p className="font-serif italic">"{currentRanpoQuote}"</p>
                <div className="absolute -top-3 left-6 w-0 h-0 border-l-[10px] border-l-transparent border-b-[15px] border-b-[var(--color-detective-blue)] border-r-[10px] border-r-transparent"></div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Chuuya Section */}
        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="flex flex-col items-center relative w-full md:w-1/2"
        >
          <div 
            className="w-48 h-48 md:w-64 md:h-64 rounded-full overflow-hidden border-4 border-[var(--color-port-mafia)] shadow-[0_0_20px_var(--color-port-mafia)] cursor-pointer transition-transform hover:scale-105"
            onClick={handleChuuyaClick}
          >
            <img src="/chuuya/chuuya.jpg" alt="Chuuya Nakahara" className="w-full h-full object-cover" />
          </div>
          <AnimatePresence>
            {activeQuote === "chuuya" && (
              <motion.div
                initial={{ opacity: 0, scale: 0.8, y: -20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.8, y: -20 }}
                className="absolute top-full mt-6 bg-[var(--color-port-mafia)] text-white p-4 rounded-xl rounded-tr-none shadow-lg max-w-xs text-center z-10"
              >
                <p className="font-serif italic">"{currentChuuyaQuote}"</p>
                <div className="absolute -top-3 right-6 w-0 h-0 border-l-[10px] border-l-transparent border-b-[15px] border-b-[var(--color-port-mafia)] border-r-[10px] border-r-transparent"></div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}

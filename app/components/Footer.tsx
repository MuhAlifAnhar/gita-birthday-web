"use client";

import { motion } from "framer-motion";
import { Heart } from "lucide-react";

export default function Footer() {
  return (
    <footer className="relative w-full py-12 px-4 bg-black border-t border-gray-800/50 flex flex-col items-center justify-center overflow-hidden">
      {/* Decorative background glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-[1px] bg-gradient-to-r from-transparent via-[var(--color-port-mafia)] to-transparent opacity-50"></div>
      
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="flex flex-col items-center text-center gap-4 z-10 max-w-2xl"
      >
        <div className="bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-sm shadow-[0_0_15px_rgba(255,255,255,0.05)]">
          <p className="text-gray-300 font-light italic mb-2 text-sm md:text-base leading-relaxed">
            "P.S. Maaf banget yh telat ngucapinnya, telat dikit g ngaruh g sih? wkwk. Hope you have a wonderful year ahead" ✌️
          </p>
        </div>

        <div className="flex items-center gap-2 text-gray-400 text-sm mt-4">
          <span>Crafted with</span>
          <Heart size={14} className="text-red-500 animate-pulse fill-red-500" />
          <span>by</span>
          <a 
            href="https://instagram.com/itsalifanhar" 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex items-center gap-1 ml-1 text-white hover:text-[var(--color-valo)] transition-colors font-semibold group relative"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="group-hover:-translate-y-1 transition-transform">
              <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
              <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
            </svg>
            Muh. Alif Anhar
            <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-[var(--color-valo)] transition-all group-hover:w-full"></span>
          </a>
        </div>
      </motion.div>
    </footer>
  );
}

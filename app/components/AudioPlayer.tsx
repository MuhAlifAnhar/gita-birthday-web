"use client";

import { useState, useEffect, useRef } from "react";
import { Disc3, Pause } from "lucide-react";
import { motion } from "framer-motion";

interface AudioPlayerProps {
  isUnlocked: boolean;
}

export default function AudioPlayer({ isUnlocked }: AudioPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    // When unlocked, try to play
    if (isUnlocked && audioRef.current) {
      audioRef.current.volume = 0.5; // Set volume to 50%
      audioRef.current.play().then(() => {
        setIsPlaying(true);
      }).catch(err => {
        console.error("Autoplay prevented:", err);
      });
    }
  }, [isUnlocked]);

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  if (!isUnlocked) return null;

  return (
    <>
      <audio ref={audioRef} src="/backsound/backsound.mp3" loop />
      
      <motion.button
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5, delay: 1 }}
        onClick={togglePlay}
        className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-white/10 backdrop-blur-md border border-white/20 rounded-full flex items-center justify-center text-white shadow-lg hover:bg-white/20 transition-colors"
      >
        {isPlaying ? (
          <Disc3 size={28} className="animate-spin-slow" style={{ animationDuration: '3s' }} />
        ) : (
          <Pause size={28} />
        )}
      </motion.button>
    </>
  );
}

"use client";

import { useState } from "react";
import Hero from "./components/Hero";
import BsdSection from "./components/BsdSection";
import ValoStats from "./components/ValoStats";
import DiscordMockup from "./components/DiscordMockup";
import Footer from "./components/Footer";
import AudioPlayer from "./components/AudioPlayer";

export default function Home() {
  const [isUnlocked, setIsUnlocked] = useState(false);

  return (
    <main className="flex min-h-screen flex-col bg-black text-white selection:bg-white selection:text-black font-sans">
      <Hero isUnlocked={isUnlocked} onUnlock={() => setIsUnlocked(true)} />
      
      {isUnlocked && (
        <>
          <BsdSection />
          <ValoStats />
          <DiscordMockup />
          <Footer />
        </>
      )}

      <AudioPlayer isUnlocked={isUnlocked} />
    </main>
  );
}

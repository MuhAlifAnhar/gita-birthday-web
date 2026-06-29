"use client";

import { motion } from "framer-motion";
import { Hash, User, MessageCircle } from "lucide-react";

export default function DiscordMockup() {
  const messages = [
    {
      user: "The Gang",
      time: "Today at 12:00 AM",
      text: "Happy Birthday Gita!!! 🎂🎉",
      avatar: "bg-indigo-500",
    },
    {
      user: "Gita",
      time: "Today at 12:05 AM",
      text: "Aww thank you guys! 😭",
      avatar: "bg-[var(--color-valo)]",
    },
    {
      user: "System Message",
      time: "Today at 12:10 AM",
      text: "Sirkel boleh bubar, tapi chat kita ga pernah pudar. 2024 was wild, but we are always here for you. We know work and life can get tough, especially out there in Makassar alone, but you're doing great. Never forget that!",
      avatar: "bg-gray-500",
      system: true
    }
  ];

  return (
    <section className="relative w-full min-h-screen py-20 px-4 md:px-20 bg-[#2f3136] flex flex-col items-center justify-center font-sans">
      <motion.div 
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">Discord Nostalgia</h2>
        <p className="text-gray-400">Because 2024 memories are forever.</p>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="w-full max-w-4xl bg-[var(--color-discord)] rounded-lg shadow-2xl overflow-hidden flex h-[500px]"
      >
        {/* Sidebar */}
        <div className="w-16 md:w-60 bg-[#2f3136] flex-shrink-0 flex flex-col">
          {/* Server Header */}
          <div className="h-12 border-b border-[#202225] flex items-center px-4 shadow-sm hover:bg-[#34373c] cursor-pointer transition-colors hidden md:flex">
            <h3 className="text-white font-bold truncate">The 2024 Circle</h3>
          </div>
          
          {/* Channels */}
          <div className="flex-1 overflow-y-auto py-3 px-2 flex flex-col gap-1">
            <div className="flex items-center gap-2 px-2 py-1 bg-[#393c43] text-white rounded cursor-pointer">
              <Hash size={18} className="text-gray-400" />
              <span className="hidden md:block">general</span>
            </div>
            <div className="flex items-center gap-2 px-2 py-1 text-gray-400 hover:bg-[#34373c] hover:text-gray-300 rounded cursor-pointer">
              <Hash size={18} className="text-gray-400" />
              <span className="hidden md:block">valorant-party</span>
            </div>
            <div className="flex items-center gap-2 px-2 py-1 text-gray-400 hover:bg-[#34373c] hover:text-gray-300 rounded cursor-pointer">
              <Hash size={18} className="text-gray-400" />
              <span className="hidden md:block">venting-area</span>
            </div>
          </div>
          
          {/* User Area */}
          <div className="h-14 bg-[#292b2f] flex items-center px-2 gap-2 mt-auto">
            <div className="w-8 h-8 rounded-full bg-[var(--color-valo)] flex-shrink-0"></div>
            <div className="hidden md:flex flex-col">
              <span className="text-white text-sm font-semibold leading-tight">Gita</span>
              <span className="text-gray-400 text-xs leading-tight">#24thBday</span>
            </div>
          </div>
        </div>

        {/* Chat Area */}
        <div className="flex-1 flex flex-col min-w-0">
          {/* Channel Header */}
          <div className="h-12 border-b border-[#202225] flex items-center px-4 shadow-sm flex-shrink-0">
            <Hash size={24} className="text-gray-400 mr-2" />
            <h3 className="text-white font-bold">general</h3>
          </div>
          
          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 flex flex-col justify-end gap-6">
            {messages.map((msg, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.8 + 0.5 }}
                className="flex gap-4"
              >
                <div className={`w-10 h-10 rounded-full flex-shrink-0 mt-1 ${msg.avatar} flex items-center justify-center text-white`}>
                  {msg.system ? <MessageCircle size={20} /> : <User size={20} />}
                </div>
                <div>
                  <div className="flex items-baseline gap-2 mb-1">
                    <span className={`font-semibold ${msg.system ? "text-yellow-500" : "text-white"}`}>{msg.user}</span>
                    <span className="text-xs text-gray-400">{msg.time}</span>
                  </div>
                  <p className={`text-gray-300 ${msg.system ? "italic border-l-2 border-yellow-500 pl-3 py-1" : ""}`}>
                    {msg.text}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Input Area */}
          <div className="p-4 flex-shrink-0">
            <div className="bg-[#40444b] rounded-lg px-4 py-3 flex items-center gap-3">
              <div className="w-6 h-6 rounded-full bg-gray-500 flex items-center justify-center text-white text-xs">+</div>
              <p className="text-gray-400 text-sm">Message #general</p>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

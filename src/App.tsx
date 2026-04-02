/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { SnakeGame } from './components/SnakeGame';
import { MusicPlayer } from './components/MusicPlayer';
import { Terminal, Activity, Cpu } from 'lucide-react';

export default function App() {
  return (
    <div className="min-h-screen bg-black text-cyan overflow-hidden relative font-mono scanlines crt-flicker screen-tear">
      {/* Background Noise Overlay */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')] bg-repeat" />
      
      {/* Jarring Contrast Glows */}
      <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] bg-magenta/10 blur-[150px] rounded-full animate-pulse" />
      <div className="absolute bottom-[-20%] right-[-10%] w-[60%] h-[60%] bg-cyan/10 blur-[150px] rounded-full animate-pulse" />

      {/* Header: Cryptic & Machine-like */}
      <header className="relative z-10 p-4 flex justify-between items-center border-b-2 border-cyan/30 bg-black/80 backdrop-blur-md">
        <div className="flex items-center gap-4">
          <div className="p-1 bg-magenta animate-pulse">
            <Cpu size={20} className="text-black" />
          </div>
          <h1 className="text-2xl font-pixel glitch-text tracking-widest" data-text="NULL_VOX">
            NULL_VOX
          </h1>
        </div>
        <div className="hidden md:flex items-center gap-8 text-[10px] font-pixel text-magenta/70">
          <div className="flex items-center gap-2">
            <Activity size={12} />
            <span>SYS_STATUS: UNSTABLE</span>
          </div>
          <div className="flex items-center gap-2">
            <Terminal size={12} />
            <span>USER_ID: 0x7F_G7YM</span>
          </div>
        </div>
      </header>

      <main className="relative z-10 container mx-auto px-4 py-8 flex flex-col lg:flex-row items-center justify-center gap-16 min-h-[calc(100vh-80px)]">
        {/* Snake Game: Machine Interface */}
        <motion.section 
          initial={{ opacity: 0, scale: 0.9, rotate: -1 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 0.4, ease: "circOut" }}
          className="flex-1 flex justify-center w-full"
        >
          <div className="relative group">
            <div className="absolute -inset-1 bg-magenta/20 blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200" />
            <SnakeGame />
          </div>
        </motion.section>

        {/* Music Player: Audio Decryption */}
        <motion.section 
          initial={{ opacity: 0, scale: 0.9, rotate: 1 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 0.4, ease: "circOut", delay: 0.1 }}
          className="lg:w-auto w-full flex justify-center"
        >
          <div className="relative group">
            <div className="absolute -inset-1 bg-cyan/20 blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200" />
            <MusicPlayer />
          </div>
        </motion.section>
      </main>

      {/* Footer: Machine-like metadata */}
      <footer className="relative z-10 p-2 text-center text-[8px] text-cyan/40 font-pixel uppercase tracking-[0.4em] border-t border-cyan/10">
        [ SIGNAL_INTERRUPT ] [ 2026_CORE_DUMP ] [ ENCRYPTION_ACTIVE ]
      </footer>
    </div>
  );
}

import React, { useState, useEffect } from 'react';
import { Volume2, VolumeX, Check, Copy, Sun, Moon } from 'lucide-react';
import { sfx } from '../utils/sound';

interface NavbarProps {
  currentPath: string;
}

export default function Navbar({ currentPath }: NavbarProps) {
  const [sfxOn, setSfxOn] = useState(false);
  const [copied, setCopied] = useState(false);
  const [dark, setDark] = useState(false);

  useEffect(() => {
    setSfxOn(sfx.isEnabled());
    setDark(document.documentElement.classList.contains('dark'));
  }, []);

  const handleToggleTheme = () => {
    sfx.playClick(460);
    const nextDark = !dark;
    setDark(nextDark);
    document.documentElement.classList.toggle('dark', nextDark);
    localStorage.setItem('te-theme', nextDark ? 'dark' : 'light');
  };

  const handleToggleSfx = () => {
    setSfxOn(sfx.toggle());
  };

  const handleCopyEmail = () => {
    sfx.playClick(520);
    // Sostituisci con le due metà della tua vera email per evitare bot
    const user = 'nizare.elziani';
    const domain = 'gmail.com';
    navigator.clipboard.writeText(`${user}@${domain}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const isHome = currentPath === '/';
  const isArchive = currentPath.startsWith('/archive');

  return (
    <header className="mb-8 border-2 border-[#181818] bg-[#F7F7F5] p-3 sm:p-4 te-shadow">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <a
          href="/"
          onClick={() => sfx.playClick(400)}
          className="flex items-center gap-3 group"
        >
          <div className="w-4 h-4 bg-[#FF4F00] border border-[#181818] group-hover:rotate-90 transition-transform" />
          <div>
            <span className="font-mono text-xs text-[#6E6E6A] block leading-none">
              SYS.2026 // POLIMI-HPC
            </span>
            <span className="font-bold tracking-tight text-base sm:text-lg uppercase">
              NIZARE ELZIANI
            </span>
          </div>
        </a>

        <div className="flex items-center gap-2 sm:gap-3">
          <a
            href="/"
            onClick={() => sfx.playClick(380)}
            className={`font-mono text-xs sm:text-sm px-3 py-1.5 border border-[#181818] font-medium te-key ${
              isHome
                ? 'bg-[#181818] text-white'
                : 'bg-white text-[#181818] hover:bg-[#EAEAE6]'
            }`}
          >
            01.INDEX
          </a>

          <a
            href="/archive"
            onClick={() => sfx.playClick(380)}
            className={`font-mono text-xs sm:text-sm px-3 py-1.5 border border-[#181818] font-medium te-key ${
              isArchive
                ? 'bg-[#181818] text-white'
                : 'bg-white text-[#181818] hover:bg-[#EAEAE6]'
            }`}
          >
            02.ARCHIVE
          </a>

          <button
            onClick={handleToggleTheme}
            title="Cambia tema Chiaro / Scuro"
            className="p-1.5 sm:p-2 border border-[#181818] bg-white text-[#181818] hover:bg-[#EAEAE6] cursor-pointer te-key"
          >
            {dark ? <Sun size={14} className="text-[#FF5500]" /> : <Moon size={14} />}
          </button>

          <button
            onClick={handleToggleSfx}
            title="Attiva/Disattiva suoni meccanici"
            className={`font-mono text-xs px-2.5 py-1.5 border border-[#181818] flex items-center gap-1.5 cursor-pointer te-key ${
              sfxOn ? 'bg-[#181818] text-[#88FF88]' : 'bg-white text-[#6E6E6A]'
            }`}
          >
            {sfxOn ? <Volume2 size={14} /> : <VolumeX size={14} />}
            <span className="hidden sm:inline">SFX</span>
          </button>

          <button
            onClick={handleCopyEmail}
            className="font-mono text-xs sm:text-sm px-3 py-1.5 border border-[#181818] bg-[#FF4F00] text-white font-bold flex items-center gap-1.5 cursor-pointer te-key"
          >
            {copied ? <Check size={14} /> : <Copy size={14} />}
            <span>{copied ? 'COPIED' : 'EMAIL'}</span>
          </button>
        </div>
      </div>
    </header>
  );
}
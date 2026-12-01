import React, { useState, useEffect } from 'react';
import { Volume2, VolumeX, Check, Copy, Sun, Moon } from 'lucide-react';
import { sfx } from '../utils/sound';
import { TorxScrew, AudioJackIcon } from './HardwareIcons';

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

    const handleGlobalKeyPress = (e: PointerEvent) => {
      const target = e.target as HTMLElement | null;
      const keyEl = target?.closest('.te-key') as HTMLElement | null;
      if (!keyEl || keyEl.dataset.sfx === 'custom') return;
      sfx.playClick(420);
    };

    document.addEventListener('pointerdown', handleGlobalKeyPress);
    return () => document.removeEventListener('pointerdown', handleGlobalKeyPress);
  }, []);

  const handleToggleTheme = () => {
    const nextDark = !dark;
    sfx.playSwitch(nextDark);
    setDark(nextDark);
    document.documentElement.classList.toggle('dark', nextDark);
    localStorage.setItem('te-theme', nextDark ? 'dark' : 'light');
  };

  const handleToggleSfx = () => {
    setSfxOn(sfx.toggle());
  };

  const handleCopyEmail = () => {
    const user = 'nizare.elziani';
    const domain = 'gmail.com';
    navigator.clipboard.writeText(`${user}@${domain}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const isHome = currentPath === '/';
  const isArchive = currentPath.startsWith('/archive');

  return (
    <header className="relative mb-8 border-2 border-[#181818] bg-[#F7F7F5] px-4 py-3.5 sm:px-5 sm:py-4 te-shadow">
      {/* 4 Viti Torx agli angoli della scocca */}
      <TorxScrew className="absolute top-1.5 left-1.5" />
      <TorxScrew className="absolute top-1.5 right-1.5" />
      <TorxScrew className="absolute bottom-1.5 left-1.5" />
      <TorxScrew className="absolute bottom-1.5 right-1.5" />

      <div className="flex flex-wrap items-center justify-between gap-4 px-1.5">
        <a
          href="/"
          onPointerDown={() => sfx.playClick(400)}
          className="flex items-center gap-3 group"
        >
          <div className="w-4 h-4 bg-[#FF4F00] border border-[#181818] group-hover:rotate-90 transition-transform" />
          <div>
            <div className="flex items-center gap-2 leading-none">
              <span className="font-mono text-xs text-[#6E6E6A]">
                SYS.2026 // POLIMI-HPC
              </span>
              <AudioJackIcon />
            </div>
            <span className="font-bold tracking-tight text-base sm:text-lg uppercase">
              NIZARE ELZIANI
            </span>
          </div>
        </a>

        <div className="flex items-center gap-2 sm:gap-3">
          <a
            href="/"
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
            className={`font-mono text-xs sm:text-sm px-3 py-1.5 border border-[#181818] font-medium te-key ${
              isArchive
                ? 'bg-[#181818] text-white'
                : 'bg-white text-[#181818] hover:bg-[#EAEAE6]'
            }`}
          >
            02.ARCHIVE
          </a>

          {/* Interruttore Slider Meccanico Chiaro / Scuro */}
          <button
            type="button"
            role="switch"
            aria-checked={dark}
            data-sfx="custom"
            onClick={handleToggleTheme}
            title={dark ? 'Passa a tema Chiaro' : 'Passa a tema Scuro'}
            className="relative w-13 h-7.5 rounded-full border border-[#181818] bg-[#C7C9C3] dark:bg-[#141413] px-2 flex items-center justify-between cursor-pointer shadow-[inset_0_1px_3px_rgba(0,0,0,0.3)] transition-colors hover:border-[#FF4F00]"
          >
            <span className="w-1 h-1 rounded-full bg-[#181818]/35 dark:bg-white/25" />
            <span className="w-1 h-1 rounded-full bg-[#181818]/35 dark:bg-white/25" />

            <span
              className={`absolute top-0.5 left-0.5 w-6 h-6 rounded-full border border-[#181818] bg-[#ECEEEB] dark:bg-[#2A2A28] shadow-[1px_1px_0px_#181818] dark:shadow-[1px_1px_0px_#000000] transition-transform duration-150 ease-out flex items-center justify-center ${
                dark ? 'translate-x-[22px]' : 'translate-x-0'
              }`}
            >
              {dark ? (
                <Moon size={12} className="text-[#FF4F00]" />
              ) : (
                <Sun size={12} className="text-[#FF4F00]" />
              )}
            </span>
          </button>

          {/* Pulsante Rotondo Audio (Solo Icona) */}
          <button
            type="button"
            data-sfx="custom"
            onClick={handleToggleSfx}
            title="Attiva/Disattiva suoni meccanici"
            aria-label="Toggle audio"
            className={`relative w-8 h-8 rounded-full border border-[#181818] flex items-center justify-center cursor-pointer te-key ${
              sfxOn ? 'bg-[#181818] text-[#88FF88]' : 'bg-white text-[#6E6E6A]'
            }`}
          >
            {sfxOn ? <Volume2 size={14} /> : <VolumeX size={14} />}
          </button>

          <button
            type="button"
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
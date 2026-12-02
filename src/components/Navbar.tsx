import React, { useState, useEffect } from 'react';
import { Volume2, VolumeX, ArrowUpRight, Sun, Moon } from 'lucide-react';
import { sfx } from '../utils/sound';
import { TorxScrew, AudioJackIcon } from './HardwareIcons';
import { TRANSLATIONS, getStoredLang, type Lang } from '../i18n/translations';

interface NavbarProps {
  currentPath: string;
}

export default function Navbar({ currentPath }: NavbarProps) {
  const [sfxOn, setSfxOn] = useState(false);
  const [dark, setDark] = useState(false);
  const [lang, setLang] = useState<Lang>('en');
  const [knobTurns, setKnobTurns] = useState(0);

  useEffect(() => {
    setSfxOn(sfx.isEnabled());
    setDark(document.documentElement.classList.contains('dark'));
    const initialLang = getStoredLang();
    setLang(initialLang);
    setKnobTurns(initialLang === 'it' ? 1 : 0);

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

  const handleRotateLang = () => {
    const nextLang: Lang = lang === 'en' ? 'it' : 'en';
    sfx.playKnobRotate(nextLang === 'it');
    setLang(nextLang);
    setKnobTurns((prev) => prev + 1);
    localStorage.setItem('te-lang', nextLang);
    document.documentElement.lang = nextLang;
    document.documentElement.dataset.lang = nextLang;
    window.dispatchEvent(new CustomEvent('te-lang-change', { detail: { lang: nextLang } }));
  };

  const handleToggleSfx = () => {
    setSfxOn(sfx.toggle());
  };

  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const cleanPath = currentPath.replace(/\/$/, '') || '/';
  const isHome = cleanPath === (base || '/');
  const isArchive = cleanPath === `${base}/archive`;
  const t = TRANSLATIONS[lang].nav;

  return (
    <header className="relative mb-8 border-2 border-[#181818] bg-[#F7F7F5] px-4 py-3.5 sm:px-5 sm:py-4 te-shadow">
      {/* 4 Viti Torx agli angoli della scocca */}
      <TorxScrew className="absolute top-1.5 left-1.5" />
      <TorxScrew className="absolute top-1.5 right-1.5" />
      <TorxScrew className="absolute bottom-1.5 left-1.5" />
      <TorxScrew className="absolute bottom-1.5 right-1.5" />

      <div className="flex flex-wrap items-center justify-between gap-4 px-1.5">
        <a
          href={import.meta.env.BASE_URL}
          onPointerDown={() => sfx.playClick(400)}
          className="flex items-center gap-3.5 group"
        >
          {/* Logo Hardware TE: Base quadrata Signal Orange con ombra fisica + Manopola OP-1 */}
          <div
            className="relative w-8 h-8 shrink-0 flex items-center justify-center select-none"
            aria-hidden="true"
          >
            {/* Ombra proiettata fisicamente sul piano */}
            <span className="absolute inset-0 translate-x-[2.5px] translate-y-[2.5px] bg-[#181818] dark:bg-[#060607] transition-transform duration-[1100ms] ease-[cubic-bezier(0.33,1,0.68,1)] group-hover:rotate-[315deg]" />

            {/* Base quadrata arancione (si ferma a rombo: 315°) */}
            <span className="absolute inset-0 bg-[#FF4F00] border-[1.5px] border-[#181818] transition-transform duration-[1100ms] ease-[cubic-bezier(0.33,1,0.68,1)] group-hover:rotate-[315deg]" />

            {/* Manopola rotativa nera (1 giro completo antiorario: da 45° a -315°) */}
            <span className="relative w-5 h-5 rounded-full bg-[#181818] border border-[#ECEEEB]/45 flex items-center justify-center rotate-[45deg] transition-transform duration-[1100ms] ease-[cubic-bezier(0.33,1,0.68,1)] group-hover:-rotate-[450deg]">
              {/* Trattino arrotondato bianco OP-1 Field */}
              <span className="absolute top-[1.5px] left-1/2 -translate-x-1/2 w-[2.5px] h-[5px] rounded-full bg-[#FFFFFF]" />

              {/* Incavo centrale cilindrico */}
              <span className="w-2.5 h-2.5 rounded-full bg-[#26282B] border border-white/15 shadow-[inset_0_1px_2px_rgba(0,0,0,0.85)]" />
            </span>
          </div>

          <div>
            <div className="flex items-center gap-2 leading-none">
              <span className="font-mono text-xs text-[#6E6E6A]">
                SYS.2026 // POLIMI-HPC
              </span>
              <AudioJackIcon />
            </div>
            <span className="font-bold tracking-tight text-base sm:text-lg uppercase">
              NIZARE EL ZIANI
            </span>
          </div>
        </a>

        <div className="flex flex-wrap items-center gap-2 sm:gap-3">
          <a
            href={import.meta.env.BASE_URL}
            aria-current={isHome ? 'page' : undefined}
            className={`font-mono text-xs sm:text-sm px-3 py-1.5 border font-bold te-key inline-flex items-center gap-2 ${
              isHome
                ? 'te-key-active bg-[#181818] text-white border-[#FF4F00]'
                : 'bg-white text-[#181818] border-[#181818] hover:bg-[#EAEAE6]'
            }`}
          >
            <span
              aria-hidden="true"
              className={`w-1.5 h-1.5 rounded-full transition-colors ${
                isHome
                  ? 'bg-[#FF4F00] shadow-[0_0_5px_#FF4F00]'
                  : 'bg-[#181818]/25 dark:bg-white/25'
              }`}
            />
            <span>01.INDEX</span>
          </a>

          <a
            href={`${import.meta.env.BASE_URL}archive`}
            aria-current={isArchive ? 'page' : undefined}
            className={`font-mono text-xs sm:text-sm px-3 py-1.5 border font-bold te-key inline-flex items-center gap-2 ${
              isArchive
                ? 'te-key-active bg-[#181818] text-white border-[#FF4F00]'
                : 'bg-white text-[#181818] border-[#181818] hover:bg-[#EAEAE6]'
            }`}
          >
            <span
              aria-hidden="true"
              className={`w-1.5 h-1.5 rounded-full transition-colors ${
                isArchive
                  ? 'bg-[#FF4F00] shadow-[0_0_5px_#FF4F00]'
                  : 'bg-[#181818]/25 dark:bg-white/25'
              }`}
            />
            <span>02.ARCHIVE</span>
          </a>

          {/* Push-Encoder Rotativo per Lingua (EN / IT) */}
          <button
            type="button"
            data-sfx="custom"
            onPointerDown={() => sfx.playKnobPress()}
            onClick={handleRotateLang}
            title={t.langSwitch}
            aria-label={`${t.langSwitch} (${lang.toUpperCase()})`}
            className="group relative w-8 h-8 rounded-full border border-[#181818] bg-[#ECEEEB] dark:bg-[#2A2A28] shadow-[1px_1px_0px_#181818] dark:shadow-[1px_1px_0px_#000000] active:translate-x-[1px] active:translate-y-[1px] active:scale-[0.94] active:shadow-none flex items-center justify-center cursor-pointer transition-[transform,border-color] duration-75 hover:border-[#FF4F00]"
          >
            <span
              style={{ transform: `rotate(${knobTurns * 180}deg)` }}
              className="absolute inset-0 rounded-full transition-transform duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] pointer-events-none"
            >
              <span className="absolute top-0.5 left-1/2 -translate-x-1/2 w-1 h-1.5 rounded-full bg-[#FF4F00]" />
              <span className="absolute bottom-0.5 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-[#181818]/30 dark:bg-white/30" />
            </span>

            <span className="w-5 h-5 rounded-full border border-[#181818]/25 dark:border-white/15 flex items-center justify-center">
              <span
                key={lang}
                className="font-mono text-[9px] font-bold tracking-tighter text-[#181818] dark:text-[#F5F5F3] leading-none animate-[spin_0.22s_ease-out]"
              >
                {lang.toUpperCase()}
              </span>
            </span>
          </button>

          {/* Interruttore Slider Meccanico Chiaro / Scuro */}
          <button
            type="button"
            role="switch"
            aria-checked={dark}
            data-sfx="custom"
            onClick={handleToggleTheme}
            title={dark ? t.themeToLight : t.themeToDark}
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
            title={t.toggleAudio}
            aria-label={t.toggleAudio}
            className={`relative w-8 h-8 rounded-full border border-[#181818] flex items-center justify-center cursor-pointer te-key ${
              sfxOn ? 'bg-[#181818] text-[#88FF88]' : 'bg-white text-[#6E6E6A]'
            }`}
          >
            {sfxOn ? <Volume2 size={14} /> : <VolumeX size={14} />}
          </button>

          {/* CTA LinkedIn (nessun dato sensibile esposto) */}
          <a
            href="https://www.linkedin.com/in/nizare-el-ziani/"
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-xs sm:text-sm px-3 py-1.5 border border-[#181818] bg-[#FF4F00] text-white font-bold flex items-center gap-1 cursor-pointer te-key"
          >
            <span>{t.contact}</span>
            <ArrowUpRight size={14} />
          </a>
        </div>
      </div>
    </header>
  );
}
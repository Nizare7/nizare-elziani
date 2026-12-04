import React, { useState, useEffect, useRef } from 'react';
import { Volume2, VolumeX, ArrowUpRight, Sun, Moon, BookOpen } from 'lucide-react';
import { sfx } from '../utils/sound';
import { TorxScrew, AudioJackIcon } from './HardwareIcons';
import { TRANSLATIONS, getStoredLang, toSga, type Lang } from '../i18n/translations';

interface NavbarProps {
  currentPath: string;
}

const EASTER_EGG_CLICKS = 7;
const EASTER_EGG_TIMEOUT_MS = 5000;
const ENCHANT_COOLDOWN_MS = 3200;

const ENDER_SHADES = ['#A855F7', '#C084FC', '#9333EA', '#E879F9', '#7E22CE'];

// 32 particelle Ender pixelate attorno al push-encoder
const BUTTON_PARTICLES = Array.from({ length: 32 }, (_, i) => {
  const angle = (i / 32) * Math.PI * 2;
  const dist = 18 + (i % 4) * 6;
  return {
    dx: Math.round(Math.cos(angle) * dist),
    dy: Math.round(Math.sin(angle) * dist),
    size: 2.5 + (i % 3) * 0.8,
    delay: (i % 8) * 45,
    shade: ENDER_SHADES[i % ENDER_SHADES.length],
  };
});

// 80 particelle Ender distribuite su tutto lo schermo
const SCREEN_PARTICLES = Array.from({ length: 80 }, (_, i) => ({
  left: `${((i * 37 + 7) % 96) + 2}%`,
  top: `${((i * 53 + 11) % 92) + 4}%`,
  size: 4 + (i % 5),
  delay: (i % 12) * 45,
  shade: ENDER_SHADES[i % ENDER_SHADES.length],
}));

export default function Navbar({ currentPath }: NavbarProps) {
  const [sfxOn, setSfxOn] = useState(false);
  const [dark, setDark] = useState(false);
  const [lang, setLang] = useState<Lang>('en');
  const [knobAngle, setKnobAngle] = useState(0);

  const [enchantPhase, setEnchantPhase] = useState<'idle' | 'teleporting' | 'settled'>('idle');
  const [isCooldown, setIsCooldown] = useState(false);

  const clickStreakRef = useRef(0);
  const resetTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const cooldownTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const phaseTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const baseLangBeforeEggRef = useRef<'en' | 'it'>('en');

  useEffect(() => {
    setSfxOn(sfx.isEnabled());
    setDark(document.documentElement.classList.contains('dark'));
    const initialLang = getStoredLang();
    setLang(initialLang);
    setKnobAngle(initialLang === 'it' ? 180 : initialLang === 'sga' ? 90 : 0);
    
    const handleGlobalKeyPress = (e: PointerEvent) => {
      const target = e.target as HTMLElement | null;
      const keyEl = target?.closest('.te-key') as HTMLElement | null;
      if (!keyEl || keyEl.dataset.sfx === 'custom') return;
      sfx.playClick(420);
    };

    document.addEventListener('pointerdown', handleGlobalKeyPress);
    return () => {
      document.removeEventListener('pointerdown', handleGlobalKeyPress);
      if (resetTimerRef.current) clearTimeout(resetTimerRef.current);
      if (cooldownTimerRef.current) clearTimeout(cooldownTimerRef.current);
      if (phaseTimerRef.current) clearTimeout(phaseTimerRef.current);
    };
  }, []);

  const handleToggleTheme = () => {
    const nextDark = !dark;
    sfx.playSwitch(nextDark);
    setDark(nextDark);
    document.documentElement.classList.toggle('dark', nextDark);
    localStorage.setItem('te-theme', nextDark ? 'dark' : 'light');
  };

  const broadcastLang = (nextLang: Lang) => {
    setLang(nextLang);
    localStorage.setItem('te-lang', nextLang);
    document.documentElement.lang = nextLang === 'sga' ? 'en' : nextLang;
    document.documentElement.dataset.lang = nextLang;
    window.dispatchEvent(new CustomEvent('te-lang-change', { detail: { lang: nextLang } }));
  };

  const handleRotateLang = () => {
    if (isCooldown) return;

    if (resetTimerRef.current) {
      clearTimeout(resetTimerRef.current);
      resetTimerRef.current = null;
    }

    if (lang === 'sga') {
      clickStreakRef.current = 0;
      setEnchantPhase('idle');
      const restoredLang: 'en' | 'it' = baseLangBeforeEggRef.current === 'en' ? 'it' : 'en';
      sfx.playKnobRotate(restoredLang === 'it');
      setKnobAngle((prev) => prev + 90);
      broadcastLang(restoredLang);
      return;
    }

    const nextStreak = clickStreakRef.current + 1;
    clickStreakRef.current = nextStreak;

    if (nextStreak >= EASTER_EGG_CLICKS) {
      clickStreakRef.current = 0;
      baseLangBeforeEggRef.current = lang;
      sfx.playEndermanTeleport();

      setKnobAngle((prev) => {
        const mod = ((prev % 360) + 360) % 360;
        const delta = mod === 0 ? 90 : 270;
        return prev + delta;
      });

      broadcastLang('sga');
      setIsCooldown(true);
      setEnchantPhase('teleporting');

      document.documentElement.classList.add('te-teleport-lock');
      setTimeout(() => {
        document.documentElement.classList.remove('te-teleport-lock');
      }, 650);

      phaseTimerRef.current = setTimeout(() => {
        setEnchantPhase('settled');
      }, 1100);

      cooldownTimerRef.current = setTimeout(() => {
        setIsCooldown(false);
      }, ENCHANT_COOLDOWN_MS);

      return;
    }

    resetTimerRef.current = setTimeout(() => {
      clickStreakRef.current = 0;
    }, EASTER_EGG_TIMEOUT_MS);

    const nextLang: 'en' | 'it' = lang === 'en' ? 'it' : 'en';
    sfx.playKnobRotate(nextLang === 'it');
    setKnobAngle((prev) => prev + 180);
    broadcastLang(nextLang);
  };

  const handleToggleSfx = () => {
    setSfxOn(sfx.toggle());
  };

  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const cleanPath = currentPath.replace(/\/$/, '') || '/';
  const isHome = cleanPath === (base || '/');
  const isArchive = cleanPath === `${base}/archive`;
  const t = TRANSLATIONS[lang].nav;

  const isEnchanted = lang === 'sga';
  const isPurplePhase = isEnchanted && enchantPhase === 'teleporting';
  const activeAccentHex = isPurplePhase ? '#A855F7' : '#88FF88';

  return (
    <>
      <style>{`
        @keyframes enderFloat {
          0% {
            opacity: 0;
            transform: translate(0px, 0px) scale(0.4);
          }
          20% {
            opacity: 1;
            transform: translate(calc(var(--dx) * 0.45), calc(var(--dy) * 0.45)) scale(1.15);
          }
          75% {
            opacity: 0.9;
            transform: translate(var(--dx), var(--dy)) scale(0.95);
          }
          100% {
            opacity: 0;
            transform: translate(calc(var(--dx) * 1.25), calc(var(--dy) * 1.25 - 6px)) scale(0.2);
          }
        }
        @keyframes enderScreenDrift {
          0% {
            opacity: 0;
            transform: translateY(12px) scale(0.4);
          }
          18% {
            opacity: 0.95;
            transform: translateY(0px) scale(1);
          }
          75% {
            opacity: 0.7;
            transform: translateY(-20px) scale(0.9);
          }
          100% {
            opacity: 0;
            transform: translateY(-36px) scale(0.2);
          }
        }
      `}</style>

      {/* Particelle Ender nel viewport (sempre viola Ender) */}
      {isEnchanted && isCooldown && (
        <div
          aria-hidden="true"
          className="fixed inset-0 z-40 pointer-events-none overflow-hidden"
        >
          {SCREEN_PARTICLES.map((p, idx) => (
            <span
              key={idx}
              style={{
                left: p.left,
                top: p.top,
                width: `${p.size}px`,
                height: `${p.size}px`,
                backgroundColor: p.shade,
                boxShadow: `0 0 8px ${p.shade}`,
                animation: `enderScreenDrift 2600ms cubic-bezier(0.22, 1, 0.36, 1) ${p.delay}ms forwards`,
              }}
              className="absolute block opacity-0"
            />
          ))}
        </div>
      )}

      <header className="relative mb-8 border-2 border-[#181818] bg-[#F7F7F5] px-4 py-3.5 sm:px-5 sm:py-4 te-shadow">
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
            <div
              className="relative w-8 h-8 shrink-0 flex items-center justify-center select-none"
              aria-hidden="true"
            >
              <span className="absolute inset-0 translate-x-[2.5px] translate-y-[2.5px] bg-[#181818] dark:bg-[#060607] transition-transform duration-[1100ms] ease-[cubic-bezier(0.33,1,0.68,1)] group-hover:rotate-[315deg]" />
              <span className="absolute inset-0 bg-[#FF4F00] border-[1.5px] border-[#181818] transition-transform duration-[1100ms] ease-[cubic-bezier(0.33,1,0.68,1)] group-hover:rotate-[315deg]" />
              <span className="relative w-5 h-5 rounded-full bg-[#181818] border border-[#ECEEEB]/45 flex items-center justify-center rotate-[45deg] transition-transform duration-[1100ms] ease-[cubic-bezier(0.33,1,0.68,1)] group-hover:-rotate-[450deg]">
                <span className="absolute top-[1.5px] left-1/2 -translate-x-1/2 w-[2.5px] h-[5px] rounded-full bg-[#FFFFFF]" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#26282B] border border-white/15 shadow-[inset_0_1px_2px_rgba(0,0,0,0.85)]" />
              </span>
            </div>

            <div>
              <div className="flex items-center gap-2 leading-none">
                <span className="font-mono text-xs text-[#6E6E6A]">
                  {isEnchanted ? toSga('SYS.2026 // POLIMI-HPC') : 'SYS.2026 // POLIMI-HPC'}
                </span>
                <AudioJackIcon />
              </div>
              <span
                data-no-sga="true"
                className={`font-bold tracking-tight text-base sm:text-lg ${
                  isEnchanted ? 'normal-case' : 'uppercase'
                }`}
              >
                {isEnchanted ? 'FapponeZ' : 'NIZARE EL ZIANI'}
              </span>

              {isEnchanted && (
                <div className="flex items-center gap-1.5 mt-1" aria-hidden="true">
                  <span
                    data-no-sga="true"
                    className="font-mono text-[10px] font-bold leading-none text-[#16A34A] dark:text-[#88FF88]"
                  >
                    LVL 30
                  </span>
                  <div className="w-24 h-2 bg-[#1A211A] border border-[#181818] p-[1px] flex gap-[1px]">
                    <span className="h-full flex-1 bg-[#88FF88]" />
                    <span className="h-full flex-1 bg-[#88FF88]" />
                    <span className="h-full flex-1 bg-[#88FF88]" />
                    <span className="h-full flex-1 bg-[#88FF88]" />
                    <span className="h-full flex-1 bg-[#88FF88]/25" />
                  </div>
                </div>
              )}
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
              <span>{isEnchanted ? toSga('01.INDEX') : '01.INDEX'}</span>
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
              <span>{isEnchanted ? toSga('02.ARCHIVE') : '02.ARCHIVE'}</span>
            </a>

            {/* Wrapper Encoder + Alone Viola Separato + 20 Particelle */}
            <div className="relative flex items-center justify-center">
              {/* Alone viola disaccoppiato dall'ombra fisica del bottone */}
              {isEnchanted && (
                <span
                  aria-hidden="true"
                  style={{
                    boxShadow: isPurplePhase
                      ? '0 0 12px 2px rgba(168, 85, 247, 0.7)'
                      : '0 0 0px 0px rgba(136, 255, 136, 0)',
                    transition: 'box-shadow 1600ms ease',
                  }}
                  className="absolute inset-0 rounded-full pointer-events-none"
                />
              )}

              {isEnchanted && isCooldown && (
                <div
                  aria-hidden="true"
                  className="absolute inset-0 pointer-events-none flex items-center justify-center"
                >
                  {BUTTON_PARTICLES.map((pt, idx) => {
                    const color = isPurplePhase ? pt.shade : '#88FF88';
                    return (
                      <span
                        key={idx}
                        style={
                          {
                            width: `${pt.size}px`,
                            height: `${pt.size}px`,
                            '--dx': `${pt.dx}px`,
                            '--dy': `${pt.dy}px`,
                            backgroundColor: color,
                            boxShadow: `0 0 6px ${color}`,
                            animation: `enderFloat 2400ms cubic-bezier(0.22, 1, 0.36, 1) ${pt.delay}ms forwards`,
                            transition: 'background-color 1400ms ease, box-shadow 1400ms ease',
                          } as React.CSSProperties
                        }
                        className="absolute block opacity-0"
                      />
                    );
                  })}
                </div>
              )}

              {/* Push-Encoder Rotativo (ombra fisica 1px 1px sempre costante) */}
              <button
                type="button"
                data-sfx="custom"
                disabled={isCooldown}
                onPointerDown={() => {
                  if (!isCooldown) sfx.playKnobPress();
                }}
                onClick={handleRotateLang}
                title={
                  isEnchanted
                    ? isCooldown
                      ? 'TELEPORTING TO END DIMENSION...'
                      : 'STANDARD GALACTIC ALPHABET // CLICK TO RESET'
                    : t.langSwitch
                }
                aria-label={
                  isEnchanted
                    ? 'Standard Galactic Alphabet mode active'
                    : `${t.langSwitch} (${lang.toUpperCase()})`
                }
                style={
                  isEnchanted
                    ? {
                        borderColor: activeAccentHex,
                        transition: 'border-color 1600ms ease, transform 75ms ease',
                      }
                    : undefined
                }
                className={`group relative w-8 h-8 rounded-full border shadow-[1px_1px_0px_#181818] dark:shadow-[1px_1px_0px_#000000] flex items-center justify-center transition-[transform,border-color,background-color] duration-75 ${
                  isCooldown
                    ? 'cursor-not-allowed'
                    : 'cursor-pointer active:translate-x-[1px] active:translate-y-[1px] active:scale-[0.94] active:shadow-none'
                } ${
                  isEnchanted
                    ? 'bg-[#181818] dark:bg-[#141518]'
                    : 'border-[#181818] bg-[#ECEEEB] dark:bg-[#2A2A28] hover:border-[#FF4F00]'
                }`}
              >
                <span
                  style={{ transform: `rotate(${knobAngle}deg)` }}
                  className="absolute inset-0 rounded-full transition-transform duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] pointer-events-none"
                >
                  <span
                    style={
                      isEnchanted
                        ? {
                            backgroundColor: activeAccentHex,
                            transition: 'background-color 1600ms ease',
                          }
                        : undefined
                    }
                    className={`absolute top-0.5 left-1/2 -translate-x-1/2 w-1 h-1.5 rounded-full ${
                      isEnchanted ? '' : 'bg-[#FF4F00]'
                    }`}
                  />
                  <span
                    className={`absolute bottom-0.5 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full ${
                      isEnchanted
                        ? 'bg-white/30'
                        : 'bg-[#181818]/30 dark:bg-white/30'
                    }`}
                  />
                </span>

                {isEnchanted && (
                  <span
                    aria-hidden="true"
                    style={{
                      backgroundColor: activeAccentHex,
                      boxShadow: `0 0 6px ${activeAccentHex}`,
                      transition: 'background-color 1600ms ease, box-shadow 1600ms ease',
                    }}
                    className="absolute right-0.5 top-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full pointer-events-none animate-pulse"
                  />
                )}

                <span
                  style={
                    isEnchanted
                      ? {
                          borderColor: isPurplePhase
                            ? 'rgba(168, 85, 247, 0.55)'
                            : 'rgba(136, 255, 136, 0.45)',
                          backgroundColor: isPurplePhase ? '#261835' : '#22252A',
                          transition:
                            'border-color 1600ms ease, background-color 1600ms ease',
                        }
                      : undefined
                  }
                  className={`w-5 h-5 rounded-full border flex items-center justify-center ${
                    isEnchanted
                      ? ''
                      : 'border-[#181818]/25 dark:border-white/15'
                  }`}
                >
                  {isEnchanted ? (
                    <BookOpen
                      size={11}
                      strokeWidth={2.4}
                      style={{
                        color: activeAccentHex,
                        transition: 'color 1600ms ease',
                      }}
                      className="animate-[spin_0.28s_ease-out]"
                    />
                  ) : (
                    <span
                      key={lang}
                      className="font-mono text-[9px] font-bold tracking-tighter text-[#181818] dark:text-[#F5F5F3] leading-none animate-[spin_0.22s_ease-out]"
                    >
                      {lang.toUpperCase()}
                    </span>
                  )}
                </span>
              </button>
            </div>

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

            {/* CTA LinkedIn */}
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
    </>
  );
}
import React, { useState, useEffect } from 'react';
import { sfx } from '../utils/sound';
import { TorxScrew, UartIcon } from './HardwareIcons';
import { getStoredLang, type Lang } from '../i18n/translations';

interface SkillNode {
  id: string;
  label: string;
  freq: number;
  bars: number;
  category: string;
  tools: string;
  context: {
    en: string;
    it: string;
  };
}

const SKILLS: SkillNode[] = [
  {
    id: '01',
    label: 'HPC / PAR',
    freq: 320,
    bars: 5,
    category: 'HIGH PERFORMANCE',
    tools: 'C++, CUDA, OpenMP, MPI',
    context: {
      en: 'M.Sc. Thesis & Parallel Computing',
      it: 'Tesi Magistrale & Parallel Computing',
    },
  },
  {
    id: '02',
    label: 'AI / DL',
    freq: 360,
    bars: 5,
    category: 'DEEP LEARNING',
    tools: 'Python, PyTorch, TensorFlow',
    context: {
      en: 'ANNs & Deep Learning (2 Projects)',
      it: 'ANNs & Deep Learning (2 Progetti)',
    },
  },
  {
    id: '03',
    label: 'CV / IMG',
    freq: 400,
    bars: 4,
    category: 'COMPUTER VISION',
    tools: 'OpenCV, CNNs, Image Analysis',
    context: {
      en: 'Visual Recognition & Segmentation',
      it: 'Riconoscimento Visivo & Segmentazione',
    },
  },
  {
    id: '04',
    label: 'SWE / ARCH',
    freq: 440,
    bars: 5,
    category: 'SOFTWARE ENG',
    tools: 'Java, MVC, Design Patterns, JUnit',
    context: {
      en: 'MyShelfie Distributed Board Game',
      it: 'MyShelfie Gioco Distribuito Java',
    },
  },
  {
    id: '05',
    label: 'BACKEND',
    freq: 480,
    bars: 4,
    category: 'BACKEND & API',
    tools: 'REST, Socket/RMI, SQL/NoSQL',
    context: {
      en: 'Client-Server & Multi-thread Systems',
      it: 'Sistemi Client-Server & Multi-thread',
    },
  },
  {
    id: '06',
    label: 'DISTRIB',
    freq: 520,
    bars: 4,
    category: 'DISTRIBUTED SYS',
    tools: 'Cluster, Fault Tolerance, Concurrency',
    context: {
      en: 'Polimi HPC Track',
      it: 'Percorso HPC Politecnico di Milano',
    },
  },
  {
    id: '07',
    label: 'EMBEDDED',
    freq: 560,
    bars: 3,
    category: 'EMBEDDED & LOW-LVL',
    tools: 'C, Linux Kernel, Memory Opt.',
    context: {
      en: 'Hardware-Aware Optimization',
      it: 'Ottimizzazione Hardware-Aware',
    },
  },
  {
    id: '08',
    label: 'DEVOPS',
    freq: 600,
    bars: 4,
    category: 'DEVOPS & GIT',
    tools: 'Docker, Linux, Git, CI/CD',
    context: {
      en: 'Reproducible Environments & Pipelines',
      it: 'Ambienti Riproducibili & Pipeline CI/CD',
    },
  },
  {
    id: '09',
    label: 'DATA SCI',
    freq: 640,
    bars: 4,
    category: 'DATA SCIENCE',
    tools: 'NumPy, Pandas, Scikit-Learn',
    context: {
      en: 'Data Pipelines & Statistical Modeling',
      it: 'Pipeline Dati & Modellazione Statistica',
    },
  },
];

export default function SkillPad() {
  const [active, setActive] = useState<SkillNode>(SKILLS[0]);
  const [lang, setLang] = useState<Lang>('en');

  useEffect(() => {
    setLang(getStoredLang());

    const handleLangChange = (e: Event) => {
      const customEvent = e as CustomEvent<{ lang: Lang }>;
      if (customEvent.detail?.lang) {
        setLang(customEvent.detail.lang);
      }
    };

    window.addEventListener('te-lang-change', handleLangChange);
    return () => window.removeEventListener('te-lang-change', handleLangChange);
  }, []);

  return (
    <div className="relative border-2 border-[#181818] bg-[#F7F7F5] p-4 sm:p-5 te-shadow flex flex-col justify-between">
      {/* 4 Viti Torx agli angoli della scocca */}
      <TorxScrew className="absolute top-1.5 left-1.5" />
      <TorxScrew className="absolute top-1.5 right-1.5" />
      <TorxScrew className="absolute bottom-1.5 left-1.5" />
      <TorxScrew className="absolute bottom-1.5 right-1.5" />

      {/* Header serigrafato del modulo con porta UART */}
      <div className="flex items-center justify-between mb-3 border-b border-[#181818]/20 pb-2 px-1.5">
        <div className="flex items-center gap-1.5">
          <span className="font-mono text-[10px] text-[#6E6E6A]">+</span>
          <span className="font-mono text-xs font-bold tracking-wider uppercase">
            UNIT // SKILL_MATRIX_3X3
          </span>
        </div>
        <UartIcon />
      </div>

      {/* Display LCD Strumentale Incassato */}
      <div className="bg-[#1A211A] border-2 border-[#181818] p-3 mb-4 font-mono text-[#88FF88] min-h-[88px] flex flex-col justify-between te-lcd">
        {/* Riga telemetria superiore */}
        <div className="flex justify-between items-center text-[10px] sm:text-[11px] border-b border-[#88FF88]/20 pb-1">
          <div className="flex items-center gap-1.5">
            <span className="px-1 bg-[#88FF88] text-[#1A211A] font-bold leading-tight">
              CH.{active.id}
            </span>
            <span className="opacity-90 font-bold tracking-wide">{active.category}</span>
          </div>

          <div className="flex items-center gap-2">
            <span className="opacity-70 hidden sm:inline">{active.freq}HZ</span>
            {/* Misuratore di livello a tacche */}
            <div className="flex items-center gap-0.5" aria-hidden="true">
              {[1, 2, 3, 4, 5].map((level) => (
                <span
                  key={level}
                  className={`w-1 h-2.5 ${
                    level <= active.bars ? 'bg-[#88FF88]' : 'bg-[#88FF88]/20'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Lettura principale stack */}
        <div className="text-sm sm:text-base font-bold tracking-tight my-1.5">
          {active.tools}
        </div>

        {/* Riga inferiore contesto */}
        <div className="flex items-center justify-between text-[11px] opacity-80">
          <span className="truncate">&gt; {active.context[lang]}</span>
          <span className="text-[9px] ml-2 shrink-0 flex items-center gap-1">
            <span className="inline-block w-1.5 h-1.5 bg-[#88FF88] animate-pulse" />
            OK
          </span>
        </div>
      </div>

      {/* Griglia 3x3 Tasti Fisici con incavo OP-1 */}
      <div className="grid grid-cols-3 gap-2.5">
        {SKILLS.map((skill) => {
          const isSelected = active.id === skill.id;
          return (
            <button
              key={skill.id}
              type="button"
              data-sfx="custom"
              onPointerDown={() => sfx.playPad(skill.freq)}
              onClick={() => setActive(skill)}
              className={`group te-keycap-dish py-2.5 px-2 border border-[#181818] font-mono text-[11px] sm:text-xs font-bold cursor-pointer te-key flex flex-col justify-between gap-1.5 ${
                isSelected
                  ? 'bg-[#FF4F00] text-white'
                  : 'bg-white text-[#181818] hover:bg-[#EAEAE6]'
              }`}
            >
              <div className="w-full flex items-center justify-between relative z-10">
                <span
                  className={`text-[9px] leading-none font-bold transition-colors ${
                    isSelected ? 'text-white/90' : 'text-[#181818]'
                  }`}
                >
                  {skill.id}
                </span>
                <span
                  className={`w-1.5 h-1.5 rounded-full border border-[#181818] te-pad-led ${
                    isSelected ? 'is-selected' : ''
                  }`}
                />
              </div>

              <span className="leading-none w-full text-center relative z-10">
                {skill.label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
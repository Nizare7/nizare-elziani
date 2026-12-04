import React, { useState, useEffect } from 'react';
import { sfx } from '../utils/sound';
import { TorxScrew, UartIcon } from './HardwareIcons';
import { getStoredLang, toSga, type Lang } from '../i18n/translations';

interface SkillNode {
  id: string;
  label: string;
  freq: number;
  modsCount: string;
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
    label: 'HPC / COMP',
    freq: 320,
    modsCount: '04',
    category: 'HPC & COMPILERS',
    tools: 'MPI, OpenMP, CUDA, MLIR, LLVM, RISC-V, Profiling',
    context: {
      en: 'MLIR compiler for the 8-core GAP9 cluster (MSc thesis); FEM & Navier-Stokes solvers',
      it: 'Compilatore MLIR per cluster 8-core GAP9 (tesi); solver FEM & Navier-Stokes',
    },
  },
  {
    id: '02',
    label: 'ML / DATA',
    freq: 360,
    modsCount: '02',
    category: 'ML & DATA ANALYSIS',
    tools: 'scikit-learn, pandas, NumPy, Matplotlib, Optuna',
    context: {
      en: 'Classical ML pipelines, feature engineering & Reddit subreddit clustering',
      it: 'Pipeline ML classiche, feature engineering & clustering subreddit Reddit',
    },
  },
  {
    id: '03',
    label: 'DEEP LEARN',
    freq: 400,
    modsCount: '02',
    category: 'NEURAL NETS & VISION',
    tools: 'PyTorch, TensorFlow, Keras, OpenCV',
    context: {
      en: 'ConvNeXt blood-cell classification (90%) & Attention U-Net (3rd on leaderboard)',
      it: 'Classificazione cellule ematiche ConvNeXt (90%) & Attention U-Net (3° in classifica)',
    },
  },
  {
    id: '04',
    label: 'NLP / LLMS',
    freq: 440,
    modsCount: '01',
    category: 'NLP, RAG & SPEECH',
    tools: 'Hugging Face, SentenceTransformers, RoBERTa, RAG, BM25, Whisper',
    context: {
      en: 'RAG system with voice interface & 7 quantized LLMs evaluated via few-shot prompting',
      it: 'Sistema RAG con interfaccia vocale & 7 LLM quantizzati valutati con few-shot prompting',
    },
  },
  {
    id: '05',
    label: 'SWE / ARCH',
    freq: 480,
    modsCount: '04',
    category: 'SOFTWARE ENGINEERING',
    tools: 'Java, C, C++, MVC, Design Patterns, UML, JUnit, Google Test',
    context: {
      en: 'MyShelfie multiplayer game (RMI/Sockets), Eco-City RASD/DD & EV planner in C',
      it: 'MyShelfie multiplayer (RMI/Socket), RASD/DD Eco-City Commute & planner EV in C',
    },
  },
  {
    id: '06',
    label: 'BACK / DB',
    freq: 520,
    modsCount: '03',
    category: 'BACKEND & DATA STORES',
    tools: 'Node.js, TypeScript, JS, HTML/CSS, PostgreSQL, Redis, MongoDB, Cassandra, Neo4j, Elasticsearch',
    context: {
      en: 'Kickstarter 20k Elasticsearch analytics, lazyqrcode & portfolio web engineering',
      it: 'Analytics Elasticsearch su 20k campagne Kickstarter, lazyqrcode & ingegneria web portfolio',
    },
  },
  {
    id: '07',
    label: 'DEVOPS',
    freq: 560,
    modsCount: '02',
    category: 'DEVOPS & HPC CLUSTERS',
    tools: 'Docker, Singularity, GitHub Actions, SLURM, CMake, Linux',
    context: {
      en: 'Automated git-push-to-SLURM pipeline on CINECA Galileo100 cluster',
      it: 'Pipeline automatizzata git-push-to-SLURM sul cluster CINECA Galileo100',
    },
  },
  {
    id: '08',
    label: 'IOT / EMB',
    freq: 600,
    modsCount: '01',
    category: 'IOT & EMBEDDED',
    tools: 'ESP32, MQTT, CoAP, LoRaWAN, Node-RED, Wireshark',
    context: {
      en: 'Energy-aware ESP32 node (Wokwi) & LoRaWAN simulations across 4 projects',
      it: 'Nodo ESP32 energy-aware (Wokwi) & simulazioni LoRaWAN su 4 progetti',
    },
  },
  {
    id: '09',
    label: 'DISTRIB',
    freq: 640,
    modsCount: '03',
    category: 'DISTRIBUTED & CLOUD',
    tools: 'Distributed Systems, Cloud Computing, Computing Infrastructures, Data Centers',
    context: {
      en: 'Three-tier & Kappa architecture for Eco-City Commute; MPI jobs on Galileo100',
      it: 'Architettura Three-tier & Kappa per Eco-City Commute; job MPI su Galileo100',
    },
  },
];

export default function SkillPad() {
  const [active, setActive] = useState<SkillNode>(SKILLS[0]);
  const [lang, setLang] = useState<Lang>('en');
  const tr = (text: string) => (lang === 'sga' ? toSga(text) : text);
  const baseLang: 'en' | 'it' = lang === 'it' ? 'it' : 'en';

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
    <div className="relative h-full border-2 border-[#181818] bg-[#F7F7F5] p-4 sm:p-5 te-shadow flex flex-col justify-between">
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
            {tr('UNIT // SKILL_MATRIX_3X3')}
          </span>
        </div>
        <UartIcon />
      </div>

      {/* Display LCD Strumentale Incassato ad altezza fissa */}
      <div className="bg-[#1A211A] border-2 border-[#181818] p-3.5 mb-4 font-mono text-[#88FF88] h-[168px] sm:h-[154px] flex flex-col justify-between te-lcd">
        {/* Riga telemetria superiore */}
        <div className="flex justify-between items-center text-[10px] sm:text-[11px] border-b border-[#88FF88]/20 pb-1.5 gap-2 shrink-0">
          <div className="flex items-center gap-1.5 min-w-0">
            <span className="px-1 bg-[#88FF88] text-[#1A211A] font-bold leading-tight shrink-0">
              {tr(`CH.${active.id}`)}
            </span>
            <span className="opacity-95 font-bold tracking-wide truncate">
              {tr(active.category)}
            </span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <span className="opacity-70 hidden sm:inline">{tr(`${active.freq}HZ`)}</span>
            <span className="px-1 border border-[#88FF88]/40 text-[9px] leading-tight">
              {tr(`MODS:${active.modsCount}`)}
            </span>
          </div>
        </div>

        {/* Lettura principale stack */}
        <div className="text-xs sm:text-[13px] font-bold tracking-tight leading-snug my-1">
          {tr(active.tools)}
        </div>

        {/* Riga inferiore contesto */}
        <div className="flex items-end justify-between text-[11px] opacity-85 gap-2 border-t border-[#88FF88]/15 pt-1.5">
          <span className="leading-snug">&gt; {tr(active.context[baseLang])}</span>
          <span className="text-[9px] shrink-0 flex items-center gap-1 pb-0.5">
            <span className="inline-block w-1.5 h-1.5 bg-[#88FF88] animate-pulse" />
            {tr('OK')}
          </span>
        </div>
      </div>

      {/* Griglia 3x3 Tasti Fisici con incavo OP-1 e tacca arancione fissa */}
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
                {tr(skill.label)}
              </span>

              {/* Tacca arancione sotto il tasto (diventa bianca se selezionato) */}
              <span
                aria-hidden="true"
                style={{ backgroundColor: isSelected ? '#FFFFFF' : '#FF4F00' }}
                className="w-4 h-[2.5px] rounded-full mx-auto relative z-10 opacity-90"
              />
            </button>
          );
        })}
      </div>
    </div>
  );
}
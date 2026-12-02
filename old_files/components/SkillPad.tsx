import React, { useState } from 'react';
import { sfx } from '../utils/sound';
import { TorxScrew, UartIcon } from './HardwareIcons';

interface SkillNode {
  id: string;
  groupColor: string;
  label: string;
  freq: number;
  bars: number;
  category: string;
  tools: string;
  context: string;
}

const SKILLS: SkillNode[] = [
  { id: '01', groupColor: '#FF4F00', label: 'HPC / PAR', freq: 320, bars: 5, category: 'HIGH PERFORMANCE', tools: 'C++, CUDA, OpenMP, MPI', context: 'M.Sc. Thesis & Parallel Computing' },
  { id: '02', groupColor: '#FF4F00', label: 'AI / DL', freq: 360, bars: 5, category: 'DEEP LEARNING', tools: 'Python, PyTorch, TensorFlow', context: 'ANNs & Deep Learning (2 Projects)' },
  { id: '03', groupColor: '#FF4F00', label: 'CV / IMG', freq: 400, bars: 4, category: 'COMPUTER VISION', tools: 'OpenCV, CNNs, Image Analysis', context: 'Visual Recognition & Segmentation' },
  { id: '04', groupColor: '#009E8E', label: 'SWE / ARCH', freq: 440, bars: 5, category: 'SOFTWARE ENG', tools: 'Java, MVC, Design Patterns, JUnit', context: 'MyShelfie Distributed Board Game' },
  { id: '05', groupColor: '#009E8E', label: 'BACKEND', freq: 480, bars: 4, category: 'BACKEND & API', tools: 'REST, Socket/RMI, SQL/NoSQL', context: 'Client-Server & Multi-thread Systems' },
  { id: '06', groupColor: '#009E8E', label: 'DISTRIB', freq: 520, bars: 4, category: 'DISTRIBUTED SYS', tools: 'Cluster, Fault Tolerance, Concurrency', context: 'Polimi HPC Track' },
  { id: '07', groupColor: '#D4941A', label: 'EMBEDDED', freq: 560, bars: 3, category: 'EMBEDDED & LOW-LVL', tools: 'C, Linux Kernel, Memory Opt.', context: 'Hardware-Aware Optimization' },
  { id: '08', groupColor: '#D4941A', label: 'DEVOPS', freq: 600, bars: 4, category: 'DEVOPS & GIT', tools: 'Docker, Linux, Git, CI/CD', context: 'Reproducible Environments & Pipelines' },
  { id: '09', groupColor: '#D4941A', label: 'DATA SCI', freq: 640, bars: 4, category: 'DATA SCIENCE', tools: 'NumPy, Pandas, Scikit-Learn', context: 'Data Pipelines & Statistical Modeling' },
];

export default function SkillPad() {
  const [active, setActive] = useState<SkillNode>(SKILLS[0]);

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
        <div className="flex justify-between items-center text-[10px] sm:text-[11px] border-b border-[#88FF88]/20 pb-1">
          <div className="flex items-center gap-1.5">
            <span className="px-1 bg-[#88FF88] text-[#1A211A] font-bold leading-tight">
              CH.{active.id}
            </span>
            <span className="opacity-90 font-bold tracking-wide">{active.category}</span>
          </div>

          <div className="flex items-center gap-2">
            <span className="opacity-70 hidden sm:inline">{active.freq}HZ</span>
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

        <div className="text-sm sm:text-base font-bold tracking-tight my-1.5">
          {active.tools}
        </div>

        <div className="flex items-center justify-between text-[11px] opacity-80">
          <span className="truncate">&gt; {active.context}</span>
          <span className="text-[9px] ml-2 shrink-0 flex items-center gap-1">
            <span className="inline-block w-1.5 h-1.5 bg-[#88FF88] animate-pulse" />
            OK
          </span>
        </div>
      </div>

      {/* Griglia 3x3 Tasti Fisici con incavo OP-1 e tacche colore funzionali */}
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
              className={`group te-keycap-dish pt-2 pb-1.5 px-2 border border-[#181818] font-mono text-[11px] sm:text-xs font-bold cursor-pointer te-key flex flex-col justify-between gap-1.5 ${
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

              {/* Tacca serigrafata di gruppo stile OP-1 */}
              <span
                aria-hidden="true"
                className="w-5 h-[2px] mx-auto relative z-10 transition-colors"
                style={{
                  backgroundColor: isSelected ? 'rgba(255, 255, 255, 0.85)' : skill.groupColor,
                }}
              />
            </button>
          );
        })}
      </div>
    </div>
  );
}
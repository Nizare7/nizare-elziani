import React, { useState } from 'react';
import { sfx } from '../utils/sound';

interface SkillNode {
  id: string;
  label: string;
  freq: number;
  category: string;
  tools: string;
  context: string;
}

const SKILLS: SkillNode[] = [
  { id: '01', label: 'HPC / PAR', freq: 320, category: 'HIGH PERFORMANCE', tools: 'C++, CUDA, OpenMP, MPI', context: 'M.Sc. Thesis & Parallel Computing' },
  { id: '02', label: 'AI / DL', freq: 360, category: 'DEEP LEARNING', tools: 'Python, PyTorch, TensorFlow', context: 'ANNs & Deep Learning (2 Projects)' },
  { id: '03', label: 'CV / IMG', freq: 400, category: 'COMPUTER VISION', tools: 'OpenCV, CNNs, Image Analysis', context: 'Visual Recognition & Segmentation' },
  { id: '04', label: 'SWE / ARCH', freq: 440, category: 'SOFTWARE ENG', tools: 'Java, MVC, Design Patterns, JUnit', context: 'MyShelfie Distributed Board Game' },
  { id: '05', label: 'BACKEND', freq: 480, category: 'BACKEND & API', tools: 'REST, Socket/RMI, SQL/NoSQL', context: 'Client-Server & Multi-thread Systems' },
  { id: '06', label: 'DISTRIB', freq: 520, category: 'DISTRIBUTED SYS', tools: 'Cluster, Fault Tolerance, Concurrency', context: 'Polimi HPC Track' },
  { id: '07', label: 'EMBEDDED', freq: 560, category: 'EMBEDDED & LOW-LVL', tools: 'C, Linux Kernel, Memory Opt.', context: 'Hardware-Aware Optimization' },
  { id: '08', label: 'DEVOPS', freq: 600, category: 'DEVOPS & GIT', tools: 'Docker, Linux, Git, CI/CD', context: 'Reproducible Environments & Pipelines' },
  { id: '09', label: 'DATA SCI', freq: 640, category: 'DATA SCIENCE', tools: 'NumPy, Pandas, Scikit-Learn', context: 'Data Pipelines & Statistical Modeling' },
];

export default function SkillPad() {
  const [active, setActive] = useState<SkillNode>(SKILLS[0]);

  const handlePress = (skill: SkillNode) => {
    sfx.playClick(skill.freq);
    setActive(skill);
  };

  return (
    <div className="border-2 border-[#181818] bg-[#F7F7F5] p-4 te-shadow flex flex-col justify-between">
      {/* Header del modulo */}
      <div className="flex items-center justify-between mb-3 border-b border-[#181818]/20 pb-2">
        <span className="font-mono text-xs font-bold tracking-wider uppercase">
          UNIT // SKILL_MATRIX_3X3
        </span>
        <span className="font-mono text-[10px] text-[#6E6E6A]">TAP KEY TO INSPECT</span>
      </div>

      {/* Display LCD Monocromatico Incassato */}
      <div className="bg-[#1A211A] border-2 border-[#181818] p-3 mb-4 font-mono text-[#88FF88] min-h-[88px] flex flex-col justify-between te-lcd">
        <div className="flex justify-between items-center text-[11px] opacity-80">
          <span>CH-{active.id} // {active.category}</span>
          <span className="inline-block w-2 h-2 bg-[#88FF88] animate-pulse" />
        </div>
        <div className="text-sm sm:text-base font-bold tracking-tight my-1">
          {active.tools}
        </div>
        <div className="text-[11px] opacity-75 truncate">
          &gt; {active.context}
        </div>
      </div>

      {/* Griglia 3x3 Tasti Fisici */}
      <div className="grid grid-cols-3 gap-2.5">
        {SKILLS.map((skill) => {
          const isSelected = active.id === skill.id;
          return (
            <button
              key={skill.id}
              onClick={() => handlePress(skill)}
              className={`group py-2.5 px-1.5 border border-[#181818] font-mono text-[11px] sm:text-xs font-bold text-center cursor-pointer te-key flex flex-col items-center gap-1 ${
                isSelected
                  ? 'bg-[#FF4F00] text-white'
                  : 'bg-white text-[#181818] hover:bg-[#EAEAE6]'
              }`}
            >
              <span
                className={`text-[9px] transition-colors ${
                  isSelected
                    ? 'text-white/85'
                    : 'text-[#6E6E6A] group-hover:text-[#FF4F00]'
                }`}
              >
                {skill.id}
              </span>
              <span className="leading-none">{skill.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
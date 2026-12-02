export type ProjectOrigin = 'all' | 'university' | 'independent';

export type ProjectDomain = 'hpc' | 'ai' | 'swe' | 'iot' | 'web';

export const DOMAIN_COLORS: Record<ProjectDomain, string> = {
  hpc: '#2563EB', // Electric Cobalt — HPC & Compilers
  ai: '#00C853',  // Phosphor Green — AI & Vision
  swe: '#00A8E8', // Telemetry Cyan — Software & Distributed Systems
  iot: '#EAB308', // Solar Gold — IoT & Embedded
  web: '#8B5CF6', // Violet — Web Utilities & Full-Stack
};

export interface ProjectItem {
  id: string;
  code: string;
  origin: Exclude<ProjectOrigin, 'all'>;
  domain: ProjectDomain;
  domainLabel: string;
  year: string;
  title: {
    en: string;
    it: string;
  };
  summary: {
    en: string;
    it: string;
  };
  tags: string[];
  repoUrl?: string;
  demoUrl?: string;
}

export const PROJECTS: ProjectItem[] = [
  {
    id: 'msc-thesis-mlir-gap9',
    code: 'MOD-01',
    origin: 'university',
    domain: 'hpc',
    domainLabel: 'HPC // COMPILERS',
    year: '2026',
    title: {
      en: 'Automatic Tiling & Multicore Mapping for GEMM on GAP9 with MLIR',
      it: 'Automatic Tiling e Multicore Mapping per GEMM su GAP9 con MLIR',
    },
    summary: {
      en: 'M.Sc. Thesis in collaboration with EssilorLuxottica. Built an ONNX-MLIR compilation pipeline targeting the RISC-V PULP GAP9 ultra-low-power multicore chip with automated memory tiling and cycle-accurate GVSoC benchmarking.',
      it: 'Tesi Magistrale in collaborazione con EssilorLuxottica. Pipeline di compilazione ONNX-MLIR per architettura multicore RISC-V PULP GAP9 con tiling automatico della memoria e benchmark cycle-accurate su GVSoC.',
    },
    tags: ['MLIR', 'LLVM', 'C++', 'RISC-V / GAP9', 'GVSoC'],
    repoUrl: 'https://github.com/nizare-elziani',
  },
  {
    id: 'anns-deep-learning',
    code: 'MOD-02',
    origin: 'university',
    domain: 'ai',
    domainLabel: 'AI & VISION',
    year: '2025',
    title: {
      en: 'ANNs & Deep Learning Challenge Suite',
      it: 'ANNs & Deep Learning Challenge Suite',
    },
    summary: {
      en: 'Two competitive ML engineering challenges at Politecnico di Milano covering multi-class Image Classification with custom CNNs/Transfer Learning and multivariate Time-Series Forecasting.',
      it: 'Due challenge competitive al Politecnico di Milano su Image Classification multiclasse con CNN/Transfer Learning e Time-Series Forecasting multivariato.',
    },
    tags: ['Python', 'PyTorch', 'Computer Vision', 'CNNs'],
    repoUrl: 'https://github.com/nizare-elziani',
  },
  {
    id: 'myshelfie-java',
    code: 'MOD-03',
    origin: 'university',
    domain: 'swe',
    domainLabel: 'SOFTWARE ENG',
    year: '2024',
    title: {
      en: 'MyShelfie — Distributed Multiplayer Engine',
      it: 'MyShelfie — Motore Multiplayer Distribuito',
    },
    summary: {
      en: 'Full-stack Java implementation featuring strict MVC architecture, dual network layer (Java RMI & TCP Sockets), concurrent multi-match server, CLI, and JavaFX GUI.',
      it: 'Implementazione completa in Java con architettura MVC rigorosa, doppio livello di rete (Java RMI & Socket TCP), server multi-partita concorrente, CLI e GUI JavaFX.',
    },
    tags: ['Java', 'MVC', 'RMI / Socket', 'JavaFX'],
    repoUrl: 'https://github.com/nizare-elziani',
  },
  {
    id: 'cfd-3d-solver',
    code: 'MOD-04',
    origin: 'university',
    domain: 'hpc',
    domainLabel: 'HPC // NUMERICAL',
    year: '2025',
    title: {
      en: '3D Boundary Layer CFD Parallel Solver',
      it: 'Solutore Parallelo CFD 3D per Boundary Layer',
    },
    summary: {
      en: 'High-performance C++ numerical solver for 3D fluid dynamics equations with cache-friendly memory layouts and multi-threaded OpenMP execution.',
      it: 'Solutore numerico ad alte prestazioni in C++ per equazioni fluidodinamiche 3D con layout di memoria cache-friendly ed esecuzione parallela OpenMP.',
    },
    tags: ['C++', 'OpenMP', 'HPC'],
    repoUrl: 'https://github.com/nizare-elziani',
  },
  {
    id: 'hpc-devops-galileo100',
    code: 'MOD-05',
    origin: 'university',
    domain: 'hpc',
    domainLabel: 'HPC // DEVOPS',
    year: '2025',
    title: {
      en: 'Singularity & MPI CI/CD Pipeline on Galileo100',
      it: 'Pipeline CI/CD Singularity & MPI su Galileo100',
    },
    summary: {
      en: 'Containerized scientific workflow using Singularity and MPI deployed and benchmarked on CINECA Galileo100 supercomputing infrastructure.',
      it: 'Workflow scientifico containerizzato con Singularity e MPI eseguito e benchmarkato sull’infrastruttura di supercalcolo CINECA Galileo100.',
    },
    tags: ['MPI', 'Singularity', 'Linux', 'CI/CD'],
    repoUrl: 'https://github.com/nizare-elziani',
  },
  {
    id: 'iot-esp32-lorasim',
    code: 'MOD-06',
    origin: 'university',
    domain: 'iot',
    domainLabel: 'IOT & NETWORKS',
    year: '2025',
    title: {
      en: 'IoT Telemetry & LoRaWAN Simulation Suite',
      it: 'Suite Telemetria IoT & Simulazione LoRaWAN',
    },
    summary: {
      en: 'End-to-end embedded sensor prototyping with ESP32, Wokwi, Node-RED, ThingSpeak analytics, Wireshark packet inspection, and LoRaSim network modeling.',
      it: 'Prototipazione embedded end-to-end con ESP32, Wokwi, Node-RED, analytics su ThingSpeak, analisi pacchetti Wireshark e modellazione di rete con LoRaSim.',
    },
    tags: ['ESP32', 'C++', 'Node-RED', 'LoRaWAN'],
    repoUrl: 'https://github.com/nizare-elziani',
  },
  {
    id: 'qr-pro-web',
    code: 'MOD-07',
    origin: 'independent',
    domain: 'web',
    domainLabel: 'WEB UTILITY',
    year: '2026',
    title: {
      en: 'QR-PRO — Client-Side QR Studio',
      it: 'QR-PRO — Generatore QR Client-Side',
    },
    summary: {
      en: 'Zero-backend browser utility for high-resolution custom QR code generation and vector export with instant local rendering.',
      it: 'Utility browser zero-backend per generazione e esportazione vettoriale di QR code personalizzati ad alta risoluzione con rendering locale istantaneo.',
    },
    tags: ['TypeScript', 'React', 'SVG / Canvas'],
    repoUrl: 'https://github.com/nizare-elziani',
    demoUrl: 'https://qrpro-free.netlify.app',
  },
  {
    id: 'pdf-tool-pro',
    code: 'MOD-08',
    origin: 'independent',
    domain: 'web',
    domainLabel: 'WEB UTILITY',
    year: '2026',
    title: {
      en: 'PDF Tool Pro — Local Document Engine',
      it: 'PDF Tool Pro — Motore PDF Locale',
    },
    summary: {
      en: 'Privacy-first browser application to merge, split, compress, and reorder PDF documents entirely client-side without uploading files.',
      it: 'Applicazione browser privacy-first per unire, dividere, comprimere e riordinare PDF interamente lato client senza caricamenti su server.',
    },
    tags: ['Next.js', 'TypeScript', 'PDF-Lib'],
    repoUrl: 'https://github.com/nizare-elziani',
    demoUrl: 'https://pdftoolpro.vercel.app',
  },
];
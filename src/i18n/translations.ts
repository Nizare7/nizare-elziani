export type Lang = 'en' | 'it' | 'sga';

export const DEFAULT_LANG: Lang = 'en';

export function getStoredLang(): Lang {
  if (typeof window === 'undefined') return DEFAULT_LANG;
  const saved = localStorage.getItem('te-lang');
  return saved === 'it' || saved === 'en' || saved === 'sga' ? saved : DEFAULT_LANG;
}

// Glifi runici/geometrici ad alta compatibilità universale (zero caratteri mancanti/tofu)
const SGA_MAP: Record<string, string> = {
  a: 'Δ',
  b: 'ß',
  c: '¢',
  d: '∂',
  e: '∃',
  f: 'ƒ',
  g: 'Γ',
  h: 'Ħ',
  i: 'ɪ',
  j: 'נ',
  k: 'Ƙ',
  l: 'Λ',
  m: 'ϻ',
  n: 'И',
  o: 'Ø',
  p: '¶',
  q: 'Ϙ',
  r: 'Я',
  s: '§',
  t: '┼',
  u: 'µ',
  v: '√',
  w: 'Ψ',
  x: 'Ж',
  y: '¥',
  z: 'Ƶ',
};

export function toSga(text: string): string {
  return text
    .toLowerCase()
    .split('')
    .map((ch) => SGA_MAP[ch] ?? ch)
    .join('');
}

const BASE_TRANSLATIONS = {
  en: {
    metaDescription:
      'Nizare El Ziani — Software, AI & High Performance Computing Engineer (Politecnico di Milano)',
    nav: {
      themeToDark: 'Switch to Dark theme',
      themeToLight: 'Switch to Light theme',
      toggleAudio: 'Toggle mechanical sounds',
      contact: 'LINKEDIN',
      langSwitch: 'Switch language (EN / IT)',
    },
    hero: {
      status: 'STATUS: OPEN TO WORK',
      title: 'Software, AI & HPC Engineer.',
      bioPrefix: 'M.Sc. graduate from ',
      bioUni: 'Politecnico di Milano',
      bioSuffix:
        ' (107/110) with a B.Sc. in Computer Engineering (101/110). Wide-ranging background across parallel, embedded and distributed systems, backend, DevOps, AI/ML, and data science.',
      allProjects: 'ALL PROJECTS',
    },
    projects: {
      mod01Title: 'Automatic Tiling & Multicore Mapping for GEMM on GAP9 with MLIR',
      mod01Desc:
        'M.Sc. Thesis in collaboration with EssilorLuxottica: MLIR-based compiler pipeline generating optimized multicore kernels for the 8-core RISC-V cluster of the GAP9 processor, benchmarked on GVSoC.',
      mod01Cta: 'READ SPECS',
      mod02Desc:
        'Two competitive Deep Learning challenges at Politecnico di Milano: 8-class blood-cell classification (ConvNeXt XLarge, MixUp/CutMix) and a custom U-Net with spatial attention for terrain segmentation (3rd on course leaderboard).',
      mod02Cta: 'DETAILS',
      mod03Desc:
        'Large-team Java implementation of the MyShelfie board game featuring strict MVC architecture, dual network layer (RMI & TCP Sockets), concurrent multi-match server, CLI, JavaFX GUI, and UML/sequence specs.',
      mod03Cta: 'DETAILS',
    },
    education: {
      mscTitle: 'M.Sc. in High Performance Computing Engineering',
      mscSub: 'Politecnico di Milano // Oct 2026 — MLIR/RISC-V Thesis w/ EssilorLuxottica',
      bscTitle: 'B.Sc. in Computer Engineering',
      bscSub: 'Politecnico di Milano // Sep 2023 — Ingegneria Informatica',
    },
    archiveCard: {
      title: 'Explore Full Project Archive',
      desc: 'All university and independent engineering projects filterable by origin and keyword.',
    },
  },
  it: {
    metaDescription:
      'Nizare El Ziani — Software, AI & High Performance Computing Engineer (Politecnico di Milano)',
    nav: {
      themeToDark: 'Passa a tema Scuro',
      themeToLight: 'Passa a tema Chiaro',
      toggleAudio: 'Attiva/Disattiva suoni meccanici',
      contact: 'LINKEDIN',
      langSwitch: 'Cambia lingua (EN / IT)',
    },
    hero: {
      status: 'STATUS: OPEN TO WORK',
      title: 'Software, AI & HPC Engineer.',
      bioPrefix: 'Laureato magistrale al ',
      bioUni: 'Politecnico di Milano',
      bioSuffix:
        ' (107/110) con laurea triennale in Ingegneria Informatica (101/110). Background trasversale su sistemi paralleli, embedded e distribuiti, backend, DevOps, AI/ML e data science.',
      allProjects: 'TUTTI I PROGETTI',
    },
    projects: {
      mod01Title: 'Automatic Tiling & Multicore Mapping per GEMM su GAP9 con MLIR',
      mod01Desc:
        'Tesi Magistrale in collaborazione con EssilorLuxottica: compilatore basato su MLIR per generare kernel multicore ottimizzati sul cluster RISC-V a 8 core del processore GAP9, validato su GVSoC.',
      mod01Cta: 'SPECIFICHE',
      mod02Desc:
        'Due challenge competitive di Deep Learning al Politecnico di Milano: classificazione sbilanciata a 8 classi (ConvNeXt XLarge, MixUp/CutMix) e U-Net custom con spatial attention per segmentazione (3° in classifica).',
      mod02Cta: 'DETTAGLI',
      mod03Desc:
        'Implementazione in team del gioco da tavolo MyShelfie in Java con architettura MVC, doppio livello di rete (RMI & Socket TCP), server multi-partita concorrente, CLI, GUI JavaFX e diagrammi UML.',
      mod03Cta: 'DETTAGLI',
    },
    education: {
      mscTitle: 'Laurea Magistrale in High Performance Computing Engineering',
      mscSub: 'Politecnico di Milano // Ott 2026 — Tesi MLIR/RISC-V con EssilorLuxottica',
      bscTitle: 'Laurea Triennale in Ingegneria Informatica',
      bscSub: 'Politecnico di Milano // Set 2023 — Computer Engineering',
    },
    archiveCard: {
      title: 'Esplora Archivio Progetti',
      desc: 'Tutti i progetti universitari e indipendenti filtrabili per origine e parola chiave.',
    },
  },
} as const;

type TranslationTree = typeof BASE_TRANSLATIONS.en;

function mapTreeToSga<T>(node: T): T {
  if (typeof node === 'string') {
    return toSga(node) as T;
  }
  if (node && typeof node === 'object') {
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(node)) {
      out[k] = mapTreeToSga(v);
    }
    return out as T;
  }
  return node;
}

export const TRANSLATIONS: Record<Lang, TranslationTree> = {
  en: BASE_TRANSLATIONS.en,
  it: BASE_TRANSLATIONS.it,
  sga: mapTreeToSga(BASE_TRANSLATIONS.en),
};
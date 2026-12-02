export type Lang = 'en' | 'it';

export const DEFAULT_LANG: Lang = 'en';

export function getStoredLang(): Lang {
  if (typeof window === 'undefined') return DEFAULT_LANG;
  const saved = localStorage.getItem('te-lang');
  return saved === 'it' || saved === 'en' ? saved : DEFAULT_LANG;
}

export const TRANSLATIONS = {
  en: {
    metaDescription:
      'Nizare Elziani — Software, AI & High Performance Computing Engineer (Politecnico di Milano)',
    nav: {
      themeToDark: 'Switch to Dark theme',
      themeToLight: 'Switch to Light theme',
      toggleAudio: 'Toggle mechanical sounds',
      email: 'EMAIL',
      copied: 'COPIED',
      langSwitch: 'Switch language (EN / IT)',
    },
    hero: {
      status: 'STATUS: OPEN TO WORK',
      title: 'Software, AI & HPC Engineer.',
      bioPrefix: 'M.Sc. graduate from ',
      bioUni: 'Politecnico di Milano',
      bioSuffix:
        ' (107/110) with a B.Sc. in Computer Science Engineering (101/110). I design scalable software systems, Deep Learning & Computer Vision pipelines, and high-performance optimized solutions.',
      allProjects: 'ALL PROJECTS',
    },
    projects: {
      mod01Title: 'Master’s Thesis Title (to be customized)',
      mod01Desc:
        'Brief technical overview of the problem tackled, the parallel/optimized architecture developed, and the speedup or benchmark result achieved over the baseline.',
      mod01Cta: 'READ SPECS',
      mod02Desc:
        'Two engineering challenges developed at Politecnico di Milano focused on Image Classification, CNN/Transfer Learning architectures, and Time-Series Forecasting.',
      mod02Cta: 'DETAILS',
      mod03Desc:
        'Full engineered Java implementation featuring MVC architecture, dual network communication (Socket & RMI), multi-game support, CLI, and JavaFX GUI.',
      mod03Cta: 'DETAILS',
    },
    education: {
      mscTitle: 'M.Sc. in High Performance Computing Engineering',
      mscSub: 'HPC, Parallel & Distributed Systems, AI',
      bscTitle: 'B.Sc. in Computer Science Engineering',
      bscSub: 'Politecnico di Milano // Ingegneria Informatica',
    },
    archiveCard: {
      title: 'Explore Full Project Archive',
      desc: 'All university and independent engineering projects filterable by domain.',
    },
  },
  it: {
    metaDescription:
      'Nizare Elziani — Software, AI & High Performance Computing Engineer (Politecnico di Milano)',
    nav: {
      themeToDark: 'Passa a tema Scuro',
      themeToLight: 'Passa a tema Chiaro',
      toggleAudio: 'Attiva/Disattiva suoni meccanici',
      email: 'EMAIL',
      copied: 'COPIATO',
      langSwitch: 'Cambia lingua (EN / IT)',
    },
    hero: {
      status: 'STATUS: OPEN TO WORK',
      title: 'Software, AI & HPC Engineer.',
      bioPrefix: 'Neolaureato magistrale al ',
      bioUni: 'Politecnico di Milano',
      bioSuffix:
        ' (107/110) con laurea triennale in Ingegneria Informatica (101/110). Progetto sistemi software scalabili, pipeline di Deep Learning & Computer Vision e soluzioni ottimizzate ad alte prestazioni.',
      allProjects: 'TUTTI I PROGETTI',
    },
    projects: {
      mod01Title: 'Titolo della tua Tesi Magistrale (da personalizzare)',
      mod01Desc:
        "Breve descrizione tecnica del problema affrontato, dell'architettura parallela/ottimizzata sviluppata e dello speedup o risultato ottenuto rispetto alla baseline.",
      mod01Cta: 'SPECIFICHE',
      mod02Desc:
        'Due challenge progettuali sviluppate al Politecnico di Milano focalizzate su Image Classification, architetture CNN/Transfer Learning e Time-Series Forecasting.',
      mod02Cta: 'DETTAGLI',
      mod03Desc:
        'Implementazione ingegnerizzata completa in Java con architettura MVC, comunicazione di rete doppia (Socket & RMI), supporto multi-partita, CLI e GUI JavaFX.',
      mod03Cta: 'DETTAGLI',
    },
    education: {
      mscTitle: 'Laurea Magistrale in High Performance Computing Engineering',
      mscSub: 'HPC, Sistemi Paralleli e Distribuiti, AI',
      bscTitle: 'Laurea Triennale in Ingegneria Informatica',
      bscSub: 'Politecnico di Milano // Computer Science Engineering',
    },
    archiveCard: {
      title: 'Esplora Archivio Progetti',
      desc: 'Tutti i progetti universitari e indipendenti filtrabili per categoria.',
    },
  },
} as const;
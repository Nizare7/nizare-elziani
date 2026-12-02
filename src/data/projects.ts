export type ProjectOrigin = 'all' | 'university' | 'independent';

export type ProjectDomain = 'hpc' | 'ai' | 'swe' | 'iot' | 'web';

export const DOMAIN_COLORS: Record<ProjectDomain, string> = {
  hpc: '#2563EB', // Electric Cobalt — HPC, Compilers & Numerical Solvers
  ai: '#00C853',  // Phosphor Green — AI, NLP, Vision & Data
  swe: '#00A8E8', // Telemetry Cyan — Software Eng & DevOps
  iot: '#EAB308', // Solar Gold — IoT & Embedded
  web: '#8B5CF6', // Violet — Web Applications & Full-Stack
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
      en: 'M.Sc. Thesis in collaboration with EssilorLuxottica. Developed an MLIR-based compiler generating optimized multicore kernels for the 8-core RISC-V cluster of the GAP9 ultra-low-power processor, featuring automated memory tiling and cycle-accurate benchmarking on GVSoC.',
      it: 'Tesi Magistrale in collaborazione con EssilorLuxottica. Compilatore basato su MLIR per generare kernel multicore ottimizzati sul cluster RISC-V a 8 core del processore ultra-low-power GAP9, con tiling automatico della memoria e benchmark cycle-accurate su GVSoC.',
    },
    tags: ['MLIR', 'LLVM', 'C++', 'RISC-V / GAP9', 'GVSoC'],
  },
  {
    id: 'an2dl-blood-cell-classification',
    code: 'MOD-02',
    origin: 'university',
    domain: 'ai',
    domainLabel: 'AI & VISION',
    year: '2024-25',
    title: {
      en: 'Blood Cell Image Classification (AN2DL Challenge 1)',
      it: 'Classificazione Immagini Cellule Ematiche (AN2DL Challenge 1)',
    },
    summary: {
      en: 'Multi-class classification of 96x96 RGB blood cell images across 8 imbalanced classes. Evaluated MobileNetV3Small, EfficientNetV2B3, and scaled up to ConvNeXtXLarge via progressive fine-tuning, MixUp/CutMix data augmentation, class-weighted cross-entropy, and AdamW.',
      it: 'Classificazione multiclasse di immagini RGB 96x96 di cellule ematiche su 8 classi sbilanciate. Valutazione di MobileNetV3Small, EfficientNetV2B3 fino a ConvNeXtXLarge con fine-tuning progressivo, data augmentation MixUp/CutMix, loss pesata per classe e AdamW.',
    },
    tags: ['Python', 'TensorFlow / Keras', 'ConvNeXt', 'Transfer Learning', 'MixUp / CutMix'],
    repoUrl: 'https://github.com/Nizare7/ANN-DL_2024_PoliMi/tree/main/First%20HomeWork',
  },
  {
    id: 'an2dl-terrain-segmentation',
    code: 'MOD-03',
    origin: 'university',
    domain: 'ai',
    domainLabel: 'AI & VISION',
    year: '2024-25',
    title: {
      en: 'Terrain Semantic Segmentation from Scratch (AN2DL Challenge 2)',
      it: 'Segmentazione Semantica del Terreno from Scratch (AN2DL Challenge 2)',
    },
    summary: {
      en: 'Pixel-level semantic segmentation of 64x128 grayscale images into 5 terrain classes trained entirely from scratch (3rd on course leaderboard). Designed a custom U-Net with spatial attention in every encoder/decoder block, Optuna-tuned Weighted Focal Loss, Test-Time Augmentation, and iterative pseudo-labeling.',
      it: 'Segmentazione semantica pixel-level di immagini grayscale 64x128 in 5 classi di terreno addestrata interamente from scratch (3° posto in classifica). U-Net custom con spatial attention in ogni blocco encoder/decoder, Weighted Focal Loss ottimizzata via Optuna, Test-Time Augmentation e pseudo-labeling iterativo.',
    },
    tags: ['Python', 'PyTorch / Keras', 'U-Net', 'Spatial Attention', 'Optuna'],
    repoUrl: 'https://github.com/Nizare7/ANN-DL_2024_PoliMi/tree/main/Second%20HomeWork',
  },
  {
    id: 'myshelfie-java',
    code: 'MOD-04',
    origin: 'university',
    domain: 'swe',
    domainLabel: 'SOFTWARE ENG',
    year: '2022-23',
    title: {
      en: 'MyShelfie — Distributed Multiplayer Board Game',
      it: 'MyShelfie — Gioco da Tavolo Multiplayer Distribuito',
    },
    summary: {
      en: 'B.Sc. Software Engineering team project implementing Cranio Creations’ MyShelfie in Java 19: 24-bit color CLI and JavaFX GUI, dual RMI and TCP socket networking, match persistence, concurrent multi-game server, JUnit 5 test suite, and complete UML/sequence diagrams.',
      it: 'Progetto di Ingegneria del Software (Triennale) che implementa MyShelfie in Java 19: CLI a 24 bit e GUI JavaFX, doppio livello di rete RMI e Socket TCP, persistenza partite, server concorrente multi-partita, suite JUnit 5 e diagrammi UML/sequence.',
    },
    tags: ['Java 19', 'JavaFX', 'Maven', 'JUnit 5', 'RMI / Socket'],
    repoUrl: 'https://github.com/Nizare7/MyShelfie_SW_ENG_PROJECT',
  },
  {
    id: 'nmpde-fem-wave-solver',
    code: 'MOD-05',
    origin: 'university',
    domain: 'hpc',
    domainLabel: 'HPC // FEM SOLVER',
    year: '2024-25',
    title: {
      en: 'Parallel Finite Element Solver for the 2D Wave Equation',
      it: 'Risolutore Parallelo agli Elementi Finiti (FEM) per Equazione delle Onde 2D',
    },
    summary: {
      en: 'C++ Finite Element solver built with deal.II and Trilinos for the 2D wave equation, comparing implicit Crank-Nicolson and explicit Verlet time integration plus preconditioners (SSOR, Jacobi, ILU, AMG). Benchmarked strong/weak scaling up to 263k+ DoFs on the Aion HPC cluster (AMD EPYC) via Singularity and MPI.',
      it: 'Risolutore FEM in C++ basato su deal.II e Trilinos per l’equazione delle onde 2D, con confronto tra schemi temporali Crank-Nicolson e Verlet e precondizionatori (SSOR, Jacobi, ILU, AMG). Test di strong/weak scaling fino a oltre 263.000 DoF sul cluster HPC Aion (AMD EPYC) tramite Singularity e MPI.',
    },
    tags: ['C++', 'deal.II', 'Trilinos', 'MPI', 'Singularity'],
    repoUrl: 'https://github.com/Nizare7/NMPDE-Guffanti-Grassi-ElZiani',
  },
  {
    id: 'mpi-incompressible-navier-stokes',
    code: 'MOD-06',
    origin: 'university',
    domain: 'hpc',
    domainLabel: 'HPC // CFD & MPI',
    year: '2024-25',
    title: {
      en: 'Parallel 3D Incompressible Navier-Stokes Solver (MPI & FFTW)',
      it: 'Risolutore Parallelo 3D Navier-Stokes Incomprimibile (MPI & FFTW)',
    },
    summary: {
      en: 'Parallel C++ solver for time-dependent 3D incompressible Navier-Stokes equations using a staggered grid, 2nd-order central finite differences, RK3 time integration, and a projection method with distributed FFT Poisson solver (FFTW + 2Decomp&C), non-blocking MPI, and MPI-IO.',
      it: 'Risolutore parallelo in C++ per equazioni di Navier-Stokes 3D incomprimibili dipendenti dal tempo con griglia staggered, differenze finite centrali al 2° ordine, integrazione RK3 e metodo di proiezione con Fast Poisson Solver distribuito (FFTW + 2Decomp&C), MPI non bloccante e MPI-IO.',
    },
    tags: ['C++', 'MPI', 'FFTW', '2Decomp&C', 'HPC / CFD'],
    repoUrl: 'https://github.com/Nizare7/mpi-incompressible-fluid',
  },
  {
    id: 'openfoam-coupled-solver',
    code: 'MOD-07',
    origin: 'university',
    domain: 'hpc',
    domainLabel: 'HPC // OPENFOAM',
    year: '2024-25',
    title: {
      en: 'Coupled Velocity-Pressure Solver for OpenFOAM',
      it: 'Solutore Accoppiato Velocità-Pressione per OpenFOAM',
    },
    summary: {
      en: 'Custom C++ OpenFOAM solver simultaneously solving coupled momentum equations via unified LDU sparse matrices (CoupledMatrix) and a custom pressureGradient operator. Reduced convergence iterations by up to 33% and runtime by 30–35% vs. segregated PISO while eliminating pressure oscillations on non-orthogonal meshes.',
      it: 'Solutore custom in C++ per OpenFOAM che risolve simultaneamente le equazioni di quantità di moto accoppiate tramite matrici sparse LDU unificate (CoupledMatrix) e un operatore pressureGradient ottimizzato. Riduzione fino al 33% delle iterazioni di convergenza e del 30–35% del tempo di calcolo rispetto a PISO.',
    },
    tags: ['C++', 'OpenFOAM', 'Linear Algebra', 'CFD', 'Numerical Methods'],
  },
  {
    id: 'reddit-nlp-rag',
    code: 'MOD-08',
    origin: 'university',
    domain: 'ai',
    domainLabel: 'NLP & LLMS',
    year: '2024-25',
    title: {
      en: 'Large-Scale NLP, Semantic Clustering & RAG on Reddit Data',
      it: 'Large-Scale NLP, Clustering Semantico & RAG su Dati Reddit',
    },
    summary: {
      en: 'Large-scale NLP pipeline on the BitTensor Subnet 13 Reddit corpus: semantic clustering (SentenceTransformers + UMAP + HDBSCAN), BM25/PyTerrier search engine paired with a RAG pipeline and voice-enabled Tkinter GUI (Whisper + TTS), subreddit classification (SVM, BiLSTM+Attention, fine-tuned RoBERTa), 7 quantized LLMs evaluation, and toxicity detection vs. Perspective API.',
      it: 'Pipeline NLP su larga scala sul dataset Reddit BitTensor Subnet 13: clustering semantico (SentenceTransformers + UMAP + HDBSCAN), motore di ricerca BM25/PyTerrier con RAG e GUI vocale Tkinter (Whisper + TTS), classificazione subreddit (SVM, BiLSTM+Attention, RoBERTa fine-tuned), valutazione di 7 LLM quantizzati e toxicity detection vs. Perspective API.',
    },
    tags: ['Python', 'Hugging Face', 'PyTerrier', 'Whisper', 'RAG / LLMs'],
    repoUrl: 'https://github.com/Nizare7/NLP_Project',
  },
  {
    id: 'smbud-kickstarter-elasticsearch',
    code: 'MOD-09',
    origin: 'university',
    domain: 'ai',
    domainLabel: 'BIG DATA // SEARCH',
    year: '2024-25',
    title: {
      en: 'Big Data Indexing & Analytics on Kickstarter with Elasticsearch',
      it: 'Indicizzazione & Analytics Big Data su Kickstarter con Elasticsearch',
    },
    summary: {
      en: 'Indexed and analyzed 20,632 Kickstarter crowdfunding campaigns in Elasticsearch using bucket/metric aggregations, custom feature engineering, function_score ranking, scripted queries, and more_like_this semantic similarity across 20 analytical queries.',
      it: 'Indicizzazione e analisi di 20.632 campagne Kickstarter su Elasticsearch tramite aggregazioni bucket/metric, feature engineering temporale e testuale, ranking con function_score, scripted queries e similarità semantica more_like_this su 20 query analitiche.',
    },
    tags: ['Elasticsearch', 'Big Data', 'Search & Ranking', 'Data Analytics'],
    repoUrl: 'https://github.com/Nizare7/SMBUD_2024-25',
  },
  {
    id: 'sehpc-eco-city-commute',
    code: 'MOD-10',
    origin: 'university',
    domain: 'swe',
    domainLabel: 'SYSTEM ARCHITECTURE',
    year: '2023-24',
    title: {
      en: 'Eco-City Commute (ECC) — RASD & System Design',
      it: 'Eco-City Commute (ECC) — RASD & System Design',
    },
    summary: {
      en: 'M.Sc. Software Engineering for HPC project: authored the formal Requirements Analysis & Specification Document (RASD) and Design Document (DD) for a high-performance sustainable urban mobility platform featuring a Three-Tier model, Worker Pooling for path-finding, Kappa Architecture for real-time streaming, and partitioned storage.',
      it: 'Progetto di Software Engineering for HPC: redazione formale di Requirements Analysis & Specification Document (RASD) e Design Document (DD) per una piattaforma ad alte prestazioni di mobilità urbana sostenibile con architettura Three-Tier, Worker Pooling per il routing, Kappa Architecture per streaming real-time e database partizionati.',
    },
    tags: ['System Design', 'RASD & DD', 'Kappa Architecture', 'Distributed Systems'],
    repoUrl: 'https://github.com/Nizare7/SEHPC_Project_RASD_DD',
  },
  {
    id: 'sehpc-devops-part1-gtest',
    code: 'MOD-11',
    origin: 'university',
    domain: 'swe',
    domainLabel: 'TESTING // C++',
    year: '2023-24',
    title: {
      en: 'SEHPC DevOps (Part 1) — Automated Google Test Bug-Hunting',
      it: 'SEHPC DevOps (Parte 1) — Automated Bug-Hunting con Google Test',
    },
    summary: {
      en: 'Designed and automated an exhaustive C++ unit-testing suite using CMake and Google Test to validate a black-box matrix multiplication library, successfully uncovering all 20 injected edge-case and structural bugs across boundary conditions, dimensions, and numerical values.',
      it: 'Progettazione e automazione di una suite di unit test in C++ con CMake e Google Test per validare una libreria black-box di moltiplicazione matriciale, individuando tutti i 20 bug strutturali e di boundary condition presenti.',
    },
    tags: ['C++', 'Google Test', 'CMake', 'Automated Testing'],
    repoUrl: 'https://github.com/Nizare7/SEHPC_DevOps_ElZiani_Fonnesu_Grassi',
  },
  {
    id: 'sehpc-devops-part2-galileo100',
    code: 'MOD-12',
    origin: 'university',
    domain: 'hpc',
    domainLabel: 'HPC // DEVOPS',
    year: '2023-24',
    title: {
      en: 'SEHPC DevOps (Part 2) — Singularity & SLURM CI/CD on Galileo100',
      it: 'SEHPC DevOps (Parte 2) — Pipeline CI/CD Singularity & SLURM su Galileo100',
    },
    summary: {
      en: 'Built an end-to-end GitHub Actions CI/CD workflow for an MPI parallel matrix-multiplication application: automated build and testing, cached Singularity container image generation, registry push via GitHub Secrets, and remote SLURM batch job submission on CINECA Galileo100.',
      it: 'Pipeline CI/CD end-to-end con GitHub Actions per un’applicazione parallela MPI di moltiplicazione matriciale: build e test automatici, creazione dell’immagine container Singularity con caching, push su registry tramite GitHub Secrets e sottomissione remota di job batch SLURM su CINECA Galileo100.',
    },
    tags: ['MPI', 'GitHub Actions', 'Singularity', 'SLURM', 'Galileo100'],
    repoUrl: 'https://github.com/Nizare7/SEHPC_DevOps_Part2_ElZiani_Fonnesu_Grassi',
  },
  {
    id: 'iot-esp32-lorawan',
    code: 'MOD-13',
    origin: 'university',
    domain: 'iot',
    domainLabel: 'IOT & NETWORKS',
    year: '2024-25',
    title: {
      en: 'IoT Telemetry, Protocol Sniffing & LoRaWAN Modeling',
      it: 'Telemetria IoT, Packet Sniffing & Modellazione LoRaWAN',
    },
    summary: {
      en: 'Four IoT engineering modules: (1) duty-cycled ESP32 + HC-SR04 parking node over ESP-NOW simulated on Wokwi with deep-sleep power optimization; (2) Wireshark packet capture & energy modeling of CoAP, MQTT, and MQTT-SN traffic; (3) Node-RED MQTT pipelines integrated with ThingSpeak and CSV logging; (4) LoRaWAN spreading-factor analysis and LoRaSim network simulations.',
      it: 'Quattro moduli progettuali IoT: (1) nodo parcheggio ESP32 + HC-SR04 su ESP-NOW simulato su Wokwi con ottimizzazione deep-sleep; (2) analisi pacchetti con Wireshark e modellazione energetica su CoAP, MQTT e MQTT-SN; (3) flussi MQTT su Node-RED integrati con ThingSpeak e log CSV; (4) dimensionamento LoRaWAN e simulazioni di rete con LoRaSim.',
    },
    tags: ['ESP32 / Wokwi', 'MQTT / CoAP', 'LoRaWAN / LoRaSim', 'Node-RED', 'Wireshark'],
    repoUrl: 'https://github.com/Nizare7/IoT_challenges_2024-25',
  },
  {
    id: 'ev-route-planner-c',
    code: 'MOD-14',
    origin: 'university',
    domain: 'hpc',
    domainLabel: 'ALGORITHMS // C',
    year: '2022-23',
    title: {
      en: 'Highway Electric-Car Route Planner in C',
      it: 'Pianificatore Percorsi Autostradali EV in C',
    },
    summary: {
      en: 'Engineered a high-efficiency C route planner for electric-car rental stations along a highway (up to 512 vehicles per station), computing minimum-stop routes with deterministic tie-breaking toward closer stations via custom hash tables, dynamic lists, queues, and BFS-like search under strict time/memory constraints.',
      it: 'Pianificatore in C ad alte prestazioni per stazioni di noleggio auto elettriche in autostrada (fino a 512 veicoli per stazione), con calcolo del percorso a minimo numero di tappe e tie-breaking deterministico verso le stazioni più vicine tramite tabelle hash, liste, code e ricerca BFS-like sotto vincoli stretti di tempo e memoria.',
    },
    tags: ['C', 'Algorithms', 'Data Structures', 'Memory Optimization'],
    repoUrl: 'https://github.com/Nizare7/Algorithm_DataStructure_Project_2023',
  },
  {
    id: 'yaraauto-web-platform',
    code: 'MOD-15',
    origin: 'independent',
    domain: 'web',
    domainLabel: 'FULL-STACK WEB',
    year: '2025-26',
    title: {
      en: 'YaraAuto — Automotive Dealership Web Platform',
      it: 'YaraAuto — Piattaforma Web Concessionaria Auto',
    },
    summary: {
      en: 'Designed, built, and deployed the official web platform for YaraAuto, featuring dynamic vehicle inventory listings, structured technical specifications, and responsive mobile-first UI.',
      it: 'Progettazione, sviluppo e deploy della piattaforma web ufficiale di YaraAuto, con catalogo dinamico dei veicoli disponibili, schede tecniche strutturate e interfaccia responsive mobile-first.',
    },
    tags: ['HTML / CSS', 'JavaScript', 'GitHub Pages', 'Web Design'],
    repoUrl: 'https://github.com/Nizare7/yaraauto',
    demoUrl: 'https://yaraauto.it',
  },
  {
    id: 'lazyqrcode-web',
    code: 'MOD-16',
    origin: 'independent',
    domain: 'web',
    domainLabel: 'WEB APPLICATION',
    year: '2026',
    title: {
      en: 'lazyqrcode — Custom QR Code Web Application',
      it: 'lazyqrcode — Web App Generazione QR Code Personalizzati',
    },
    summary: {
      en: 'Web application that generates customized QR codes with custom colors, embedded logos, and visual themes, independently designed, engineered, and deployed.',
      it: 'Applicazione web per generare QR code personalizzati con colori, loghi integrati e temi visivi, progettata, sviluppata e rilasciata in autonomia.',
    },
    tags: ['TypeScript', 'JavaScript', 'HTML / CSS', 'Web App'],
    demoUrl: 'https://lazyqrcode.netlify.app',
  },
  {
    id: 'te-hardware-portfolio',
    code: 'MOD-17',
    origin: 'independent',
    domain: 'web',
    domainLabel: 'PORTFOLIO // UI',
    year: '2026',
    title: {
      en: 'Hardware-Inspired Engineering Portfolio',
      it: 'Portfolio Ingegneristico Hardware-Inspired',
    },
    summary: {
      en: 'Interactive personal portfolio collecting university and independent engineering projects, featuring tactile mechanical UI controls, synthesized Web Audio feedback, and bilingual EN/IT telemetry.',
      it: 'Portfolio personale interattivo che raccoglie i progetti universitari e indipendenti, dotato di controlli meccanici tattili, feedback sonoro sintetizzato via Web Audio e telemetria bilingue EN/IT.',
    },
    tags: ['Astro', 'React', 'TypeScript', 'Tailwind CSS', 'Web Audio API'],
    repoUrl: 'https://github.com/Nizare7',
  },
];
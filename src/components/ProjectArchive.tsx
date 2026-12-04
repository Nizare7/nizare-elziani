import React, { useState, useEffect, useLayoutEffect, useMemo, useRef } from 'react';
import { ArrowUpRight, FolderGit2, Search, X } from 'lucide-react';
import {
  PROJECTS,
  DOMAIN_COLORS,
  type ProjectOrigin,
  type ProjectItem,
} from '../data/projects';
import { getStoredLang, toSga, type Lang } from '../i18n/translations';
import { sfx } from '../utils/sound';

// Angoli polari esatti rispetto al centro della manopola (0° = ore 12, senso orario)
const ORIGINS: {
  id: ProjectOrigin;
  angle: number;
  shortLabel: string;
  label: { en: string; it: string };
}[] = [
  {
    id: 'all',
    angle: 180, // Ore 6 (basso)
    shortLabel: 'ALL',
    label: { en: 'ALL', it: 'ALL' },
  },
  {
    id: 'university',
    angle: 300, // Ore 10 (alto-sinistra)
    shortLabel: 'UNI',
    label: { en: 'UNIVERSITY', it: 'UNIVERSITY' },
  },
  {
    id: 'independent',
    angle: 60, // Ore 2 (alto-destra)
    shortLabel: 'IND',
    label: { en: 'INDEPENDENT', it: 'INDEPENDENT' },
  },
];

interface SourceRect {
  left: number;
  top: number;
  width: number;
  height: number;
}

export default function ProjectArchive() {
  const [lang, setLang] = useState<Lang>('en');
  const [selectedOrigin, setSelectedOrigin] = useState<ProjectOrigin>('all');
  const [dialAngle, setDialAngle] = useState<number>(180);
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);
  const [sourceRect, setSourceRect] = useState<SourceRect | null>(null);
  const [backdropVisible, setBackdropVisible] = useState(false);
  const [isClosing, setIsClosing] = useState(false);
  const [query, setQuery] = useState('');

  const tr = (text: string) => (lang === 'sga' ? toSga(text) : text);
  const baseLang: 'en' | 'it' = lang === 'it' ? 'it' : 'en';

  const cardRefs = useRef<Record<string, HTMLElement | null>>({});
  const sheetRef = useRef<HTMLDivElement | null>(null);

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

  // FLIP preciso al pixel prima del paint del browser
  useLayoutEffect(() => {
    const sheet = sheetRef.current;
    if (!activeProject || !sheet || isClosing) return;

    if (!sourceRect) {
      setBackdropVisible(true);
      return;
    }

    sheet.style.transition = 'none';
    sheet.style.transform = 'none';
    const target = sheet.getBoundingClientRect();

    const dx = sourceRect.left - target.left;
    const dy = sourceRect.top - target.top;
    const sx = sourceRect.width / target.width;
    const sy = sourceRect.height / target.height;

    sheet.style.transformOrigin = 'top left';
    sheet.style.transform = `translate3d(${dx}px, ${dy}px, 0) scale(${sx}, ${sy})`;
    sheet.style.opacity = '1';

    sheet.getBoundingClientRect();

    const raf = requestAnimationFrame(() => {
      setBackdropVisible(true);
      sheet.style.transition =
        'transform 360ms cubic-bezier(0.22, 1, 0.36, 1), opacity 220ms ease-out';
      sheet.style.transform = 'translate3d(0px, 0px, 0) scale(1, 1)';
    });

    return () => cancelAnimationFrame(raf);
  }, [activeProject]);

  // Blocco scroll + chiusura con ESC
  useEffect(() => {
    if (!activeProject) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        handleCloseModal();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeProject, isClosing]);

  const counts = useMemo(() => {
    return {
      all: PROJECTS.length,
      university: PROJECTS.filter((p) => p.origin === 'university').length,
      independent: PROJECTS.filter((p) => p.origin === 'independent').length,
    };
  }, []);

  const currentIndex = ORIGINS.findIndex((o) => o.id === selectedOrigin);
  const currentOriginMeta = ORIGINS[currentIndex] ?? ORIGINS[0];

  const handleStepDial = () => {
    const nextIndex = (currentIndex + 1) % ORIGINS.length;
    const nextOrigin = ORIGINS[nextIndex].id;
    sfx.playDialDetent(nextIndex);
    setSelectedOrigin(nextOrigin);
    setDialAngle((prev) => prev + 120);
  };

  const handleSelectDirectOrigin = (origin: ProjectOrigin, targetIndex: number) => {
    if (origin === selectedOrigin) return;
    const stepDiff = (targetIndex - currentIndex + 3) % 3;
    sfx.playDialDetent(targetIndex);
    setSelectedOrigin(origin);
    setDialAngle((prev) => prev + stepDiff * 120);
  };

  const handleOpenProject = (project: ProjectItem, el: HTMLElement | null) => {
    sfx.playClick(500);
    if (el) {
      const r = el.getBoundingClientRect();
      setSourceRect({
        left: r.left,
        top: r.top,
        width: r.width,
        height: r.height,
      });
    } else {
      setSourceRect(null);
    }
    setBackdropVisible(false);
    setIsClosing(false);
    setActiveProject(project);
  };

  const handleCloseModal = () => {
    if (!activeProject || isClosing) return;
    sfx.playClick(340);
    setIsClosing(true);
    setBackdropVisible(false);

    const sheet = sheetRef.current;
    const originEl = cardRefs.current[activeProject.id];

    if (sheet && originEl) {
      sheet.style.transition = 'none';
      sheet.style.transform = 'translate3d(0px, 0px, 0) scale(1, 1)';
      const current = sheet.getBoundingClientRect();
      const dest = originEl.getBoundingClientRect();

      const dx = dest.left - current.left;
      const dy = dest.top - current.top;
      const sx = dest.width / current.width;
      const sy = dest.height / current.height;

      sheet.getBoundingClientRect();

      requestAnimationFrame(() => {
        sheet.style.transformOrigin = 'top left';
        sheet.style.transition =
          'transform 300ms cubic-bezier(0.32, 0, 0.2, 1), opacity 260ms ease-in';
        sheet.style.transform = `translate3d(${dx}px, ${dy}px, 0) scale(${sx}, ${sy})`;
        sheet.style.opacity = '0';
      });
    }

    setTimeout(() => {
      setActiveProject(null);
      setSourceRect(null);
      setIsClosing(false);
    }, 310);
  };

  const filteredProjects = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PROJECTS.filter((project) => {
      const matchesOrigin =
        selectedOrigin === 'all' || project.origin === selectedOrigin;
      if (!matchesOrigin) return false;
      if (!q) return true;

      const haystack = [
        project.code,
        project.domainLabel,
        project.origin,
        project.title[baseLang],
        project.summary[baseLang],
        ...project.tags,
      ]
        .join(' ')
        .toLowerCase();

      return haystack.includes(q);
    });
  }, [selectedOrigin, query, baseLang]);

  return (
    <div>
      {/* Console Controllo: Manopola TE a Triangolo (allineamento polare esatto) + Ricerca */}
      <div className="border-2 border-[#181818] bg-[#F7F7F5] p-4 sm:p-5 mb-6 te-shadow">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-5">
          {/* Gruppo Manopola Teenage Engineering */}
          <div className="flex items-center gap-5">
            <div className="relative w-36 h-28 flex items-center justify-center select-none">
              {/* Tacche radiali, pallini LED ed etichette posizionati sullo stesso raggio polare */}
              {ORIGINS.map((item, idx) => {
                const isActive = selectedOrigin === item.id;
                return (
                  <React.Fragment key={item.id}>
                    {/* Lineetta radiale esatta sul raggio tra 28px e 34px dal centro */}
                    <span
                      aria-hidden="true"
                      style={{
                        transform: `rotate(${item.angle}deg) translateY(-31px)`,
                      }}
                      className={`pointer-events-none absolute w-[1.5px] h-2 transition-colors ${
                        isActive ? 'bg-[#FF4F00]' : 'bg-[#181818]/40 dark:bg-white/35'
                      }`}
                    />

                    {/* Pallino LED + Etichetta perfettamente allineati sull'asse radiale */}
                    <button
                      type="button"
                      data-sfx="custom"
                      onClick={() => handleSelectDirectOrigin(item.id, idx)}
                      style={{
                        transform: `rotate(${item.angle}deg) translateY(-41px) rotate(${-item.angle}deg)`,
                      }}
                      className={`absolute font-mono text-[10px] font-bold cursor-pointer transition-colors flex items-center justify-center ${
                        isActive
                          ? 'text-[#FF4F00]'
                          : 'text-[#6E6E6A] hover:text-[#181818]'
                      }`}
                    >
                      {/* Pallino LED esatto al centro della coordinata polare */}
                      <span
                        className={`w-1.5 h-1.5 rounded-full border transition-all ${
                          isActive
                            ? 'bg-[#FF4F00] border-[#181818] shadow-[0_0_5px_#FF4F00]'
                            : 'bg-[#181818]/20 dark:bg-[#121316] border-[#181818]/60 dark:border-[#5C6066]'
                        }`}
                      />
                      {/* Testo posizionato lateralmente/sotto rispetto al pallino */}
                      <span
                        className={`absolute whitespace-nowrap ${
                          item.id === 'university'
                            ? 'right-3'
                            : item.id === 'independent'
                            ? 'left-3'
                            : 'top-2.5'
                        }`}
                      >
                        {tr(item.shortLabel)}
                      </span>
                    </button>
                  </React.Fragment>
                );
              })}

              {/* Manopola Unibody OP-1 Field centrata esattamente sull'origine polare */}
              <button
                type="button"
                data-sfx="custom"
                onClick={handleStepDial}
                title="Rotate selector: ALL / UNIVERSITY / INDEPENDENT"
                aria-label={`Filter selector: ${tr(currentOriginMeta.label[baseLang])}`}
                className="relative w-12 h-12 rounded-full border-2 border-[#181818] bg-[#FF4F00] shadow-[2px_2px_0px_#181818] dark:shadow-[2px_2px_0px_#000000] cursor-pointer flex items-center justify-center focus:outline-none hover:brightness-105 transition-[filter]"
              >
                {/* Incavo circolare stile OP-1 (livello inferiore) */}
                <span
                  className="relative z-0 w-6 h-6 rounded-full border border-[#181818]/45 bg-[#E64500] shadow-[inset_0_2px_3px_rgba(0,0,0,0.38)] pointer-events-none"
                  aria-hidden="true"
                />

                {/* Corona rotante in primo piano (z-10) con trattino bianco arrotondato */}
                <span
                  style={{ transform: `rotate(${dialAngle}deg)` }}
                  className="absolute inset-0 z-10 rounded-full transition-transform duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] pointer-events-none"
                >
                  <span className="absolute top-[0.5px] left-1/2 -translate-x-1/2 w-[5px] h-[11.5px] rounded-full bg-[#FFFFFF] border border-[#181818]" />
                </span>
              </button>
            </div>

            <div className="border-l border-[#181818]/20 pl-4 font-mono">
              <span className="block text-[10px] text-[#6E6E6A] uppercase tracking-wider">
                {tr('FILTER_MODE // 3-POS')}
              </span>
              <div className="flex items-center gap-2 mt-0.5">
                <span className="text-sm sm:text-base font-bold text-[#181818]">
                  {tr(currentOriginMeta.label[baseLang])}
                </span>
                <span className="text-[11px] font-bold px-1.5 py-0.5 bg-[#181818] text-[#88FF88]">
                  {counts[selectedOrigin]}
                </span>
              </div>
              <span className="block text-[10px] text-[#6E6E6A] mt-0.5">
                {tr(baseLang === 'en' ? 'Click dial to rotate' : 'Clicca la manopola per ruotare')}
              </span>
            </div>
          </div>

          {/* Input Ricerca Tecnica */}
          <div className="relative w-full md:w-72">
            <Search
              size={14}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-[#6E6E6A] pointer-events-none"
            />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={tr(
                baseLang === 'en' ? 'FILTER BY TAG / KEYWORD...' : 'FILTRA PER TAG / PAROLA...'
              )}
              aria-label={baseLang === 'en' ? 'Filter projects' : 'Filtra progetti'}
              className="w-full font-mono text-xs pl-8 pr-8 py-2 bg-white text-[#181818] border border-[#181818] focus:outline-none focus:border-[#FF4F00]"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#6E6E6A] hover:text-[#FF4F00] cursor-pointer"
              >
                <X size={14} />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Griglia di Box Minimali */}
      {filteredProjects.length === 0 ? (
        <div className="border-2 border-[#181818] bg-[#F7F7F5] p-8 text-center font-mono te-shadow">
          <p className="text-sm font-bold mb-2">
            {tr(
              baseLang === 'en'
                ? 'NO_MODULE_MATCH // 0 RESULTS FOUND'
                : 'NESSUN_MODULO_TROVATO // 0 RISULTATI'
            )}
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedOrigin('all');
              setDialAngle(180);
              setQuery('');
            }}
            className="mt-2 font-mono text-xs font-bold px-3 py-1.5 bg-[#FF4F00] text-white border border-[#181818] cursor-pointer te-key"
          >
            {tr(baseLang === 'en' ? 'RESET DIAL' : 'AZZERA FILTRI')}
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredProjects.map((project) => {
            const accentColor = DOMAIN_COLORS[project.domain];
            const isCurrentlyOpen = activeProject?.id === project.id && !isClosing;

            return (
              <article
                key={project.id}
                ref={(el) => {
                  cardRefs.current[project.id] = el;
                }}
                onClick={(e) => handleOpenProject(project, e.currentTarget)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleOpenProject(project, e.currentTarget);
                  }
                }}
                className={`group relative border-2 border-[#181818] bg-[#F7F7F5] hover:bg-white dark:hover:bg-[#252523] hover:border-[#FF4F00] hover:shadow-[4px_4px_0px_#FF4F00] dark:hover:shadow-[4px_4px_0px_#000000] te-shadow cursor-pointer flex flex-col justify-between overflow-hidden transition-[background-color,border-color,box-shadow] duration-200 ${
                  isCurrentlyOpen ? 'invisible' : 'visible'
                }`}
              >
                <div className="p-4 flex flex-col justify-between flex-1 gap-4">
                  {/* Top: solo codice e anno */}
                  <div className="flex items-center justify-between gap-2 font-mono text-[11px]">
                    <span className="font-bold bg-[#181818] text-white px-2 py-0.5 group-hover:bg-[#FF4F00] transition-colors">
                      {tr(project.code)}
                    </span>
                    <span className="text-[#6E6E6A]">{project.year}</span>
                  </div>

                  {/* Centro: solo titolo essenziale */}
                  <h2 className="text-base font-bold leading-snug transition-colors">
                    {tr(project.title[baseLang])}
                  </h2>

                  {/* Bottom: solo tasto SOURCE */}
                  <div
                    className="pt-2.5 border-t border-[#181818]/15 flex items-center justify-between"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <span className="font-mono text-[10px] text-[#6E6E6A] group-hover:text-[#FF4F00] uppercase tracking-wider transition-colors">
                      {tr(baseLang === 'en' ? 'OPEN SPEC +' : 'APRI SCHEDA +')}
                    </span>

                    {project.repoUrl && (
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-mono text-[11px] font-bold px-2.5 py-1 bg-white text-[#181818] hover:bg-[#EAEAE6] border border-[#181818] te-key inline-flex items-center gap-1"
                      >
                        <FolderGit2 size={13} className="text-[#FF4F00]" />
                        <span>{tr('SOURCE')}</span>
                      </a>
                    )}
                  </div>
                </div>

                {/* Barra colorata in basso: due layer sovrapposti senza sub-pixel bleed */}
                <div
                  className="relative h-[4px] w-full overflow-hidden"
                  aria-hidden="true"
                >
                  <span
                    style={{ backgroundColor: accentColor }}
                    className="absolute inset-0 block"
                  />
                  <span className="absolute inset-y-0 left-0 w-0 group-hover:w-full bg-[#FF4F00] transition-[width] duration-300 ease-out" />
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* SCHEDA ESPANSA CON MORPH FLIP ESATTO DALLA BOX AL CENTRO */}
      {activeProject && (
        <div
          onClick={handleCloseModal}
          className={`fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 transition-[background-color,backdrop-filter] duration-300 ease-out ${
            backdropVisible
              ? 'bg-[#181818]/55 backdrop-blur-md'
              : 'bg-[#181818]/0 backdrop-blur-none'
          }`}
        >
          <div
            ref={sheetRef}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-sheet-title"
            className="relative w-full max-w-2xl border-2 border-[#181818] bg-[#F7F7F5] shadow-[8px_8px_0px_#181818] overflow-hidden will-change-transform"
          >
            {/* Barra colorata superiore della macro-materia */}
            <div
              style={{ backgroundColor: DOMAIN_COLORS[activeProject.domain] }}
              className="h-1.5 w-full border-b border-[#181818]"
            />

            <div className="p-5 sm:p-7">
              {/* Header Scheda con X nera -> arancione (mai bianca) */}
              <div className="flex items-start justify-between gap-3 pb-3 mb-4 border-b border-[#181818]/20">
                <div className="flex flex-wrap items-center gap-2 font-mono text-xs pt-1">
                  <span className="font-bold bg-[#181818] text-white px-2 py-0.5">
                    {tr(activeProject.code)}
                  </span>
                  <span className="font-bold text-[#FF4F00]">
                    {tr(activeProject.domainLabel)}
                  </span>
                  <span className="text-[#6E6E6A]">// {activeProject.year}</span>
                  <span className="px-1.5 py-0.5 border border-[#181818] bg-white text-[10px] font-bold uppercase">
                    {tr(activeProject.origin)}
                  </span>
                </div>

                <button
                  type="button"
                  data-sfx="custom"
                  onClick={handleCloseModal}
                  title={baseLang === 'en' ? 'Close' : 'Chiudi'}
                  aria-label={baseLang === 'en' ? 'Close' : 'Chiudi'}
                  className="w-8 h-8 shrink-0 bg-[#181818] text-white hover:bg-[#FF4F00] active:bg-[#FF4F00] active:translate-x-[1px] active:translate-y-[1px] border border-[#181818] cursor-pointer flex items-center justify-center transition-colors"
                >
                  <X size={16} />
                </button>
              </div>

              {/* Titolo & Descrizione Completa */}
              <h2
                id="project-sheet-title"
                className="text-xl sm:text-2xl font-bold leading-snug mb-3"
              >
                {tr(activeProject.title[baseLang])}
              </h2>

              <p className="text-sm sm:text-base text-[#181818]/85 leading-relaxed mb-6">
                {tr(activeProject.summary[baseLang])}
              </p>

              {/* Tag Tecnologici */}
              <div className="mb-6">
                <span className="block font-mono text-[10px] font-bold text-[#6E6E6A] uppercase tracking-wider mb-2">
                  {tr('TECH_STACK // MODULES')}
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {activeProject.tags.map((tag) => (
                    <span
                      key={tag}
                      className="font-mono text-xs px-2.5 py-1 bg-white border border-[#181818]"
                    >
                      {tr(tag)}
                    </span>
                  ))}
                </div>
              </div>

              {/* Footer Scheda con SOURCE & LIVE */}
              <div className="pt-4 border-t border-[#181818]/20 flex flex-wrap items-center justify-between gap-3">
                <span className="font-mono text-[11px] text-[#6E6E6A]">
                  {tr(`SPEC_SHEET // ${activeProject.id.toUpperCase()}`)}
                </span>

                <div className="flex items-center gap-2.5">
                  {activeProject.repoUrl ? (
                    <a
                      href={activeProject.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono text-xs font-bold px-3.5 py-2 bg-white text-[#181818] hover:bg-[#EAEAE6] border border-[#181818] te-key inline-flex items-center gap-1.5"
                    >
                      <FolderGit2 size={15} className="text-[#FF4F00]" />
                      <span>{tr('SOURCE')}</span>
                    </a>
                  ) : (
                    <span className="font-mono text-[11px] font-bold px-3 py-2 bg-[#181818]/5 dark:bg-[#121316] text-[#525450] dark:text-[#A0A5AE] border border-dashed border-[#181818]/45 dark:border-[#5C6066] inline-flex items-center gap-2 select-none">
                      <span
                        aria-hidden="true"
                        className="w-1.5 h-1.5 rounded-full bg-[#181818]/30 dark:bg-white/25"
                      />
                      <span>{tr('PRIVATE_REPO')}</span>
                    </span>
                  )}
                  {activeProject.demoUrl && (
                    <a
                      href={activeProject.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono text-xs font-bold px-3.5 py-2 bg-[#181818] text-white border border-[#FF4F00] te-key inline-flex items-center gap-1.5"
                    >
                      <span>{tr('LIVE DEMO')}</span>
                      <ArrowUpRight size={15} className="text-[#FF4F00]" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
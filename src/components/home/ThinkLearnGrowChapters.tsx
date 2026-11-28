import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { brandConfig } from '../../config/brandConfig';
import { NeuralEvolutionCanvas } from '../NeuralEvolutionCanvas';

export const ThinkLearnGrowChapters: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeChapter, setActiveChapter] = useState(0);
  const [scrollStage, setScrollStage] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const scrollable = Math.max(1, el.offsetHeight - window.innerHeight);
      const passed = Math.min(Math.max(-rect.top, 0), scrollable);
      const ratio = passed / scrollable; // 0 .. 1
      const continuous = ratio * 2; // 0 -> 2 across 3 chapters
      setScrollStage(continuous);

      if (ratio < 0.34) setActiveChapter(0);
      else if (ratio < 0.68) setActiveChapter(1);
      else setActiveChapter(2);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const chapters = brandConfig.chapters;
  const current = chapters[activeChapter] || chapters[0];

  const jumpToChapter = (idx: number) => {
    setActiveChapter(idx);
    setScrollStage(idx);
    const el = sectionRef.current;
    if (!el || window.innerWidth < 1024) return;
    const scrollable = Math.max(1, el.offsetHeight - window.innerHeight);
    const targetTop =
      el.getBoundingClientRect().top + window.scrollY + (idx / 2) * scrollable;
    window.scrollTo({ top: targetTop, behavior: 'smooth' });
  };

  return (
    <section
      ref={sectionRef}
      aria-label="Think. Learn. Grow. Methodology Story"
      className="bg-[#101B2D] text-[#EBE5D9] relative"
    >
      {/* Desktop Sticky Scroll Experience */}
      <div className="hidden lg:block min-h-[245vh] relative">
        <div className="sticky top-0 h-screen flex items-center overflow-hidden">
          <div className="mx-auto w-full max-w-[1260px] px-8 grid grid-cols-12 gap-12 items-center pt-16">
            {/* Left Narrative Column */}
            <div className="col-span-6 space-y-8">
              <div className="flex items-center gap-4">
                {chapters.map((chap, idx) => (
                  <button
                    key={chap.id}
                    type="button"
                    onClick={() => jumpToChapter(idx)}
                    className={`text-xs font-medium tracking-wider uppercase pb-2 border-b-2 transition-all cursor-pointer ${
                      activeChapter === idx
                        ? 'text-[#FAF8F4] border-[#C1AB87]'
                        : 'text-[#EBE5D9]/45 border-transparent hover:text-[#EBE5D9]/80'
                    }`}
                  >
                    {chap.number} · {chap.word}
                  </button>
                ))}
              </div>

              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="space-y-5"
              >
                <h2 className="font-serif text-[clamp(3.25rem,5.2vw,4.75rem)] leading-[0.98] font-medium text-[#FAF8F4]">
                  {current.word}
                </h2>
                <p className="text-xl sm:text-2xl font-light text-[#EBE5D9]/90 leading-snug max-w-xl">
                  {current.title}
                </p>
                <p className="text-sm sm:text-base text-[#EBE5D9]/72 leading-relaxed max-w-lg">
                  {current.description}
                </p>

                <ul className="pt-3 space-y-2.5 border-t border-[#EBE5D9]/12 max-w-lg">
                  {current.pillars.map((pillar, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-3 text-sm text-[#EBE5D9]/80"
                    >
                      <span className="text-xs font-medium text-[#C1AB87] mt-0.5 tabular-nums">
                        0{i + 1}
                      </span>
                      <span>{pillar}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>

              {/* Discreet Chapter Progress Indicator */}
              <div className="pt-2 flex items-center gap-3 max-w-xs">
                <span className="text-[11px] text-[#EBE5D9]/60 tabular-nums">
                  0{activeChapter + 1} / 03
                </span>
                <div className="flex-1 h-[2px] bg-[#EBE5D9]/15 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#C1AB87] transition-all duration-200"
                    style={{ width: `${Math.max(8, (scrollStage / 2) * 100)}%` }}
                  />
                </div>
              </div>
            </div>

            {/* Right Spatial Neural Evolution Stage */}
            <div className="col-span-6 h-[540px] relative rounded-2xl border border-[#EBE5D9]/10 bg-[#0D1727]/60 overflow-hidden">
              <NeuralEvolutionCanvas stageProgress={scrollStage} />
              <div className="absolute bottom-5 left-6 right-6 flex items-center justify-between text-xs text-[#EBE5D9]/65 pointer-events-none">
                <span>
                  {activeChapter === 0
                    ? 'Stage 01 · Unconnected questions & curiosity'
                    : activeChapter === 1
                      ? 'Stage 02 · Coherent conceptual lattice'
                      : 'Stage 03 · Expanded independent mastery'}
                </span>
                <span className="text-[#C1AB87]">{current.word}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile & Tablet Vertical Stacked Experience */}
      <div className="lg:hidden px-6 py-20 space-y-12">
        <div className="space-y-3">
          <span className="text-xs font-medium uppercase tracking-wider text-[#C1AB87]">
            The Core Progression
          </span>
          <h2 className="font-serif text-4xl font-medium text-[#FAF8F4]">
            Think. Learn. Grow.
          </h2>
        </div>

        <div className="h-[280px] rounded-2xl border border-[#EBE5D9]/12 bg-[#0D1727] overflow-hidden">
          <NeuralEvolutionCanvas stageProgress={activeChapter} />
        </div>

        <div className="space-y-8">
          {chapters.map((chap, idx) => (
            <button
              key={chap.id}
              type="button"
              onClick={() => setActiveChapter(idx)}
              className={`w-full text-left p-6 rounded-2xl border transition-colors cursor-pointer ${
                activeChapter === idx
                  ? 'bg-[#192842] border-[#C1AB87]/50'
                  : 'bg-[#101B2D] border-[#EBE5D9]/12'
              }`}
            >
              <div className="text-xs font-medium text-[#C1AB87]">
                {chap.number}
              </div>
              <h3 className="font-serif text-3xl font-medium text-[#FAF8F4] mt-1">
                {chap.word}
              </h3>
              <p className="text-sm text-[#EBE5D9]/85 mt-2 leading-relaxed">
                {chap.title}
              </p>
              <p className="text-xs text-[#EBE5D9]/68 mt-2 leading-relaxed">
                {chap.description}
              </p>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};

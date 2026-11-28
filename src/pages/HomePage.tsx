import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { brandConfig } from '../config/brandConfig';
import { MindSculpture3D, MindStage } from '../components/three/MindSculpture3D';
import { ThinkLearnGrowChapters } from '../components/home/ThinkLearnGrowChapters';
import { ProgramExplorer } from '../components/home/ProgramExplorer';
import { LearningExperienceShowcase } from '../components/home/LearningExperienceShowcase';
import { InteractiveLearningDemo } from '../components/InteractiveLearningDemo';
import { FaqAccordion } from '../components/home/FaqAccordion';

export const HomePage: React.FC = () => {
  const [heroStage, setHeroStage] = useState<MindStage>('think');
  const [activeShiftIdx, setActiveShiftIdx] = useState(0);
  const [audienceTab, setAudienceTab] = useState<'students' | 'parents'>('students');

  const activeShift = brandConfig.learningShifts[activeShiftIdx];
  const audienceData =
    audienceTab === 'students' ? brandConfig.audiences.students : brandConfig.audiences.parents;

  const heroWords: { word: string; stage: MindStage; delay: number }[] = [
    { word: 'Think.', stage: 'think', delay: 0.05 },
    { word: 'Learn.', stage: 'learn', delay: 0.22 },
    { word: 'Grow.', stage: 'grow', delay: 0.39 },
  ];

  return (
    <div>
      {/* SECTION 02 — CINEMATIC HERO */}
      <section className="relative bg-[#EBE5D9] pt-28 sm:pt-32 pb-16 sm:pb-24 overflow-hidden">
        <div className="mx-auto max-w-[1260px] px-6 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
            {/* Left Editorial Typography */}
            <div className="lg:col-span-6 space-y-8">
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                className="text-xs sm:text-sm font-medium tracking-wider uppercase text-[#55657A]"
              >
                {brandConfig.hero.eyebrow}
              </motion.p>

              {/* Sequential Think. Learn. Grow. Masked Reveal */}
              <h1 className="font-serif text-[clamp(3.35rem,6.8vw,6.25rem)] leading-[0.94] font-medium tracking-tight text-[#202F49]">
                {heroWords.map((item) => (
                  <span key={item.word} className="block overflow-hidden pb-1">
                    <motion.span
                      initial={{ y: '105%', opacity: 0 }}
                      animate={{ y: '0%', opacity: 1 }}
                      transition={{
                        duration: 0.85,
                        delay: item.delay,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                      onMouseEnter={() => setHeroStage(item.stage)}
                      className={`inline-block transition-colors duration-300 cursor-default ${
                        heroStage === item.stage ? 'text-[#202F49]' : 'text-[#202F49]/85'
                      }`}
                    >
                      {item.word}
                    </motion.span>
                  </span>
                ))}
              </h1>

              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="text-base sm:text-lg text-[#202F49]/80 leading-relaxed max-w-xl"
              >
                {brandConfig.hero.supportingCopy}
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.58, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-wrap items-center gap-4 pt-1"
              >
                <Link
                  to="/book"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#202F49] text-[#FAF8F4] text-sm font-medium hover:bg-[#101B2D] active:scale-[0.98] transition-all shadow-sm"
                >
                  {brandConfig.hero.primaryCta}
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/programs"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl border border-[#202F49]/22 bg-[#FAF8F4]/70 text-[#202F49] text-sm font-medium hover:bg-[#FAF8F4] transition-colors"
                >
                  {brandConfig.hero.secondaryCta}
                </Link>
              </motion.div>

              {/* Subtle Liquid Glass Observation Card */}
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.75, delay: 0.7, ease: [0.16, 1, 0.3, 1] }}
                className="glass-ivory rounded-xl p-4 sm:p-5 max-w-md flex items-center justify-between gap-4"
              >
                <div>
                  <div className="text-xs font-medium text-[#55657A]">
                    Active Stage · The Mind in Motion
                  </div>
                  <div className="text-sm font-medium text-[#202F49] mt-0.5">
                    {heroStage === 'think'
                      ? 'Think. — Forming independent questions'
                      : heroStage === 'learn'
                        ? 'Learn. — Connecting conceptual structure'
                        : 'Grow. — Expanding intellectual confidence'}
                  </div>
                </div>
                <Link
                  to="/approach"
                  className="text-xs font-medium text-[#202F49] underline underline-offset-4 decoration-[#C1AB87] shrink-0"
                >
                  Philosophy
                </Link>
              </motion.div>
            </div>

            {/* Right 3D Sculpture Viewport */}
            <div className="lg:col-span-6 h-[430px] sm:h-[520px] lg:h-[580px] relative">
              <MindSculpture3D
                activeStage={heroStage}
                onStageChange={setHeroStage}
                theme="ivory"
                showDock
              />
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 03 — TRUST & EDUCATIONAL COMMITMENTS */}
      <section className="bg-[#FAF8F4] border-y border-[#202F49]/10 py-10 sm:py-12">
        <div className="mx-auto max-w-[1260px] px-6 sm:px-8">
          {brandConfig.verifiedMetrics.length > 0 ? (
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
              {brandConfig.verifiedMetrics.map((m) => (
                <div key={m.label} className="space-y-1">
                  <div className="font-serif text-3xl sm:text-4xl font-semibold text-[#202F49] tabular-nums">
                    {m.value}
                  </div>
                  <div className="text-xs font-medium text-[#202F49]">{m.label}</div>
                  <div className="text-xs text-[#55657A]">{m.context}</div>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {brandConfig.commitments.map((item) => (
                <div key={item.index} className="space-y-1.5">
                  <div className="text-xs font-medium text-[#C1AB87] tabular-nums">
                    {item.index}
                  </div>
                  <h2 className="text-sm font-semibold text-[#202F49]">{item.title}</h2>
                  <p className="text-xs text-[#55657A] leading-relaxed">{item.detail}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* SECTION 04 — EDUCATION BEYOND MEMORISATION */}
      <section className="py-24 sm:py-32 bg-[#EBE5D9]">
        <div className="mx-auto max-w-[1260px] px-6 sm:px-8">
          <div className="max-w-3xl space-y-4 mb-14">
            <span className="text-xs font-medium uppercase tracking-wider text-[#55657A]">
              Education Beyond Memorisation
            </span>
            <h2 className="font-serif text-[clamp(2.4rem,4.5vw,4rem)] leading-[1.06] font-medium text-[#202F49]">
              Learning should change the way we think.
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left Shift Selector */}
            <div className="lg:col-span-6 space-y-3">
              {brandConfig.learningShifts.map((shift, idx) => {
                const selected = idx === activeShiftIdx;
                return (
                  <button
                    key={shift.id}
                    type="button"
                    onClick={() => setActiveShiftIdx(idx)}
                    className={`w-full text-left p-5 sm:p-6 rounded-2xl border transition-all cursor-pointer ${
                      selected
                        ? 'bg-[#FAF8F4] border-[#202F49]/25 shadow-sm'
                        : 'bg-[#FAF8F4]/40 border-[#202F49]/8 hover:bg-[#FAF8F4]/75'
                    }`}
                  >
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#55657A]">
                      <span className="line-through opacity-75">{shift.from}</span>
                      <span aria-hidden="true">→</span>
                      <span className="font-semibold text-[#202F49]">{shift.to}</span>
                    </div>
                    <h3 className="font-serif text-xl sm:text-2xl font-medium text-[#202F49] mt-2">
                      {shift.headline}
                    </h3>
                    {selected && (
                      <p className="text-sm text-[#202F49]/78 leading-relaxed mt-2.5">
                        {shift.explanation}
                      </p>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Right Convergence Visual: Fragments -> Coherent Geometric Structure */}
            <div className="lg:col-span-6">
              <div className="rounded-2xl bg-[#FAF8F4] border border-[#202F49]/12 p-8 sm:p-10 space-y-6">
                <div className="flex items-center justify-between text-xs text-[#55657A]">
                  <span>Conceptual Emergence</span>
                  <span className="tabular-nums font-medium text-[#202F49]">
                    0{activeShiftIdx + 1} / 04
                  </span>
                </div>

                <div className="h-[290px] flex items-center justify-center">
                  <svg
                    viewBox="0 0 340 260"
                    className="w-full h-full max-w-[340px]"
                    fill="none"
                    aria-label="Diagram illustrating scattered ideas converging into structured understanding"
                  >
                    {/* Subtle reference octagon */}
                    <polygon
                      points="170,32 238,62 268,130 238,198 170,228 102,198 72,130 102,62"
                      stroke="#202F49"
                      strokeOpacity={0.08 + activeShiftIdx * 0.08}
                      strokeWidth="1"
                    />

                    {/* Inner connecting lattice strengthens as shift progresses */}
                    {[
                      [170, 56, 234, 130],
                      [234, 130, 170, 204],
                      [170, 204, 106, 130],
                      [106, 130, 170, 56],
                      [170, 56, 170, 204],
                      [106, 130, 234, 130],
                    ].map(([x1, y1, x2, y2], i) => {
                      const spread = (3 - activeShiftIdx) * 14;
                      return (
                        <line
                          key={i}
                          x1={x1 + (i % 2 === 0 ? -spread * 0.25 : spread * 0.25)}
                          y1={y1}
                          x2={x2}
                          y2={y2}
                          stroke={i >= 4 ? '#C1AB87' : '#202F49'}
                          strokeOpacity={0.18 + activeShiftIdx * 0.24}
                          strokeWidth="1.4"
                          style={{ transition: 'all 450ms cubic-bezier(0.16, 1, 0.3, 1)' }}
                        />
                      );
                    })}

                    {/* Focal nodes */}
                    {[
                      { cx: 170, cy: 56, ox: -22, oy: -14 },
                      { cx: 234, cy: 130, ox: 24, oy: -12 },
                      { cx: 170, cy: 204, ox: 18, oy: 18 },
                      { cx: 106, cy: 130, ox: -26, oy: 10 },
                      { cx: 170, cy: 130, ox: 0, oy: 0, core: true },
                    ].map((pt, idx) => {
                      const t = (3 - activeShiftIdx) / 3;
                      const x = pt.cx + pt.ox * t;
                      const y = pt.cy + pt.oy * t;
                      return (
                        <circle
                          key={idx}
                          cx={x}
                          cy={y}
                          r={pt.core ? 9 + activeShiftIdx * 1.5 : 6}
                          fill={pt.core ? '#C1AB87' : '#202F49'}
                          style={{ transition: 'all 450ms cubic-bezier(0.16, 1, 0.3, 1)' }}
                        />
                      );
                    })}
                  </svg>
                </div>

                <div className="pt-4 border-t border-[#202F49]/10 flex items-center justify-between text-xs text-[#55657A]">
                  <span>{activeShift.from}</span>
                  <span className="font-medium text-[#202F49]">{activeShift.to}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 05 — THINK. LEARN. GROW. IMMERSIVE EXPERIENCE */}
      <ThinkLearnGrowChapters />

      {/* SECTION 06 — THE MANTHAN MINDS DIFFERENCE (ASYMMETRIC EDITORIAL BENTO) */}
      <section className="py-24 sm:py-32 bg-[#EBE5D9]">
        <div className="mx-auto max-w-[1260px] px-6 sm:px-8">
          <div className="max-w-2xl mb-14 space-y-3">
            <span className="text-xs font-medium uppercase tracking-wider text-[#55657A]">
              The Manthan Minds Difference
            </span>
            <h2 className="font-serif text-[clamp(2.25rem,4vw,3.5rem)] leading-[1.08] font-medium text-[#202F49]">
              Designed around depth, dialogue, and clarity.
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {brandConfig.differentiators.map((diff) => {
              const isNavy = diff.treatment === 'glass';
              return (
                <div
                  key={diff.id}
                  className={`${diff.span} rounded-2xl p-8 sm:p-9 flex flex-col justify-between min-h-[260px] transition-colors ${
                    isNavy
                      ? 'bg-[#202F49] text-[#EBE5D9]'
                      : 'bg-[#FAF8F4] text-[#202F49] border border-[#202F49]/12'
                  }`}
                >
                  <div className="space-y-4">
                    <div
                      className={`text-xs font-medium ${
                        isNavy ? 'text-[#C1AB87]' : 'text-[#55657A]'
                      }`}
                    >
                      {diff.kicker}
                    </div>
                    <h3 className="font-serif text-2xl sm:text-3xl font-medium leading-tight">
                      {diff.title}
                    </h3>
                    <p
                      className={`text-sm leading-relaxed max-w-xl ${
                        isNavy ? 'text-[#EBE5D9]/80' : 'text-[#202F49]/76'
                      }`}
                    >
                      {diff.description}
                    </p>
                  </div>

                  {/* Distinct architectural visual cue per tile */}
                  {diff.treatment === 'editorial' && (
                    <div className="mt-8 pt-5 border-t border-[#202F49]/10 flex items-center justify-between text-xs text-[#55657A]">
                      <span>1-on-1 & Small Cohort Mentorship</span>
                      <span className="font-serif italic text-base text-[#202F49]">
                        Observation before instruction
                      </span>
                    </div>
                  )}

                  {diff.treatment === 'diagram' && (
                    <div className="mt-6 flex items-center gap-3 text-xs text-[#55657A]">
                      <span className="px-2.5 py-1 rounded bg-[#EBE5D9] text-[#202F49] font-medium">
                        Intuition
                      </span>
                      <span>→</span>
                      <span className="px-2.5 py-1 rounded bg-[#EBE5D9] text-[#202F49] font-medium">
                        Structure
                      </span>
                      <span>→</span>
                      <span className="px-2.5 py-1 rounded bg-[#202F49] text-[#FAF8F4] font-medium">
                        Notation
                      </span>
                    </div>
                  )}

                  {diff.treatment === 'glass' && (
                    <div className="mt-6 rounded-xl glass-midnight p-4 text-xs text-[#EBE5D9]/85">
                      “Why might this pattern still hold if we doubled the scale?”
                    </div>
                  )}

                  {diff.treatment === 'geometry' && (
                    <div className="mt-6 flex items-center justify-between text-xs text-[#55657A]">
                      <span>Visual · Algebraic · Verbal Transfer</span>
                      <svg width="48" height="24" viewBox="0 0 48 24" fill="none" aria-hidden="true">
                        <circle cx="10" cy="12" r="4" stroke="#202F49" strokeWidth="1.2" />
                        <line x1="14" y1="12" x2="34" y2="12" stroke="#C1AB87" strokeWidth="1.2" />
                        <polygon points="38,7 44,17 32,17" stroke="#202F49" strokeWidth="1.2" />
                      </svg>
                    </div>
                  )}

                  {diff.treatment === 'pacing' && (
                    <div className="mt-6 space-y-2">
                      <div className="h-1.5 w-full rounded-full bg-[#EBE5D9] overflow-hidden">
                        <div className="h-full w-3/4 bg-[#202F49] rounded-full" />
                      </div>
                      <div className="flex justify-between text-[11px] text-[#55657A]">
                        <span>Diagnostic Baseline</span>
                        <span>Milestone Reflections</span>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 07 — INTERACTIVE PROGRAM EXPLORER */}
      <section className="py-24 sm:py-32 bg-[#EBE5D9] border-t border-[#202F49]/10">
        <div className="mx-auto max-w-[1260px] px-6 sm:px-8 space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl space-y-3">
              <span className="text-xs font-medium uppercase tracking-wider text-[#55657A]">
                Program Explorer
              </span>
              <h2 className="font-serif text-[clamp(2.25rem,4vw,3.5rem)] leading-[1.08] font-medium text-[#202F49]">
                Pathways built for every stage of intellectual growth.
              </h2>
            </div>
            <Link
              to="/programs"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#202F49] underline underline-offset-4 decoration-[#C1AB87] shrink-0"
            >
              Compare All Programs
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <ProgramExplorer />
        </div>
      </section>

      {/* SECTION 08 — THE LEARNING EXPERIENCE */}
      <LearningExperienceShowcase />

      {/* SECTION 09 — INTERACTIVE LEARNING DEMONSTRATION */}
      <section className="py-24 sm:py-32 bg-[#EBE5D9]">
        <div className="mx-auto max-w-[1260px] px-6 sm:px-8 space-y-10">
          <div className="max-w-2xl space-y-3">
            <span className="text-xs font-medium uppercase tracking-wider text-[#55657A]">
              Experience the Method Firsthand
            </span>
            <h2 className="font-serif text-[clamp(2.25rem,4vw,3.5rem)] leading-[1.08] font-medium text-[#202F49]">
              See how curiosity becomes understanding.
            </h2>
            <p className="text-sm sm:text-base text-[#202F49]/75 leading-relaxed">
              Explore two brief interactive demonstrations reflecting how Manthan Minds introduces
              mathematical structure and scientific reasoning.
            </p>
          </div>

          <InteractiveLearningDemo />
        </div>
      </section>

      {/* SECTION 10 — EDUCATIONAL TRANSFORMATION */}
      <section className="py-24 sm:py-28 bg-[#202F49] text-[#EBE5D9]">
        <div className="mx-auto max-w-[1260px] px-6 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5 space-y-4">
              <span className="text-xs font-medium uppercase tracking-wider text-[#C1AB87]">
                Educational Transformation
              </span>
              <h2 className="font-serif text-[clamp(2.4rem,4.2vw,3.75rem)] leading-[1.06] font-medium text-[#FAF8F4]">
                More than learning. A better way of thinking.
              </h2>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-8">
              {[
                {
                  title: 'Natural Curiosity',
                  body: 'Questions become an instinct rather than an interruption—sparking deeper engagement across subjects.',
                },
                {
                  title: 'Conceptual Clarity',
                  body: 'Learners see why principles hold, making advanced topics easier to connect without fragile cramming.',
                },
                {
                  title: 'Independent Reasoning',
                  body: 'When faced with unfamiliar multi-step problems, students know how to break them down calmly.',
                },
                {
                  title: 'Articulate Confidence',
                  body: 'Students grow comfortable explaining their reasoning clearly, both aloud and in structured writing.',
                },
              ].map((item, idx) => (
                <div
                  key={item.title}
                  className="pt-5 border-t border-[#EBE5D9]/18 space-y-2"
                >
                  <div className="text-xs text-[#C1AB87] tabular-nums">0{idx + 1}</div>
                  <h3 className="font-serif text-2xl font-medium text-[#FAF8F4]">{item.title}</h3>
                  <p className="text-sm text-[#EBE5D9]/76 leading-relaxed">{item.body}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 11 — FOR STUDENTS & FOR PARENTS */}
      <section className="py-24 sm:py-32 bg-[#FAF8F4]">
        <div className="mx-auto max-w-[1260px] px-6 sm:px-8 space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-3 max-w-xl">
              <span className="text-xs font-medium uppercase tracking-wider text-[#55657A]">
                Two Perspectives, One Shared Goal
              </span>
              <h2 className="font-serif text-[clamp(2.25rem,4vw,3.5rem)] leading-[1.08] font-medium text-[#202F49]">
                Thoughtful for students. Transparent for parents.
              </h2>
            </div>

            {/* Segmented Control */}
            <div
              className="inline-flex items-center p-1.5 rounded-xl bg-[#EBE5D9] border border-[#202F49]/10 self-start"
              role="tablist"
              aria-label="Audience perspective"
            >
              <button
                type="button"
                role="tab"
                aria-selected={audienceTab === 'students'}
                onClick={() => setAudienceTab('students')}
                className={`px-5 py-2 rounded-lg text-xs font-medium whitespace-nowrap transition-all cursor-pointer ${
                  audienceTab === 'students'
                    ? 'bg-[#202F49] text-[#FAF8F4] shadow-sm'
                    : 'text-[#202F49]/75 hover:text-[#202F49]'
                }`}
              >
                For Students
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={audienceTab === 'parents'}
                onClick={() => setAudienceTab('parents')}
                className={`px-5 py-2 rounded-lg text-xs font-medium whitespace-nowrap transition-all cursor-pointer ${
                  audienceTab === 'parents'
                    ? 'bg-[#202F49] text-[#FAF8F4] shadow-sm'
                    : 'text-[#202F49]/75 hover:text-[#202F49]'
                }`}
              >
                For Parents
              </button>
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={audienceTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.25 }}
              className="rounded-2xl bg-[#EBE5D9]/60 border border-[#202F49]/12 p-8 sm:p-12 space-y-10"
            >
              <div className="max-w-3xl space-y-3">
                <h3 className="font-serif text-2xl sm:text-4xl font-medium text-[#202F49] leading-tight">
                  {audienceData.headline}
                </h3>
                <p className="text-sm sm:text-base text-[#202F49]/78 leading-relaxed">
                  {audienceData.lead}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 border-t border-[#202F49]/12">
                {audienceData.points.map((pt, i) => (
                  <div key={pt.title} className="space-y-1.5">
                    <div className="text-xs font-medium text-[#55657A] tabular-nums">
                      0{i + 1}
                    </div>
                    <h4 className="font-serif text-xl sm:text-2xl font-medium text-[#202F49]">
                      {pt.title}
                    </h4>
                    <p className="text-sm text-[#202F49]/76 leading-relaxed">{pt.body}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* SECTION 12 — EDUCATORS & MENTORSHIP STANDARDS (Renders verified faculty when supplied, plus pedagogy standards) */}
      <section className="py-24 sm:py-28 bg-[#EBE5D9] border-t border-[#202F49]/10">
        <div className="mx-auto max-w-[1260px] px-6 sm:px-8 space-y-12">
          <div className="max-w-2xl space-y-3">
            <span className="text-xs font-medium uppercase tracking-wider text-[#55657A]">
              Educators & Mentors
            </span>
            <h2 className="font-serif text-[clamp(2.25rem,4vw,3.5rem)] leading-[1.08] font-medium text-[#202F49]">
              Guided by educators who value patience as much as mastery.
            </h2>
          </div>

          {brandConfig.verifiedEducators.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {brandConfig.verifiedEducators.map((edu) => (
                <article
                  key={edu.id}
                  className="rounded-2xl bg-[#FAF8F4] border border-[#202F49]/12 p-7 space-y-4"
                >
                  {edu.portraitUrl && (
                    <img
                      src={edu.portraitUrl}
                      alt={edu.name}
                      className="w-full h-56 object-cover rounded-xl"
                      referrerPolicy="no-referrer"
                    />
                  )}
                  <div>
                    <h3 className="font-serif text-2xl font-semibold text-[#202F49]">{edu.name}</h3>
                    <p className="text-xs text-[#55657A] mt-0.5">
                      {edu.role} · {edu.qualifications}
                    </p>
                  </div>
                  <p className="text-sm text-[#202F49]/80 leading-relaxed">{edu.philosophy}</p>
                </article>
              ))}
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {brandConfig.facultyStandards.map((std, i) => (
              <div
                key={std.title}
                className="rounded-2xl bg-[#FAF8F4] border border-[#202F49]/12 p-7 space-y-3"
              >
                <div className="text-xs font-medium text-[#C1AB87] tabular-nums">
                  Standard 0{i + 1}
                </div>
                <h3 className="font-serif text-2xl font-medium text-[#202F49]">{std.title}</h3>
                <p className="text-sm text-[#202F49]/76 leading-relaxed">{std.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 13 — VERIFIED STUDENT & PARENT STORIES (Hidden automatically when no verified testimonials exist) */}
      {brandConfig.verifiedTestimonials.length > 0 && (
        <section className="py-24 sm:py-28 bg-[#FAF8F4] border-t border-[#202F49]/10">
          <div className="mx-auto max-w-[1260px] px-6 sm:px-8 space-y-12">
            <div className="max-w-2xl space-y-3">
              <span className="text-xs font-medium uppercase tracking-wider text-[#55657A]">
                Student & Parent Stories
              </span>
              <h2 className="font-serif text-[clamp(2.25rem,4vw,3.5rem)] leading-[1.08] font-medium text-[#202F49]">
                Reflections from families learning with us.
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {brandConfig.verifiedTestimonials.map((item) => (
                <blockquote
                  key={item.id}
                  className="rounded-2xl bg-[#EBE5D9]/55 border border-[#202F49]/12 p-8 space-y-5"
                >
                  <p className="font-serif text-2xl leading-snug text-[#202F49]">
                    “{item.quote}”
                  </p>
                  <footer className="text-xs text-[#55657A]">
                    <span className="font-semibold text-[#202F49]">{item.authorName}</span>
                    <span aria-hidden="true"> · </span>
                    <span>{item.authorRole}</span>
                  </footer>
                </blockquote>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* SECTION 14 — THE STORY BEHIND MANTHAN MINDS */}
      <section className="py-24 sm:py-32 bg-[#FAF8F4] border-t border-[#202F49]/10">
        <div className="mx-auto max-w-[1260px] px-6 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5 space-y-5">
              <span className="text-xs font-medium uppercase tracking-wider text-[#55657A]">
                {brandConfig.brandStory.eyebrow}
              </span>
              <h2 className="font-serif text-[clamp(2.4rem,4.2vw,3.6rem)] leading-[1.06] font-medium text-[#202F49]">
                {brandConfig.brandStory.headline}
              </h2>
              <p className="font-serif italic text-xl text-[#202F49]/80 leading-relaxed pt-2">
                {brandConfig.brandStory.etymologyNote}
              </p>
            </div>

            <div className="lg:col-span-7 space-y-6">
              {brandConfig.brandStory.paragraphs.map((p, i) => (
                <p key={i} className="text-base text-[#202F49]/80 leading-relaxed">
                  {p}
                </p>
              ))}

              <div className="pt-6 grid grid-cols-1 sm:grid-cols-3 gap-6 border-t border-[#202F49]/12">
                {brandConfig.brandStory.values.map((v) => (
                  <div key={v.label} className="space-y-1">
                    <div className="text-sm font-semibold text-[#202F49]">{v.label}</div>
                    <p className="text-xs text-[#55657A] leading-relaxed">{v.text}</p>
                  </div>
                ))}
              </div>

              <div className="pt-2">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 text-sm font-medium text-[#202F49] underline underline-offset-4 decoration-[#C1AB87]"
                >
                  Read Our Full Philosophy
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 15 — RESOURCES & INSIGHTS PREVIEW */}
      <section className="py-24 sm:py-28 bg-[#EBE5D9] border-t border-[#202F49]/10">
        <div className="mx-auto max-w-[1260px] px-6 sm:px-8 space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-3 max-w-xl">
              <span className="text-xs font-medium uppercase tracking-wider text-[#55657A]">
                Resources & Perspectives
              </span>
              <h2 className="font-serif text-[clamp(2.25rem,4vw,3.5rem)] leading-[1.08] font-medium text-[#202F49]">
                Guides for thoughtful study at home and beyond.
              </h2>
            </div>
            <Link
              to="/resources"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#202F49] underline underline-offset-4 decoration-[#C1AB87]"
            >
              Browse All Guides
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {brandConfig.resources.map((res) => (
              <Link
                key={res.slug}
                to={`/resources/${res.slug}`}
                className="group rounded-2xl bg-[#FAF8F4] border border-[#202F49]/12 p-7 flex flex-col justify-between hover:border-[#202F49]/32 transition-colors"
              >
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-xs text-[#55657A]">
                    <span>{res.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{res.readTime}</span>
                  </div>
                  <h3 className="font-serif text-2xl font-medium text-[#202F49] leading-snug group-hover:text-[#101B2D]">
                    {res.title}
                  </h3>
                  <p className="text-sm text-[#202F49]/75 leading-relaxed">{res.summary}</p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#202F49]/10 flex items-center justify-between text-xs font-medium text-[#202F49]">
                  <span>{res.audience}</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 16 — FREQUENTLY ASKED QUESTIONS */}
      <section className="py-24 sm:py-28 bg-[#FAF8F4] border-t border-[#202F49]/10">
        <div className="mx-auto max-w-[1000px] px-6 sm:px-8 space-y-12">
          <div className="space-y-3">
            <span className="text-xs font-medium uppercase tracking-wider text-[#55657A]">
              Frequently Asked Questions
            </span>
            <h2 className="font-serif text-[clamp(2.25rem,4vw,3.5rem)] leading-[1.08] font-medium text-[#202F49]">
              Clarity before you begin.
            </h2>
          </div>

          <FaqAccordion items={brandConfig.faqs} />
        </div>
      </section>

      {/* SECTION 17 — CINEMATIC CLOSING EXPERIENCE */}
      <section className="relative bg-[#101B2D] text-[#EBE5D9] py-28 sm:py-36 overflow-hidden">
        <div className="mx-auto max-w-[1060px] px-6 sm:px-8 text-center space-y-10 relative z-10">
          {/* Cohesive Complete Intellectual-Growth Emblem */}
          <div className="mx-auto w-28 h-28 flex items-center justify-center">
            <svg viewBox="0 0 120 120" fill="none" className="w-full h-full" aria-hidden="true">
              <circle cx="60" cy="60" r="54" stroke="#EBE5D9" strokeOpacity="0.18" strokeWidth="1" />
              <circle cx="60" cy="60" r="38" stroke="#C1AB87" strokeOpacity="0.65" strokeWidth="1.2" />
              <polygon points="60,22 93,79 27,79" stroke="#EBE5D9" strokeOpacity="0.48" strokeWidth="1.1" />
              <polygon points="60,98 93,41 27,41" stroke="#C1AB87" strokeOpacity="0.48" strokeWidth="1.1" />
              <circle cx="60" cy="60" r="7" fill="#C1AB87" />
              <circle cx="60" cy="22" r="3" fill="#FAF8F4" />
              <circle cx="93" cy="79" r="3" fill="#FAF8F4" />
              <circle cx="27" cy="79" r="3" fill="#FAF8F4" />
            </svg>
          </div>

          <div className="space-y-4">
            <h2 className="font-serif text-[clamp(3rem,6.5vw,5.5rem)] leading-[0.98] font-medium text-[#FAF8F4]">
              {brandConfig.tagline}
            </h2>
            <p className="text-base sm:text-xl text-[#EBE5D9]/80 max-w-2xl mx-auto leading-relaxed">
              The journey towards a calmer, sharper, and more curious mind begins with a thoughtful
              conversation.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <Link
              to="/book"
              className="inline-flex items-center gap-2 px-7 py-4 rounded-xl bg-[#EBE5D9] text-[#101B2D] text-sm font-medium hover:bg-[#FAF8F4] active:scale-[0.98] transition-all"
            >
              Book a Consultation
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-7 py-4 rounded-xl border border-[#EBE5D9]/25 text-[#EBE5D9] text-sm font-medium hover:bg-[#EBE5D9]/10 transition-colors"
            >
              Contact Admissions
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

import React, { useState } from 'react';
import { brandConfig } from '../../config/brandConfig';

export const LearningExperienceShowcase: React.FC = () => {
  const [activeIdx, setActiveIdx] = useState(0);
  const stages = brandConfig.methodologyStages;
  const activeStage = stages[activeIdx];

  return (
    <section className="py-24 sm:py-32 bg-[#FAF8F4] border-y border-[#202F49]/8">
      <div className="mx-auto max-w-[1260px] px-6 sm:px-8">
        <div className="max-w-2xl mb-14 space-y-3">
          <span className="text-xs font-medium uppercase tracking-wider text-[#55657A]">
            The Learning Experience
          </span>
          <h2 className="font-serif text-[clamp(2.25rem,4vw,3.5rem)] leading-[1.08] font-medium text-[#202F49]">
            How understanding is built, step by deliberate step.
          </h2>
          <p className="text-sm sm:text-base text-[#202F49]/75 leading-relaxed">
            Select any stage below to inspect how a learner moves from initial curiosity to durable
            independence.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Sticky Visual Illustration Panel */}
          <div className="lg:col-span-6 lg:sticky lg:top-28">
            <div className="rounded-2xl bg-[#EBE5D9]/65 border border-[#202F49]/12 p-7 sm:p-10 space-y-6">
              <div className="flex items-center justify-between text-xs text-[#55657A]">
                <span>{activeStage.visualLabel}</span>
                <span className="tabular-nums font-medium text-[#202F49]">
                  Stage {activeStage.step} / 06
                </span>
              </div>

              {/* Conceptual Educational Architecture Diagram */}
              <div className="h-[260px] rounded-xl bg-[#FAF8F4] border border-[#202F49]/10 flex items-center justify-center p-6">
                <svg
                  viewBox="0 0 360 200"
                  className="w-full h-full max-w-[340px]"
                  fill="none"
                  aria-label={activeStage.visualLabel}
                >
                  {/* Baseline grid */}
                  <line x1="28" y1="168" x2="332" y2="168" stroke="#202F49" strokeOpacity="0.14" />
                  <line x1="28" y1="36" x2="28" y2="168" stroke="#202F49" strokeOpacity="0.14" />

                  {/* Progression nodes across 6 stages */}
                  {stages.map((s, idx) => {
                    const x = 52 + idx * 52;
                    const y = 140 - idx * 17;
                    const reached = idx <= activeIdx;
                    const isCurrent = idx === activeIdx;
                    return (
                      <g key={s.step}>
                        {idx > 0 && (
                          <line
                            x1={52 + (idx - 1) * 52}
                            y1={140 - (idx - 1) * 17}
                            x2={x}
                            y2={y}
                            stroke={reached ? '#202F49' : '#202F49'}
                            strokeOpacity={reached ? 0.75 : 0.14}
                            strokeWidth={reached ? 2 : 1}
                          />
                        )}
                        {isCurrent && (
                          <circle
                            cx={x}
                            cy={y}
                            r="18"
                            stroke="#C1AB87"
                            strokeWidth="1.5"
                            strokeDasharray="3 3"
                          />
                        )}
                        <circle
                          cx={x}
                          cy={y}
                          r={isCurrent ? 9 : 6}
                          fill={isCurrent ? '#C1AB87' : reached ? '#202F49' : '#EBE5D9'}
                          stroke="#202F49"
                          strokeOpacity={reached ? 1 : 0.25}
                          strokeWidth="1.5"
                        />
                        <text
                          x={x}
                          y={184}
                          textAnchor="middle"
                          fontSize="10"
                          fill="#55657A"
                          fontWeight={isCurrent ? '600' : '400'}
                        >
                          {s.step}
                        </text>
                      </g>
                    );
                  })}
                </svg>
              </div>

              <div className="space-y-2">
                <div className="text-xs font-medium text-[#55657A]">
                  {activeStage.phase} · Stage {activeStage.step}
                </div>
                <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#202F49]">
                  {activeStage.title}
                </h3>
                <p className="text-sm text-[#202F49]/80 leading-relaxed">
                  {activeStage.detail}
                </p>
              </div>
            </div>
          </div>

          {/* Interactive Stage Step List */}
          <div className="lg:col-span-6 divide-y divide-[#202F49]/12 border-t border-b border-[#202F49]/12">
            {stages.map((stage, idx) => {
              const selected = idx === activeIdx;
              return (
                <button
                  key={stage.step}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  className={`w-full text-left py-6 px-4 sm:px-6 transition-colors cursor-pointer flex items-start gap-5 ${
                    selected ? 'bg-[#EBE5D9]/65' : 'hover:bg-[#EBE5D9]/30'
                  }`}
                >
                  <span
                    className={`text-xs font-medium tabular-nums pt-1 shrink-0 ${
                      selected ? 'text-[#202F49]' : 'text-[#55657A]'
                    }`}
                  >
                    {stage.step}
                  </span>
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-2 text-xs text-[#55657A]">
                      <span>{stage.phase}</span>
                    </div>
                    <h3 className="font-serif text-xl sm:text-2xl font-medium text-[#202F49]">
                      {stage.title}
                    </h3>
                    <p className="text-sm text-[#202F49]/75 leading-relaxed">
                      {stage.summary}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

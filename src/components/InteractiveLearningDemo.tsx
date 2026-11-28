import React, { useEffect, useRef, useState } from 'react';
import { Play, RotateCcw } from 'lucide-react';

type DemoMode = 'geometry' | 'pendulum';

export const InteractiveLearningDemo: React.FC = () => {
  const [mode, setMode] = useState<DemoMode>('geometry');

  // Mode 1: Geometric Proof of Odd Number Sums
  const [gridN, setGridN] = useState(3);
  const [revealedInsight, setRevealedInsight] = useState(false);

  // Mode 2: Pendulum Variable Isolation Sandbox
  const [lengthM, setLengthM] = useState(1.2);
  const [massG, setMassG] = useState(200);
  const [angleDeg, setAngleDeg] = useState(16);
  const [running, setRunning] = useState(true);
  const [currentTheta, setCurrentTheta] = useState(16);
  const [hypothesisChoice, setHypothesisChoice] = useState<string | null>(null);
  const rafRef = useRef<number>(0);
  const startRef = useRef<number>(performance.now());

  const oddSumTerms = Array.from({ length: gridN }, (_, i) => 2 * i + 1);
  const totalSquares = gridN * gridN;

  // Theoretical pendulum period T = 2 * pi * sqrt(L / g)
  const g = 9.81;
  const periodSec = 2 * Math.PI * Math.sqrt(lengthM / g);

  useEffect(() => {
    if (mode !== 'pendulum' || !running) {
      cancelAnimationFrame(rafRef.current);
      return;
    }

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      setCurrentTheta(angleDeg * 0.6);
      return;
    }

    startRef.current = performance.now();
    const animate = (now: number) => {
      const elapsedSec = (now - startRef.current) / 1000;
      const omega = (2 * Math.PI) / periodSec;
      const theta = angleDeg * Math.cos(omega * elapsedSec);
      setCurrentTheta(theta);
      rafRef.current = requestAnimationFrame(animate);
    };

    rafRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(rafRef.current);
  }, [mode, running, lengthM, angleDeg, periodSec]);

  const pivotX = 180;
  const pivotY = 26;
  const visualRopePx = 65 + lengthM * 78;
  const rad = (currentTheta * Math.PI) / 180;
  const bobX = pivotX + Math.sin(rad) * visualRopePx;
  const bobY = pivotY + Math.cos(rad) * visualRopePx;
  const bobRadius = 11 + (massG - 100) * 0.022;

  return (
    <div className="rounded-2xl bg-[#FAF8F4] border border-[#202F49]/12 overflow-hidden shadow-sm">
      {/* Top Bar: Mode Switcher */}
      <div className="px-6 sm:px-8 py-5 border-b border-[#202F49]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-[#EBE5D9]/35">
        <div>
          <span className="text-xs font-medium text-[#55657A]">
            Interactive Conceptual Studio · No Sign-In Required
          </span>
          <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#202F49] mt-0.5">
            {mode === 'geometry'
              ? 'Why Do Consecutive Odd Numbers Always Form a Square?'
              : 'Which Variable Actually Governs a Pendulum’s Rhythm?'}
          </h3>
        </div>

        <div
          className="inline-flex items-center p-1 rounded-xl bg-[#EBE5D9] border border-[#202F49]/10 self-start sm:self-auto"
          role="tablist"
          aria-label="Choose interactive demonstration"
        >
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'geometry'}
            onClick={() => setMode('geometry')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
              mode === 'geometry'
                ? 'bg-[#202F49] text-[#FAF8F4]'
                : 'text-[#202F49]/75 hover:text-[#202F49]'
            }`}
          >
            Visual Proof
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'pendulum'}
            onClick={() => setMode('pendulum')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
              mode === 'pendulum'
                ? 'bg-[#202F49] text-[#FAF8F4]'
                : 'text-[#202F49]/75 hover:text-[#202F49]'
            }`}
          >
            Scientific Inquiry
          </button>
        </div>
      </div>

      {/* Interactive Two-Zone Sandbox */}
      {mode === 'geometry' ? (
        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Stage */}
          <div className="lg:col-span-7 p-8 sm:p-10 flex flex-col items-center justify-center bg-[#FAF8F4] border-b lg:border-b-0 lg:border-r border-[#202F49]/10">
            <div
              className="grid gap-1.5 p-4 rounded-xl bg-[#EBE5D9]/55 border border-[#202F49]/10"
              style={{
                gridTemplateColumns: `repeat(${gridN}, minmax(0, 1fr))`,
                width: 'min(310px, 100%)',
                aspectRatio: '1 / 1',
              }}
              aria-label={`${gridN} by ${gridN} geometric square built from ${gridN} odd layers`}
            >
              {Array.from({ length: totalSquares }).map((_, idx) => {
                const row = Math.floor(idx / gridN);
                const col = idx % gridN;
                const layer = Math.max(row, col);
                const isOuterLayer = layer === gridN - 1;
                const isEvenLayer = layer % 2 === 0;

                return (
                  <div
                    key={`${row}-${col}`}
                    className="rounded-md transition-all duration-300 flex items-center justify-center text-[11px] font-medium tabular-nums"
                    style={{
                      backgroundColor: isOuterLayer
                        ? '#C1AB87'
                        : isEvenLayer
                          ? '#202F49'
                          : '#415576',
                      color: isOuterLayer ? '#101B2D' : '#FAF8F4',
                    }}
                  >
                    {layer + 1}
                  </div>
                );
              })}
            </div>

            <div className="mt-6 text-center space-y-1">
              <div className="text-sm font-medium text-[#202F49] tabular-nums">
                {oddSumTerms.join(' + ')} = {totalSquares} ({gridN} × {gridN})
              </div>
              <p className="text-xs text-[#55657A]">
                Gold L-layer adds {2 * gridN - 1} units along the top and right edge of the{' '}
                {gridN - 1} × {gridN - 1} square.
              </p>
            </div>
          </div>

          {/* Control & Reflection Deck */}
          <div className="lg:col-span-5 p-8 sm:p-10 flex flex-col justify-between space-y-8 bg-[#FAF8F4]">
            <div className="space-y-6">
              <div>
                <div className="flex items-center justify-between text-xs font-medium text-[#202F49] mb-2">
                  <label htmlFor="square-layers">Square Side Length (n)</label>
                  <span className="tabular-nums text-[#55657A]">{gridN} layers</span>
                </div>
                <input
                  id="square-layers"
                  type="range"
                  min={1}
                  max={6}
                  step={1}
                  value={gridN}
                  onChange={(e) => setGridN(Number(e.target.value))}
                  className="w-full accent-[#202F49] cursor-pointer"
                />
                <div className="flex justify-between text-[11px] text-[#55657A] mt-1 tabular-nums">
                  <span>1</span>
                  <span>2</span>
                  <span>3</span>
                  <span>4</span>
                  <span>5</span>
                  <span>6</span>
                </div>
              </div>

              <div className="p-5 rounded-xl bg-[#EBE5D9]/55 border border-[#202F49]/10 space-y-3">
                <p className="text-sm font-medium text-[#202F49]">
                  Guided Question:
                </p>
                <p className="text-sm text-[#202F49]/80 leading-relaxed">
                  Rather than memorising the formula “sum of first n odd numbers = n²”, look at the
                  gold L-shaped border. Why must every new L-border have an odd number of tiles?
                </p>
                <button
                  type="button"
                  onClick={() => setRevealedInsight((v) => !v)}
                  className="px-4 py-2 rounded-lg bg-[#202F49] text-[#FAF8F4] text-xs font-medium hover:bg-[#101B2D] transition-colors cursor-pointer"
                >
                  {revealedInsight ? 'Hide Conceptual Reasoning' : 'Check Visual Reasoning'}
                </button>

                {revealedInsight && (
                  <p className="text-xs sm:text-sm text-[#202F49]/85 leading-relaxed pt-2 border-t border-[#202F49]/10">
                    To expand a square of side <span className="font-medium">(n − 1)</span> to side{' '}
                    <span className="font-medium">n</span>, you wrap{' '}
                    <span className="font-medium">(n − 1)</span> tiles along one side,{' '}
                    <span className="font-medium">(n − 1)</span> tiles along the adjacent side, and
                    exactly <span className="font-medium">1 corner tile</span>. Two equal groups plus
                    one corner is <span className="font-medium">2(n − 1) + 1</span>—always an odd
                    number.
                  </p>
                )}
              </div>
            </div>

            <div className="text-xs text-[#55657A] leading-relaxed">
              This is how Manthan Minds introduces algebraic identities—anchored in spatial reality
              before symbols appear.
            </div>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Pendulum Stage */}
          <div className="lg:col-span-7 p-6 sm:p-10 flex flex-col items-center justify-center bg-[#101B2D] text-[#EBE5D9]">
            <svg
              viewBox="0 0 360 280"
              className="w-full max-w-[360px] h-auto"
              aria-label="Interactive pendulum experiment"
            >
              {/* Support beam */}
              <line
                x1="90"
                y1={pivotY}
                x2="270"
                y2={pivotY}
                stroke="#EBE5D9"
                strokeOpacity="0.45"
                strokeWidth="2"
              />
              {/* Vertical equilibrium reference */}
              <line
                x1={pivotX}
                y1={pivotY}
                x2={pivotX}
                y2="256"
                stroke="#EBE5D9"
                strokeOpacity="0.16"
                strokeDasharray="4 4"
              />
              {/* Arc guide */}
              <path
                d={`M ${pivotX - Math.sin((angleDeg * Math.PI) / 180) * visualRopePx} ${
                  pivotY + Math.cos((angleDeg * Math.PI) / 180) * visualRopePx
                } A ${visualRopePx} ${visualRopePx} 0 0 0 ${
                  pivotX + Math.sin((angleDeg * Math.PI) / 180) * visualRopePx
                } ${pivotY + Math.cos((angleDeg * Math.PI) / 180) * visualRopePx}`}
                fill="none"
                stroke="#C1AB87"
                strokeOpacity="0.35"
                strokeWidth="1.2"
              />
              {/* Rod */}
              <line
                x1={pivotX}
                y1={pivotY}
                x2={bobX}
                y2={bobY}
                stroke="#EBE5D9"
                strokeWidth="2"
              />
              {/* Pivot */}
              <circle cx={pivotX} cy={pivotY} r="4.5" fill="#C1AB87" />
              {/* Bob */}
              <circle cx={bobX} cy={bobY} r={bobRadius} fill="#C1AB87" />
              <circle
                cx={bobX}
                cy={bobY}
                r={bobRadius + 5}
                fill="none"
                stroke="#EBE5D9"
                strokeOpacity="0.25"
              />
            </svg>

            <div className="mt-4 flex flex-wrap items-center justify-center gap-6 text-xs text-[#EBE5D9]/85 tabular-nums">
              <span>Period (1 full swing): {periodSec.toFixed(2)} s</span>
              <span aria-hidden="true">·</span>
              <span>Length: {lengthM.toFixed(2)} m</span>
              <span aria-hidden="true">·</span>
              <span>Mass: {massG} g</span>
            </div>
          </div>

          {/* Controls & Variable Reasoning */}
          <div className="lg:col-span-5 p-8 sm:p-10 flex flex-col justify-between space-y-6 bg-[#FAF8F4]">
            <div className="space-y-5">
              <div>
                <div className="flex justify-between text-xs font-medium text-[#202F49] mb-1.5">
                  <label htmlFor="pendulum-length">String Length (L)</label>
                  <span className="tabular-nums text-[#55657A]">{lengthM.toFixed(2)} m</span>
                </div>
                <input
                  id="pendulum-length"
                  type="range"
                  min={0.5}
                  max={2.0}
                  step={0.1}
                  value={lengthM}
                  onChange={(e) => setLengthM(Number(e.target.value))}
                  className="w-full accent-[#202F49] cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs font-medium text-[#202F49] mb-1.5">
                  <label htmlFor="pendulum-mass">Bob Mass (m)</label>
                  <span className="tabular-nums text-[#55657A]">{massG} g</span>
                </div>
                <input
                  id="pendulum-mass"
                  type="range"
                  min={100}
                  max={500}
                  step={50}
                  value={massG}
                  onChange={(e) => setMassG(Number(e.target.value))}
                  className="w-full accent-[#202F49] cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs font-medium text-[#202F49] mb-1.5">
                  <label htmlFor="pendulum-angle">Release Angle</label>
                  <span className="tabular-nums text-[#55657A]">{angleDeg}°</span>
                </div>
                <input
                  id="pendulum-angle"
                  type="range"
                  min={8}
                  max={24}
                  step={2}
                  value={angleDeg}
                  onChange={(e) => setAngleDeg(Number(e.target.value))}
                  className="w-full accent-[#202F49] cursor-pointer"
                />
              </div>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setRunning((r) => !r)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#202F49] text-[#FAF8F4] text-xs font-medium hover:bg-[#101B2D] transition-colors cursor-pointer"
                >
                  <Play className="w-3.5 h-3.5" />
                  {running ? 'Pause Swing' : 'Resume Swing'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setLengthM(1.2);
                    setMassG(200);
                    setAngleDeg(16);
                    setHypothesisChoice(null);
                  }}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-[#202F49]/20 text-[#202F49] text-xs font-medium hover:bg-[#EBE5D9]/60 transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Reset
                </button>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-[#EBE5D9]/55 border border-[#202F49]/10 space-y-3">
              <p className="text-xs font-medium text-[#202F49]">
                Test one variable at a time. What changes the period?
              </p>
              <div className="flex flex-wrap gap-2">
                {['String Length', 'Bob Mass', 'Both Equally'].map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setHypothesisChoice(opt)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
                      hypothesisChoice === opt
                        ? 'bg-[#202F49] text-[#FAF8F4] border-[#202F49]'
                        : 'bg-[#FAF8F4] text-[#202F49] border-[#202F49]/15 hover:border-[#202F49]/40'
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
              {hypothesisChoice && (
                <p className="text-xs text-[#202F49]/85 leading-relaxed pt-1">
                  {hypothesisChoice === 'String Length'
                    ? 'Exactly right. Gravity accelerates light and heavy masses identically, so changing mass leaves the swing period unchanged—only length alters the arc distance and timing.'
                    : 'Try sliding Bob Mass from 100g to 500g while keeping String Length fixed, and watch the Period readout. Because gravitational pull and inertia scale together with mass, only String Length alters the timing.'}
                </p>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

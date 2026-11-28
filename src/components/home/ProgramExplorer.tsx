import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { brandConfig } from '../../config/brandConfig';
import { ProgramVisualMotif } from '../ProgramVisualMotif';

export const ProgramExplorer: React.FC = () => {
  const [selectedAge, setSelectedAge] = useState<string>('All');
  const [selectedSubject, setSelectedSubject] = useState<string>('All');

  const ageOptions = ['All', 'Ages 7–10', 'Ages 10–14', 'Ages 13–18'];
  const subjectOptions = ['All', 'Inquiry & Logic', 'Mathematics', 'Sciences', 'Communication', 'Synthesis'];

  const filteredPrograms = useMemo(() => {
    return brandConfig.programs.filter((prog) => {
      const matchAge = selectedAge === 'All' || prog.ageGroup === selectedAge;
      const matchSubject = selectedSubject === 'All' || prog.subjectArea === selectedSubject;
      return matchAge && matchSubject;
    });
  }, [selectedAge, selectedSubject]);

  return (
    <div className="space-y-10">
      {/* Glass Filter Surface */}
      <div className="glass-ivory rounded-2xl p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="space-y-2">
          <span className="text-xs font-medium text-[#55657A] block">
            Age Group
          </span>
          <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter by age group">
            {ageOptions.map((age) => (
              <button
                key={age}
                type="button"
                onClick={() => setSelectedAge(age)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
                  selectedAge === age
                    ? 'bg-[#202F49] text-[#FAF8F4]'
                    : 'bg-[#EBE5D9]/75 text-[#202F49]/80 hover:text-[#202F49]'
                }`}
              >
                {age}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-2">
          <span className="text-xs font-medium text-[#55657A] block">
            Focus Area
          </span>
          <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter by subject focus">
            {subjectOptions.map((sub) => (
              <button
                key={sub}
                type="button"
                onClick={() => setSelectedSubject(sub)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
                  selectedSubject === sub
                    ? 'bg-[#202F49] text-[#FAF8F4]'
                    : 'bg-[#EBE5D9]/75 text-[#202F49]/80 hover:text-[#202F49]'
                }`}
              >
                {sub}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Program Grid */}
      {filteredPrograms.length === 0 ? (
        <div className="rounded-2xl bg-[#FAF8F4] border border-[#202F49]/12 p-10 text-center space-y-4">
          <p className="font-serif text-2xl text-[#202F49]">
            No curriculum track matches that exact combination.
          </p>
          <p className="text-sm text-[#55657A]">
            Reset the filters or book a consultation to design an individualised pathway.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedAge('All');
              setSelectedSubject('All');
            }}
            className="px-4 py-2 rounded-lg bg-[#202F49] text-[#FAF8F4] text-xs font-medium cursor-pointer"
          >
            Show All Programs
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredPrograms.map((prog, idx) => (
            <motion.article
              key={prog.slug}
              layout
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: idx * 0.04 }}
              className={`rounded-2xl bg-[#FAF8F4] border border-[#202F49]/12 p-7 sm:p-8 flex flex-col justify-between hover:border-[#202F49]/30 transition-colors ${
                filteredPrograms.length % 2 === 1 && idx === 0 ? 'md:col-span-2' : ''
              }`}
            >
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-start">
                <div className="sm:col-span-8 space-y-3">
                  {/* Unboxed quiet metadata */}
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#55657A]">
                    <span>{prog.ageGroup}</span>
                    <span aria-hidden="true">·</span>
                    <span>{prog.gradeBand}</span>
                    <span aria-hidden="true">·</span>
                    <span>{prog.format}</span>
                  </div>

                  <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#202F49] leading-tight">
                    {prog.title}
                  </h3>
                  <p className="text-sm text-[#202F49]/80 leading-relaxed">
                    {prog.objectiveSummary}
                  </p>

                  <ul className="pt-2 space-y-1.5">
                    {prog.objectives.slice(0, 2).map((obj, i) => (
                      <li key={i} className="text-xs text-[#202F49]/72 flex items-start gap-2">
                        <span className="text-[#C1AB87] font-semibold">—</span>
                        <span>{obj}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="sm:col-span-4 flex items-center justify-center rounded-xl bg-[#EBE5D9]/55 p-3 border border-[#202F49]/8">
                  <ProgramVisualMotif motif={prog.visualMotif} className="w-full max-w-[160px] h-auto" />
                </div>
              </div>

              <div className="mt-7 pt-5 border-t border-[#202F49]/10 flex flex-wrap items-center justify-between gap-4">
                <span className="text-xs text-[#55657A]">{prog.pacing}</span>
                <div className="flex items-center gap-4">
                  <Link
                    to={`/book?program=${prog.slug}`}
                    className="text-xs font-medium text-[#55657A] hover:text-[#202F49] transition-colors"
                  >
                    Enquire
                  </Link>
                  <Link
                    to={`/programs/${prog.slug}`}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#202F49] text-[#FAF8F4] text-xs font-medium hover:bg-[#101B2D] transition-colors"
                  >
                    Explore Program
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      )}
    </div>
  );
};

import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { brandConfig } from '../config/brandConfig';
import { ProgramExplorer } from '../components/home/ProgramExplorer';

export const ProgramsPage: React.FC = () => {
  return (
    <div className="pt-28 sm:pt-36">
      {/* Header */}
      <section className="bg-[#EBE5D9] pb-14 sm:pb-20">
        <div className="mx-auto max-w-[1260px] px-6 sm:px-8 space-y-5">
          <span className="text-xs font-medium uppercase tracking-wider text-[#55657A] block">
            Curriculum Pathways
          </span>
          <h1 className="font-serif text-[clamp(2.75rem,5.2vw,4.75rem)] leading-[1.03] font-medium text-[#202F49] max-w-4xl">
            Programs crafted for deep conceptual fluency.
          </h1>
          <p className="text-base sm:text-lg text-[#202F49]/80 max-w-2xl leading-relaxed">
            Explore our core mentorship tracks across inquiry, mathematics, sciences, critical
            expression, and senior synthesis. Every pathway adapts to the learner’s starting point.
          </p>
        </div>
      </section>

      {/* Interactive Filterable Explorer */}
      <section className="bg-[#EBE5D9] pb-24">
        <div className="mx-auto max-w-[1260px] px-6 sm:px-8">
          <ProgramExplorer />
        </div>
      </section>

      {/* Structured Pathway Comparison */}
      <section className="bg-[#FAF8F4] border-t border-[#202F49]/10 py-20 sm:py-24">
        <div className="mx-auto max-w-[1260px] px-6 sm:px-8 space-y-8">
          <div className="space-y-2">
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#202F49]">
              Pathway Overview
            </h2>
            <p className="text-sm text-[#55657A]">
              Compare target age bands, formats, and central focus areas at a glance.
            </p>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-[#202F49]/12 bg-[#FAF8F4]">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-[#202F49]/12 bg-[#EBE5D9]/45 text-xs text-[#55657A]">
                  <th className="py-4 px-5 font-medium">Program</th>
                  <th className="py-4 px-5 font-medium">Age Group</th>
                  <th className="py-4 px-5 font-medium">Grades</th>
                  <th className="py-4 px-5 font-medium">Format</th>
                  <th className="py-4 px-5 font-medium text-right">Details</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#202F49]/10">
                {brandConfig.programs.map((p) => (
                  <tr key={p.slug} className="hover:bg-[#EBE5D9]/25 transition-colors">
                    <td className="py-4 px-5 font-medium text-[#202F49]">{p.title}</td>
                    <td className="py-4 px-5 text-[#202F49]/80 tabular-nums whitespace-nowrap">
                      {p.ageGroup}
                    </td>
                    <td className="py-4 px-5 text-[#202F49]/80 tabular-nums whitespace-nowrap">
                      {p.gradeBand}
                    </td>
                    <td className="py-4 px-5 text-[#202F49]/80 whitespace-nowrap">{p.format}</td>
                    <td className="py-4 px-5 text-right whitespace-nowrap">
                      <Link
                        to={`/programs/${p.slug}`}
                        className="inline-flex items-center gap-1 text-xs font-medium text-[#202F49] hover:underline"
                      >
                        Explore <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  );
};

import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { brandConfig } from '../config/brandConfig';
import { ProgramVisualMotif } from '../components/ProgramVisualMotif';
import { FaqAccordion } from '../components/home/FaqAccordion';

export const ProgramDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const program = brandConfig.programs.find((p) => p.slug === slug);

  if (!program) {
    return (
      <div className="pt-36 pb-28 bg-[#EBE5D9]">
        <div className="mx-auto max-w-[800px] px-6 text-center space-y-6">
          <h1 className="font-serif text-4xl sm:text-5xl font-medium text-[#202F49]">
            Program track not found.
          </h1>
          <p className="text-sm text-[#55657A]">
            The requested pathway may have moved or been updated. Explore all available programs
            below.
          </p>
          <Link
            to="/programs"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#202F49] text-[#FAF8F4] text-sm font-medium"
          >
            View All Programs
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-28 sm:pt-36">
      {/* Distinctive Program Hero */}
      <section className="bg-[#EBE5D9] pb-16 sm:pb-24">
        <div className="mx-auto max-w-[1260px] px-6 sm:px-8">
          <Link
            to="/programs"
            className="inline-flex items-center gap-2 text-xs font-medium text-[#55657A] hover:text-[#202F49] transition-colors mb-8"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            All Programs
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-5">
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#55657A]">
                <span>{program.subjectArea}</span>
                <span aria-hidden="true">·</span>
                <span>{program.ageGroup}</span>
                <span aria-hidden="true">·</span>
                <span>{program.gradeBand}</span>
                <span aria-hidden="true">·</span>
                <span>{program.format}</span>
              </div>

              <h1 className="font-serif text-[clamp(2.5rem,4.8vw,4.35rem)] leading-[1.04] font-medium text-[#202F49]">
                {program.title}
              </h1>

              <p className="text-base sm:text-xl text-[#202F49]/80 leading-relaxed max-w-2xl">
                {program.positioning}
              </p>

              <div className="pt-3 flex flex-wrap items-center gap-4">
                <Link
                  to={`/book?program=${program.slug}`}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#202F49] text-[#FAF8F4] text-sm font-medium hover:bg-[#101B2D] transition-colors"
                >
                  Book a Consultation for This Track
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <span className="text-xs text-[#55657A]">{program.pacing}</span>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-2xl bg-[#FAF8F4] border border-[#202F49]/12 p-10 flex flex-col items-center justify-center space-y-4">
                <ProgramVisualMotif motif={program.visualMotif} className="w-full max-w-[260px]" />
                <div className="text-xs text-[#55657A] text-center">{program.subtitle}</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Objectives & Differentiators */}
      <section className="bg-[#FAF8F4] border-y border-[#202F49]/10 py-20 sm:py-24">
        <div className="mx-auto max-w-[1260px] px-6 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-6 space-y-6">
            <span className="text-xs font-medium uppercase tracking-wider text-[#55657A]">
              Educational Objectives
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#202F49]">
              What learners build in this track.
            </h2>
            <ul className="space-y-4 pt-2">
              {program.objectives.map((obj, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-4 pb-4 border-b border-[#202F49]/10 last:border-b-0"
                >
                  <span className="text-xs font-medium text-[#C1AB87] tabular-nums pt-1">
                    0{idx + 1}
                  </span>
                  <span className="text-sm sm:text-base text-[#202F49]/85 leading-relaxed">
                    {obj}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-6 space-y-6">
            <span className="text-xs font-medium uppercase tracking-wider text-[#55657A]">
              Methodology & Distinction
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#202F49]">
              How it is taught.
            </h2>
            <p className="text-sm sm:text-base text-[#202F49]/80 leading-relaxed">
              {program.methodologyFocus}
            </p>
            <div className="rounded-2xl bg-[#EBE5D9]/60 border border-[#202F49]/12 p-6 space-y-3">
              <div className="text-xs font-semibold text-[#202F49]">Key Differentiators</div>
              <ul className="space-y-2.5">
                {program.differentiators.map((d, i) => (
                  <li key={i} className="text-sm text-[#202F49]/80 flex items-start gap-2.5">
                    <span className="text-[#C1AB87]">—</span>
                    <span>{d}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Curriculum Architecture */}
      <section className="bg-[#EBE5D9] py-20 sm:py-24">
        <div className="mx-auto max-w-[1260px] px-6 sm:px-8 space-y-10">
          <div className="max-w-2xl space-y-2">
            <span className="text-xs font-medium uppercase tracking-wider text-[#55657A]">
              Curriculum Structure
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#202F49]">
              Core Modules & Progression
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {program.modules.map((mod) => (
              <div
                key={mod.code}
                className="rounded-2xl bg-[#FAF8F4] border border-[#202F49]/12 p-7 space-y-3"
              >
                <div className="text-xs text-[#55657A]">
                  {mod.code} · {mod.focus}
                </div>
                <h3 className="font-serif text-2xl font-medium text-[#202F49]">{mod.title}</h3>
                <p className="text-sm text-[#202F49]/76 leading-relaxed">{mod.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Intended Outcomes & Program FAQs */}
      <section className="bg-[#FAF8F4] border-t border-[#202F49]/10 py-20 sm:py-24">
        <div className="mx-auto max-w-[1000px] px-6 sm:px-8 space-y-16">
          <div className="space-y-6">
            <h2 className="font-serif text-3xl font-medium text-[#202F49]">
              Intended Learning Outcomes
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {program.intendedOutcomes.map((out, i) => (
                <div
                  key={i}
                  className="p-6 rounded-xl bg-[#EBE5D9]/55 border border-[#202F49]/10 text-sm text-[#202F49]/85 leading-relaxed"
                >
                  {out}
                </div>
              ))}
            </div>
          </div>

          {program.faqs.length > 0 && (
            <div className="space-y-6">
              <h2 className="font-serif text-3xl font-medium text-[#202F49]">
                Questions About This Track
              </h2>
              <FaqAccordion items={program.faqs} />
            </div>
          )}

          {/* Contextual Enrolment CTA */}
          <div className="rounded-2xl bg-[#101B2D] text-[#EBE5D9] p-8 sm:p-12 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-xl">
              <div className="text-xs uppercase tracking-wider text-[#C1AB87]">
                Think. Learn. Grow.
              </div>
              <h3 className="font-serif text-3xl font-medium text-[#FAF8F4]">
                Interested in {program.title}?
              </h3>
              <p className="text-sm text-[#EBE5D9]/78">
                Schedule a discovery consultation—this track will be preselected for your
                conversation.
              </p>
            </div>
            <Link
              to={`/book?program=${program.slug}`}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#EBE5D9] text-[#101B2D] text-sm font-medium shrink-0 self-start md:self-auto"
            >
              Book Consultation
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

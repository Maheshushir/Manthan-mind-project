import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { brandConfig } from '../config/brandConfig';

export const AboutPage: React.FC = () => {
  return (
    <div className="pt-28 sm:pt-36">
      {/* Header */}
      <section className="bg-[#EBE5D9] pb-16 sm:pb-24">
        <div className="mx-auto max-w-[1260px] px-6 sm:px-8 space-y-6">
          <span className="text-xs font-medium uppercase tracking-wider text-[#55657A] block">
            About Manthan Minds
          </span>
          <h1 className="font-serif text-[clamp(2.75rem,5.5vw,5rem)] leading-[1.02] font-medium text-[#202F49] max-w-4xl">
            {brandConfig.brandStory.headline}
          </h1>
          <p className="font-serif italic text-xl sm:text-2xl text-[#202F49]/80 max-w-2xl leading-relaxed">
            {brandConfig.brandStory.etymologyNote}
          </p>
        </div>
      </section>

      {/* Founding Narrative */}
      <section className="bg-[#FAF8F4] border-y border-[#202F49]/10 py-20 sm:py-28">
        <div className="mx-auto max-w-[1260px] px-6 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-4 space-y-4">
            <h2 className="font-serif text-3xl font-medium text-[#202F49]">
              Why We Exist
            </h2>
            <p className="text-sm text-[#55657A] leading-relaxed">
              Every detail of our curriculum and mentorship model begins with a single premise: real
              understanding cannot be rushed.
            </p>
          </div>

          <div className="lg:col-span-8 space-y-6">
            {brandConfig.brandStory.paragraphs.map((p, idx) => (
              <p key={idx} className="text-base sm:text-lg text-[#202F49]/82 leading-relaxed">
                {p}
              </p>
            ))}

            <div className="pt-8 grid grid-cols-1 sm:grid-cols-3 gap-6 border-t border-[#202F49]/12">
              {brandConfig.brandStory.values.map((val) => (
                <div key={val.label} className="space-y-1.5">
                  <h3 className="text-sm font-semibold text-[#202F49]">{val.label}</h3>
                  <p className="text-xs text-[#55657A] leading-relaxed">{val.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Think. Learn. Grow. Pillars */}
      <section className="bg-[#101B2D] text-[#EBE5D9] py-20 sm:py-28">
        <div className="mx-auto max-w-[1260px] px-6 sm:px-8 space-y-12">
          <div className="max-w-2xl space-y-3">
            <span className="text-xs font-medium uppercase tracking-wider text-[#C1AB87]">
              Guiding Philosophy
            </span>
            <h2 className="font-serif text-4xl sm:text-5xl font-medium text-[#FAF8F4]">
              {brandConfig.tagline}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {brandConfig.chapters.map((chap) => (
              <div
                key={chap.id}
                className="rounded-2xl bg-[#182740]/75 border border-[#EBE5D9]/12 p-8 space-y-4"
              >
                <div className="text-xs text-[#C1AB87]">{chap.number}</div>
                <h3 className="font-serif text-3xl font-medium text-[#FAF8F4]">{chap.word}</h3>
                <p className="text-sm text-[#EBE5D9]/85 leading-relaxed">{chap.title}</p>
                <p className="text-xs text-[#EBE5D9]/70 leading-relaxed">{chap.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mentorship Standards */}
      <section className="bg-[#EBE5D9] py-20 sm:py-28">
        <div className="mx-auto max-w-[1260px] px-6 sm:px-8 space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl space-y-3">
              <span className="text-xs font-medium uppercase tracking-wider text-[#55657A]">
                Mentorship Craft
              </span>
              <h2 className="font-serif text-3xl sm:text-5xl font-medium text-[#202F49]">
                How we select and guide educators.
              </h2>
            </div>
            <Link
              to="/book"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#202F49] text-[#FAF8F4] text-xs font-medium self-start"
            >
              Book a Consultation
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {brandConfig.facultyStandards.map((std, i) => (
              <div
                key={std.title}
                className="rounded-2xl bg-[#FAF8F4] border border-[#202F49]/12 p-7 space-y-3"
              >
                <div className="text-xs font-medium text-[#C1AB87] tabular-nums">0{i + 1}</div>
                <h3 className="font-serif text-2xl font-medium text-[#202F49]">{std.title}</h3>
                <p className="text-sm text-[#202F49]/76 leading-relaxed">{std.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { ThinkLearnGrowChapters } from '../components/home/ThinkLearnGrowChapters';
import { LearningExperienceShowcase } from '../components/home/LearningExperienceShowcase';
import { InteractiveLearningDemo } from '../components/InteractiveLearningDemo';

export const ApproachPage: React.FC = () => {
  return (
    <div className="pt-28 sm:pt-36">
      <section className="bg-[#EBE5D9] pb-16 sm:pb-24">
        <div className="mx-auto max-w-[1260px] px-6 sm:px-8 space-y-5">
          <span className="text-xs font-medium uppercase tracking-wider text-[#55657A] block">
            Learning Philosophy & How It Works
          </span>
          <h1 className="font-serif text-[clamp(2.75rem,5.4vw,4.9rem)] leading-[1.03] font-medium text-[#202F49] max-w-4xl">
            Think deeply. Learn clearly. Grow independently.
          </h1>
          <p className="text-base sm:text-lg text-[#202F49]/80 max-w-2xl leading-relaxed">
            Our pedagogy replaces rushed coverage with patient inquiry—helping learners see the
            logical beauty beneath every discipline.
          </p>
        </div>
      </section>

      <ThinkLearnGrowChapters />

      <LearningExperienceShowcase />

      <section className="py-20 sm:py-28 bg-[#EBE5D9]">
        <div className="mx-auto max-w-[1260px] px-6 sm:px-8 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl space-y-2">
              <span className="text-xs font-medium uppercase tracking-wider text-[#55657A]">
                Try the Approach
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#202F49]">
                Interactive Conceptual Demonstrations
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
          <InteractiveLearningDemo />
        </div>
      </section>
    </div>
  );
};

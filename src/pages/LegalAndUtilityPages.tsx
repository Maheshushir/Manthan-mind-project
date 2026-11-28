import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { brandConfig } from '../config/brandConfig';
import { FaqAccordion } from '../components/home/FaqAccordion';

export const FaqPage: React.FC = () => (
  <div className="pt-28 sm:pt-36 pb-24 bg-[#FAF8F4]">
    <div className="mx-auto max-w-[960px] px-6 sm:px-8 space-y-12">
      <div className="space-y-4">
        <span className="text-xs font-medium uppercase tracking-wider text-[#55657A] block">
          Frequently Asked Questions
        </span>
        <h1 className="font-serif text-[clamp(2.5rem,4.8vw,4.2rem)] leading-[1.05] font-medium text-[#202F49]">
          Questions about learning at Manthan Minds.
        </h1>
      </div>

      <FaqAccordion items={brandConfig.faqs} />

      <div className="rounded-2xl bg-[#EBE5D9]/70 border border-[#202F49]/12 p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div className="space-y-1">
          <h2 className="font-serif text-2xl font-medium text-[#202F49]">Still have a question?</h2>
          <p className="text-sm text-[#55657A]">
            Speak directly with an academic advisor or schedule a consultation.
          </p>
        </div>
        <Link
          to="/book"
          className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#202F49] text-[#FAF8F4] text-xs font-medium shrink-0 self-start sm:self-auto"
        >
          Book a Consultation
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </div>
  </div>
);

export const PrivacyPage: React.FC = () => (
  <div className="pt-28 sm:pt-36 pb-24 bg-[#FAF8F4]">
    <div className="mx-auto max-w-[820px] px-6 sm:px-8 space-y-8">
      <header className="space-y-3 border-b border-[#202F49]/12 pb-6">
        <span className="text-xs font-medium uppercase tracking-wider text-[#55657A]">
          Legal & Trust
        </span>
        <h1 className="font-serif text-4xl sm:text-5xl font-medium text-[#202F49]">
          Privacy Policy
        </h1>
      </header>
      <div className="space-y-6 text-sm sm:text-base text-[#202F49]/80 leading-relaxed">
        <p>
          {brandConfig.brandName} respects the privacy of families, parents, guardians, and
          learners. Information shared through consultation or contact enquiries is used strictly to
          respond to your request and guide educational placement.
        </p>
        <h2 className="font-serif text-2xl font-medium text-[#202F49]">
          Interactive Demonstrations
        </h2>
        <p>
          Interactive conceptual demonstrations on this website run locally in your browser and do
          not collect, store, or transmit personal information about children or visitors.
        </p>
        <h2 className="font-serif text-2xl font-medium text-[#202F49]">
          Student Media & Testimonials
        </h2>
        <p>
          Identifiable student media, academic stories, or family testimonials are never published
          without explicit informed consent.
        </p>
      </div>
    </div>
  </div>
);

export const TermsPage: React.FC = () => (
  <div className="pt-28 sm:pt-36 pb-24 bg-[#FAF8F4]">
    <div className="mx-auto max-w-[820px] px-6 sm:px-8 space-y-8">
      <header className="space-y-3 border-b border-[#202F49]/12 pb-6">
        <span className="text-xs font-medium uppercase tracking-wider text-[#55657A]">
          Legal & Trust
        </span>
        <h1 className="font-serif text-4xl sm:text-5xl font-medium text-[#202F49]">
          Terms and Conditions
        </h1>
      </header>
      <div className="space-y-6 text-sm sm:text-base text-[#202F49]/80 leading-relaxed">
        <p>
          By accessing the {brandConfig.brandName} website, you agree to use its educational
          resources and interactive tools for personal, non-commercial informational purposes.
        </p>
        <h2 className="font-serif text-2xl font-medium text-[#202F49]">
          Program Guidance & Enrolment
        </h2>
        <p>
          Curriculum tracks, pacing recommendations, and mentorship formats are confirmed
          individually following a discovery consultation with parents or guardians.
        </p>
      </div>
    </div>
  </div>
);

export const NotFoundPage: React.FC = () => (
  <div className="pt-36 pb-28 bg-[#EBE5D9] min-h-[75vh] flex items-center">
    <div className="mx-auto max-w-[720px] px-6 text-center space-y-6">
      <div className="text-xs font-medium uppercase tracking-wider text-[#55657A]">
        404 · Page Not Found
      </div>
      <h1 className="font-serif text-5xl sm:text-6xl font-medium text-[#202F49]">
        This path leads beyond our map.
      </h1>
      <p className="text-sm sm:text-base text-[#202F49]/78 max-w-md mx-auto leading-relaxed">
        Return home or explore our curriculum pathways to continue your journey with Manthan Minds.
      </p>
      <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
        <Link
          to="/"
          className="px-6 py-3 rounded-xl bg-[#202F49] text-[#FAF8F4] text-sm font-medium"
        >
          Return Home
        </Link>
        <Link
          to="/programs"
          className="px-6 py-3 rounded-xl border border-[#202F49]/22 text-[#202F49] text-sm font-medium"
        >
          Explore Programs
        </Link>
      </div>
    </div>
  </div>
);

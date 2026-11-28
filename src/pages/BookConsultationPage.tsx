import React, { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { CheckCircle2 } from 'lucide-react';
import { brandConfig } from '../config/brandConfig';

export const BookConsultationPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const initialProgram = searchParams.get('program') || '';

  const [role, setRole] = useState<'Parent' | 'Student'>('Parent');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [studentAge, setStudentAge] = useState('');
  const [selectedProgram, setSelectedProgram] = useState(initialProgram);
  const [preferredFormat, setPreferredFormat] = useState('1-on-1 Mentorship');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (initialProgram) {
      setSelectedProgram(initialProgram);
    }
  }, [initialProgram]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !email.includes('@')) {
      setError('Please enter your name and a valid email address.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  const selectedProgramObj = brandConfig.programs.find((p) => p.slug === selectedProgram);

  return (
    <div className="pt-28 sm:pt-36 pb-24 bg-[#EBE5D9]">
      <div className="mx-auto max-w-[1160px] px-6 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Context */}
          <div className="lg:col-span-5 space-y-6">
            <span className="text-xs font-medium uppercase tracking-wider text-[#55657A] block">
              Book a Consultation
            </span>
            <h1 className="font-serif text-[clamp(2.5rem,4.8vw,4.1rem)] leading-[1.04] font-medium text-[#202F49]">
              Begin with an unhurried conversation.
            </h1>
            <p className="text-sm sm:text-base text-[#202F49]/80 leading-relaxed">
              Every Manthan Minds journey begins with listening. During your discovery
              consultation, we explore your learner’s curiosity, conceptual foundations, and ideal
              format before recommending any pathway.
            </p>

            <div className="rounded-2xl bg-[#FAF8F4] border border-[#202F49]/12 p-6 space-y-4">
              <div className="text-xs font-semibold text-[#202F49]">What to Expect</div>
              <ul className="space-y-3 text-xs sm:text-sm text-[#202F49]/78">
                <li className="flex items-start gap-3">
                  <span className="text-[#C1AB87] font-semibold tabular-nums">01</span>
                  <span>A calm 30-minute conversation with an academic advisor.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-[#C1AB87] font-semibold tabular-nums">02</span>
                  <span>Optional gentle diagnostic dialogue with the learner—zero pressure.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-[#C1AB87] font-semibold tabular-nums">03</span>
                  <span>A tailored pathway suggestion aligned with your family’s goals.</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Right Form / Confirmation */}
          <div className="lg:col-span-7">
            <div className="glass-ivory rounded-2xl p-7 sm:p-10">
              {submitted ? (
                <div className="space-y-6 py-4">
                  <div className="inline-flex items-center gap-2 text-sm font-medium text-[#202F49]">
                    <CheckCircle2 className="w-5 h-5 text-[#202F49]" />
                    Consultation Request Prepared
                  </div>
                  <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#202F49]">
                    Thank you, {name}.
                  </h2>
                  <p className="text-sm text-[#202F49]/80 leading-relaxed">
                    Your consultation summary has been recorded for{' '}
                    <span className="font-medium text-[#202F49]">{email}</span>
                    {selectedProgramObj ? (
                      <>
                        {' '}
                        regarding{' '}
                        <span className="font-medium text-[#202F49]">
                          {selectedProgramObj.title}
                        </span>
                      </>
                    ) : null}
                    .
                  </p>

                  <div className="rounded-xl bg-[#FAF8F4] border border-[#202F49]/12 p-5 text-xs space-y-2 text-[#202F49]/80">
                    <div>
                      <span className="text-[#55657A]">Enquirer:</span> {role}
                    </div>
                    {studentAge && (
                      <div>
                        <span className="text-[#55657A]">Learner Age / Grade:</span> {studentAge}
                      </div>
                    )}
                    <div>
                      <span className="text-[#55657A]">Preferred Format:</span> {preferredFormat}
                    </div>
                    {notes && (
                      <div>
                        <span className="text-[#55657A]">Learning Context:</span> {notes}
                      </div>
                    )}
                  </div>

                  <div className="flex flex-wrap gap-4 pt-2">
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="px-4 py-2.5 rounded-lg border border-[#202F49]/20 text-xs font-medium text-[#202F49] cursor-pointer"
                    >
                      Edit Details
                    </button>
                    <Link
                      to="/programs"
                      className="px-4 py-2.5 rounded-lg bg-[#202F49] text-[#FAF8F4] text-xs font-medium"
                    >
                      Explore Programs
                    </Link>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6" noValidate>
                  <div className="space-y-2">
                    <span className="text-xs font-medium text-[#55657A] block">I am enquiring as a</span>
                    <div className="inline-flex p-1 rounded-xl bg-[#EBE5D9] border border-[#202F49]/10">
                      {(['Parent', 'Student'] as const).map((r) => (
                        <button
                          key={r}
                          type="button"
                          onClick={() => setRole(r)}
                          className={`px-4 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                            role === r
                              ? 'bg-[#202F49] text-[#FAF8F4]'
                              : 'text-[#202F49]/75 hover:text-[#202F49]'
                          }`}
                        >
                          {r}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="space-y-1.5">
                      <label htmlFor="consult-name" className="text-xs font-medium text-[#202F49] block">
                        Full Name *
                      </label>
                      <input
                        id="consult-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your full name"
                        className="w-full px-3.5 py-2.5 rounded-lg bg-[#FAF8F4] border border-[#202F49]/15 text-sm text-[#202F49] focus:outline-none focus:border-[#202F49]"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="consult-email" className="text-xs font-medium text-[#202F49] block">
                        Email Address *
                      </label>
                      <input
                        id="consult-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="name@example.com"
                        className="w-full px-3.5 py-2.5 rounded-lg bg-[#FAF8F4] border border-[#202F49]/15 text-sm text-[#202F49] focus:outline-none focus:border-[#202F49]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="space-y-1.5">
                      <label htmlFor="consult-age" className="text-xs font-medium text-[#202F49] block">
                        Learner Age or Grade
                      </label>
                      <input
                        id="consult-age"
                        type="text"
                        value={studentAge}
                        onChange={(e) => setStudentAge(e.target.value)}
                        placeholder="e.g., Age 12 / Grade 7"
                        className="w-full px-3.5 py-2.5 rounded-lg bg-[#FAF8F4] border border-[#202F49]/15 text-sm text-[#202F49] focus:outline-none focus:border-[#202F49]"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="consult-format" className="text-xs font-medium text-[#202F49] block">
                        Preferred Format
                      </label>
                      <select
                        id="consult-format"
                        value={preferredFormat}
                        onChange={(e) => setPreferredFormat(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-lg bg-[#FAF8F4] border border-[#202F49]/15 text-sm text-[#202F49] focus:outline-none focus:border-[#202F49]"
                      >
                        <option value="1-on-1 Mentorship">1-on-1 Mentorship</option>
                        <option value="Small Cohort (Up to 5)">Small Cohort (Up to 5)</option>
                        <option value="Open to Recommendation">Open to Recommendation</option>
                      </select>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="consult-program" className="text-xs font-medium text-[#202F49] block">
                      Program of Interest
                    </label>
                    <select
                      id="consult-program"
                      value={selectedProgram}
                      onChange={(e) => setSelectedProgram(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-lg bg-[#FAF8F4] border border-[#202F49]/15 text-sm text-[#202F49] focus:outline-none focus:border-[#202F49]"
                    >
                      <option value="">Help me choose during the consultation</option>
                      {brandConfig.programs.map((prog) => (
                        <option key={prog.slug} value={prog.slug}>
                          {prog.title} ({prog.ageGroup})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="consult-notes" className="text-xs font-medium text-[#202F49] block">
                      What would you like your learner to strengthen or explore?
                    </label>
                    <textarea
                      id="consult-notes"
                      rows={4}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Share interests, school curriculum, or questions..."
                      className="w-full px-3.5 py-2.5 rounded-lg bg-[#FAF8F4] border border-[#202F49]/15 text-sm text-[#202F49] focus:outline-none focus:border-[#202F49]"
                    />
                  </div>

                  {error && (
                    <p className="text-xs font-medium text-red-700" role="alert">
                      {error}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="w-full py-3.5 rounded-xl bg-[#202F49] text-[#FAF8F4] text-sm font-medium hover:bg-[#101B2D] active:scale-[0.99] transition-all cursor-pointer"
                  >
                    Request Discovery Consultation
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

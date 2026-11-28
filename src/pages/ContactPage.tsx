import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2 } from 'lucide-react';
import { brandConfig } from '../config/brandConfig';

export const ContactPage: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('Admissions & Programs');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.includes('@') || !message.trim()) {
      setError('Please complete your name, a valid email address, and your message.');
      return;
    }
    setError('');
    setSent(true);
  };

  return (
    <div className="pt-28 sm:pt-36 pb-24 bg-[#EBE5D9]">
      <div className="mx-auto max-w-[1160px] px-6 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-5 space-y-6">
          <span className="text-xs font-medium uppercase tracking-wider text-[#55657A] block">
            Contact Manthan Minds
          </span>
          <h1 className="font-serif text-[clamp(2.5rem,4.8vw,4.1rem)] leading-[1.04] font-medium text-[#202F49]">
            We welcome thoughtful questions.
          </h1>
          <p className="text-sm sm:text-base text-[#202F49]/80 leading-relaxed">
            Reach out regarding curriculum alignment, mentorship availability, or general
            educational enquiries.
          </p>

          <div className="rounded-2xl bg-[#FAF8F4] border border-[#202F49]/12 p-6 space-y-4 text-sm">
            <div>
              <div className="text-xs text-[#55657A]">Format</div>
              <div className="font-medium text-[#202F49] mt-0.5">
                {brandConfig.contact.consultationMode}
              </div>
            </div>
            {brandConfig.contact.email && (
              <div>
                <div className="text-xs text-[#55657A]">Email</div>
                <a
                  href={`mailto:${brandConfig.contact.email}`}
                  className="font-medium text-[#202F49] hover:underline"
                >
                  {brandConfig.contact.email}
                </a>
              </div>
            )}
            {brandConfig.contact.phone && (
              <div>
                <div className="text-xs text-[#55657A]">Telephone</div>
                <a
                  href={`tel:${brandConfig.contact.phone}`}
                  className="font-medium text-[#202F49] hover:underline"
                >
                  {brandConfig.contact.phone}
                </a>
              </div>
            )}
            {brandConfig.contact.location && (
              <div>
                <div className="text-xs text-[#55657A]">Location</div>
                <div className="font-medium text-[#202F49]">{brandConfig.contact.location}</div>
              </div>
            )}
            <div className="pt-2 border-t border-[#202F49]/10">
              <Link
                to="/book"
                className="text-xs font-medium text-[#202F49] underline underline-offset-4 decoration-[#C1AB87]"
              >
                Looking for a structured learner discovery session? Book a consultation →
              </Link>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="rounded-2xl bg-[#FAF8F4] border border-[#202F49]/12 p-7 sm:p-10">
            {sent ? (
              <div className="space-y-4 py-6">
                <div className="inline-flex items-center gap-2 text-sm font-medium text-[#202F49]">
                  <CheckCircle2 className="w-5 h-5" />
                  Enquiry Recorded
                </div>
                <h2 className="font-serif text-3xl font-medium text-[#202F49]">
                  Thank you for writing to us, {name}.
                </h2>
                <p className="text-sm text-[#202F49]/78 leading-relaxed">
                  Your note regarding <span className="font-medium">{subject}</span> has been
                  prepared for follow-up at <span className="font-medium">{email}</span>.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSent(false);
                    setMessage('');
                  }}
                  className="px-4 py-2 rounded-lg border border-[#202F49]/20 text-xs font-medium text-[#202F49] cursor-pointer"
                >
                  Send Another Enquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <label htmlFor="contact-name" className="text-xs font-medium text-[#202F49] block">
                      Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-lg bg-[#EBE5D9]/35 border border-[#202F49]/15 text-sm text-[#202F49] focus:outline-none focus:border-[#202F49]"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label htmlFor="contact-email" className="text-xs font-medium text-[#202F49] block">
                      Email *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-lg bg-[#EBE5D9]/35 border border-[#202F49]/15 text-sm text-[#202F49] focus:outline-none focus:border-[#202F49]"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="contact-subject" className="text-xs font-medium text-[#202F49] block">
                    Topic
                  </label>
                  <select
                    id="contact-subject"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-lg bg-[#EBE5D9]/35 border border-[#202F49]/15 text-sm text-[#202F49] focus:outline-none focus:border-[#202F49]"
                  >
                    <option value="Admissions & Programs">Admissions & Programs</option>
                    <option value="Educator & Mentorship Partnerships">
                      Educator & Mentorship Partnerships
                    </option>
                    <option value="General Enquiry">General Enquiry</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="contact-message" className="text-xs font-medium text-[#202F49] block">
                    Message *
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-lg bg-[#EBE5D9]/35 border border-[#202F49]/15 text-sm text-[#202F49] focus:outline-none focus:border-[#202F49]"
                  />
                </div>

                {error && (
                  <p className="text-xs font-medium text-red-700" role="alert">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  className="px-6 py-3.5 rounded-xl bg-[#202F49] text-[#FAF8F4] text-sm font-medium hover:bg-[#101B2D] transition-colors cursor-pointer"
                >
                  Send Enquiry
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

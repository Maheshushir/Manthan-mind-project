import React from 'react';
import { Link } from 'react-router-dom';
import { BrandLogo } from './BrandLogo';
import { brandConfig } from '../config/brandConfig';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();
  const { contact } = brandConfig;

  return (
    <footer className="bg-[#101B2D] text-[#EBE5D9] border-t border-[#EBE5D9]/10">
      <div className="mx-auto max-w-[1260px] px-6 sm:px-8 py-16 sm:py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-14 border-b border-[#EBE5D9]/12">
          {/* Brand Column */}
          <div className="md:col-span-4 space-y-5">
            <Link to="/" className="inline-block">
              <BrandLogo variant="ivory" showTagline />
            </Link>
            <p className="text-sm leading-relaxed text-[#EBE5D9]/75 max-w-sm">
              An educational sanctuary dedicated to conceptual clarity, Socratic mentorship, and
              calm intellectual growth.
            </p>
            {contact.learningPortalUrl && (
              <a
                href={contact.learningPortalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block text-xs font-medium text-[#C1AB87] hover:underline"
              >
                Learner Portal Sign In
              </a>
            )}
          </div>

          {/* Navigation */}
          <div className="md:col-span-2 space-y-3.5">
            <h3 className="text-xs font-medium tracking-wider uppercase text-[#C1AB87]">
              Explore
            </h3>
            <ul className="space-y-2.5 text-sm text-[#EBE5D9]/80">
              <li>
                <Link to="/" className="hover:text-[#FAF8F4] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-[#FAF8F4] transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/approach" className="hover:text-[#FAF8F4] transition-colors">
                  Our Approach
                </Link>
              </li>
              <li>
                <Link to="/resources" className="hover:text-[#FAF8F4] transition-colors">
                  Resources
                </Link>
              </li>
              <li>
                <Link to="/faq" className="hover:text-[#FAF8F4] transition-colors">
                  FAQs
                </Link>
              </li>
            </ul>
          </div>

          {/* Programs */}
          <div className="md:col-span-3 space-y-3.5">
            <h3 className="text-xs font-medium tracking-wider uppercase text-[#C1AB87]">
              Programs
            </h3>
            <ul className="space-y-2.5 text-sm text-[#EBE5D9]/80">
              {brandConfig.programs.map((program) => (
                <li key={program.slug}>
                  <Link
                    to={`/programs/${program.slug}`}
                    className="hover:text-[#FAF8F4] transition-colors"
                  >
                    {program.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Consultation & Contact */}
          <div className="md:col-span-3 space-y-3.5">
            <h3 className="text-xs font-medium tracking-wider uppercase text-[#C1AB87]">
              Admissions & Contact
            </h3>
            <div className="space-y-2.5 text-sm text-[#EBE5D9]/80">
              <p>{contact.consultationMode}</p>
              {contact.email && (
                <p>
                  <a
                    href={`mailto:${contact.email}`}
                    className="hover:text-[#FAF8F4] transition-colors"
                  >
                    {contact.email}
                  </a>
                </p>
              )}
              {contact.phone && (
                <p>
                  <a
                    href={`tel:${contact.phone}`}
                    className="hover:text-[#FAF8F4] transition-colors"
                  >
                    {contact.phone}
                  </a>
                </p>
              )}
              {contact.location && <p>{contact.location}</p>}
              <div className="pt-2 flex flex-wrap gap-4">
                <Link
                  to="/book"
                  className="text-sm font-medium text-[#FAF8F4] underline underline-offset-4 decoration-[#C1AB87] hover:text-[#C1AB87] transition-colors"
                >
                  Book a Consultation
                </Link>
                <Link
                  to="/contact"
                  className="text-sm font-medium text-[#EBE5D9]/80 hover:text-[#FAF8F4] transition-colors"
                >
                  Send an Enquiry
                </Link>
              </div>
              {contact.socialLinks.length > 0 && (
                <div className="pt-2 flex items-center gap-4 text-xs text-[#EBE5D9]/70">
                  {contact.socialLinks.map((social) => (
                    <a
                      key={social.label}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-[#FAF8F4] transition-colors"
                    >
                      {social.label}
                    </a>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Legal Bottom Row */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#EBE5D9]/65">
          <div className="flex items-center gap-3">
            <span>© {currentYear} {brandConfig.brandName}</span>
            <span aria-hidden="true">·</span>
            <span>{brandConfig.tagline}</span>
          </div>
          <div className="flex items-center gap-6">
            <Link to="/privacy" className="hover:text-[#EBE5D9] transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms" className="hover:text-[#EBE5D9] transition-colors">
              Terms and Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

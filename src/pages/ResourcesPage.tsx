import React, { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Search } from 'lucide-react';
import { brandConfig } from '../config/brandConfig';

export const ResourcesPage: React.FC = () => {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<string>('All');

  const categories = ['All', 'Learning Philosophy', 'Parent Guide', 'Thinking Habits'];

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return brandConfig.resources.filter((r) => {
      const catMatch = category === 'All' || r.category === category;
      const qMatch =
        !q ||
        r.title.toLowerCase().includes(q) ||
        r.summary.toLowerCase().includes(q) ||
        r.category.toLowerCase().includes(q);
      return catMatch && qMatch;
    });
  }, [query, category]);

  return (
    <div className="pt-28 sm:pt-36">
      <section className="bg-[#EBE5D9] pb-14 sm:pb-20">
        <div className="mx-auto max-w-[1260px] px-6 sm:px-8 space-y-5">
          <span className="text-xs font-medium uppercase tracking-wider text-[#55657A] block">
            Resources & Guides
          </span>
          <h1 className="font-serif text-[clamp(2.75rem,5.2vw,4.6rem)] leading-[1.04] font-medium text-[#202F49] max-w-3xl">
            Perspectives on thinking, study craft, and curiosity.
          </h1>
          <p className="text-base sm:text-lg text-[#202F49]/80 max-w-2xl leading-relaxed">
            Concise guides written around the Manthan Minds philosophy for parents and independent
            learners.
          </p>
        </div>
      </section>

      <section className="bg-[#FAF8F4] border-t border-[#202F49]/10 py-16 sm:py-24">
        <div className="mx-auto max-w-[1260px] px-6 sm:px-8 space-y-10">
          {/* Search & Category Filter */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-[#202F49]/10">
            <div className="flex flex-wrap gap-1.5">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                    category === cat
                      ? 'bg-[#202F49] text-[#FAF8F4]'
                      : 'bg-[#EBE5D9]/70 text-[#202F49]/80 hover:text-[#202F49]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="relative w-full md:w-72">
              <Search className="w-4 h-4 text-[#55657A] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search guides..."
                aria-label="Search guides"
                className="w-full pl-10 pr-4 py-2 rounded-lg bg-[#EBE5D9]/45 border border-[#202F49]/15 text-sm text-[#202F49] placeholder:text-[#55657A] focus:outline-none focus:border-[#202F49]"
              />
            </div>
          </div>

          {filtered.length === 0 ? (
            <div className="py-12 text-center space-y-3">
              <p className="font-serif text-2xl text-[#202F49]">No guides matched your search.</p>
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setCategory('All');
                }}
                className="px-4 py-2 rounded-lg bg-[#202F49] text-[#FAF8F4] text-xs font-medium cursor-pointer"
              >
                Reset Search
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {filtered.map((res) => (
                <Link
                  key={res.slug}
                  to={`/resources/${res.slug}`}
                  className="group rounded-2xl bg-[#EBE5D9]/45 border border-[#202F49]/12 p-7 flex flex-col justify-between hover:border-[#202F49]/32 transition-colors"
                >
                  <div className="space-y-3">
                    <div className="flex items-center gap-2 text-xs text-[#55657A]">
                      <span>{res.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{res.readTime}</span>
                    </div>
                    <h2 className="font-serif text-2xl font-medium text-[#202F49] leading-snug">
                      {res.title}
                    </h2>
                    <p className="text-sm text-[#202F49]/76 leading-relaxed">{res.summary}</p>
                  </div>
                  <div className="mt-6 pt-4 border-t border-[#202F49]/10 flex items-center justify-between text-xs font-medium text-[#202F49]">
                    <span>{res.audience}</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export const ResourceDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const guide = brandConfig.resources.find((r) => r.slug === slug);

  if (!guide) {
    return (
      <div className="pt-36 pb-28 bg-[#EBE5D9]">
        <div className="mx-auto max-w-[760px] px-6 text-center space-y-5">
          <h1 className="font-serif text-4xl font-medium text-[#202F49]">Guide not found.</h1>
          <Link
            to="/resources"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#202F49] text-[#FAF8F4] text-sm font-medium"
          >
            Back to Resources
          </Link>
        </div>
      </div>
    );
  }

  const related = brandConfig.resources.filter((r) => r.slug !== guide.slug);

  return (
    <div className="pt-28 sm:pt-36">
      <article className="bg-[#FAF8F4] border-t border-[#202F49]/10 py-16 sm:py-24">
        <div className="mx-auto max-w-[780px] px-6 sm:px-8 space-y-10">
          <Link
            to="/resources"
            className="inline-flex items-center gap-2 text-xs font-medium text-[#55657A] hover:text-[#202F49]"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            All Guides
          </Link>

          <header className="space-y-4">
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#55657A]">
              <span>{guide.category}</span>
              <span aria-hidden="true">·</span>
              <span>{guide.audience}</span>
              <span aria-hidden="true">·</span>
              <span>{guide.readTime}</span>
            </div>
            <h1 className="font-serif text-[clamp(2.25rem,4.4vw,3.6rem)] leading-[1.08] font-medium text-[#202F49]">
              {guide.title}
            </h1>
            <p className="text-base sm:text-lg text-[#202F49]/78 leading-relaxed">{guide.summary}</p>
          </header>

          <div className="rounded-2xl bg-[#EBE5D9]/55 border border-[#202F49]/12 p-6 sm:p-7 space-y-3">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-[#202F49]">
              Key Ideas
            </h2>
            <ul className="space-y-2">
              {guide.keyTakeaways.map((kt, i) => (
                <li key={i} className="text-sm text-[#202F49]/85 flex items-start gap-2.5">
                  <span className="text-[#C1AB87]">—</span>
                  <span>{kt}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-8">
            {guide.sections.map((sec) => (
              <section key={sec.heading} className="space-y-3">
                <h2 className="font-serif text-2xl sm:text-3xl font-medium text-[#202F49]">
                  {sec.heading}
                </h2>
                {sec.body.map((para, i) => (
                  <p key={i} className="text-base text-[#202F49]/82 leading-relaxed">
                    {para}
                  </p>
                ))}
              </section>
            ))}
          </div>

          {/* Related Reading */}
          <div className="pt-12 border-t border-[#202F49]/12 space-y-5">
            <h2 className="font-serif text-2xl font-medium text-[#202F49]">Continue Reading</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {related.map((item) => (
                <Link
                  key={item.slug}
                  to={`/resources/${item.slug}`}
                  className="p-5 rounded-xl bg-[#EBE5D9]/45 border border-[#202F49]/10 hover:border-[#202F49]/28 transition-colors space-y-1.5"
                >
                  <div className="text-xs text-[#55657A]">{item.category}</div>
                  <div className="font-serif text-xl font-medium text-[#202F49]">
                    {item.title}
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </article>
    </div>
  );
};

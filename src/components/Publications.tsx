import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Check,
  ChevronDown,
  Copy,
  FileText,
  Github,
  Link2,
  Quote,
} from 'lucide-react';
import Reveal from './motion/Reveal';
import SectionHeading from './motion/SectionHeading';
import { staggerContainer, staggerItem, viewportOnce } from './motion/variants';
import {
  inPreparation,
  kindLabel,
  publications,
  selfName,
  sortedPublications,
  statusLabel,
  type Publication,
  type PublicationLink,
  type PublicationStatus,
} from '../data/publications';

/** Status colours: brighter for anything a reader can verify right now. */
const statusTone: Record<PublicationStatus, string> = {
  published: 'text-white border-white/40',
  accepted: 'text-white border-white/40',
  preprint: 'text-zinc-200 border-white/25',
  'under-review': 'text-zinc-400 border-white/10',
  'in-preparation': 'text-zinc-500 border-dashed border-white/10',
};

const linkIcon = (label: string) => {
  const key = label.toLowerCase();
  if (key.includes('code') || key.includes('repo')) return Github;
  if (key.includes('doi') || key.includes('arxiv')) return Link2;
  if (key.includes('bib')) return Quote;
  return FileText;
};

const AuthorLine = ({ authors }: { authors: string[] }) => (
  <p className="text-sm text-zinc-400 leading-relaxed">
    {authors.map((author, index) => (
      <span key={`${author}-${index}`}>
        {author === selfName ? (
          <strong className="font-medium text-white underline decoration-white/30 underline-offset-4">
            {author}
          </strong>
        ) : (
          author
        )}
        {index < authors.length - 1 ? ', ' : ''}
      </span>
    ))}
  </p>
);

const CopyBibtex = ({ title, bibtex }: { title: string; bibtex: string }) => {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(bibtex);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard access can be blocked; leave the button in its idle state.
      setCopied(false);
    }
  };

  return (
    <button
      type="button"
      onClick={copy}
      aria-label={copied ? 'BibTeX copied' : `Copy BibTeX for ${title}`}
      className="inline-flex items-center gap-2 text-zinc-500 hover:text-white transition-colors"
    >
      {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
      {copied ? 'Copied' : 'BibTeX'}
    </button>
  );
};

const ArtifactLink = ({ link }: { link: PublicationLink }) => {
  const Icon = linkIcon(link.label);
  const isExternal = link.href.startsWith('http');

  return (
    <a
      href={link.href}
      target={isExternal ? '_blank' : undefined}
      rel={isExternal ? 'noreferrer' : undefined}
      className="inline-flex items-center gap-2 text-white hover:text-zinc-300 transition-colors"
    >
      <Icon className="w-3.5 h-3.5" aria-hidden="true" />
      {link.label}
    </a>
  );
};

const PublicationRow = ({ pub }: { pub: Publication }) => {
  const [abstractOpen, setAbstractOpen] = useState(false);

  return (
    <motion.li
      variants={staggerItem}
      className={`bg-black transition-colors duration-300 hover:bg-white/[0.02] ${
        pub.selected ? 'border-l-2 border-white' : ''
      }`}
    >
      <div className="px-6 py-7 sm:px-8 sm:py-8">
        <div className="flex flex-col sm:flex-row sm:gap-8">
          <div className="sm:w-14 shrink-0 mb-3 sm:mb-0 sm:pt-1">
            <span className="font-mono text-xs text-zinc-600 tabular-nums">
              {pub.year ?? '—'}
            </span>
          </div>

          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2 mb-3">
              <span className="px-2 py-0.5 border border-white/10 text-[10px] font-mono uppercase tracking-[0.16em] text-zinc-400">
                {kindLabel[pub.kind]}
              </span>
              <span
                className={`px-2 py-0.5 border text-[10px] font-mono uppercase tracking-[0.16em] ${
                  statusTone[pub.status]
                }`}
              >
                {statusLabel[pub.status]}
              </span>
            </div>

            <h3 className="text-base sm:text-lg font-medium text-white leading-snug">
              {pub.title}
            </h3>

            <div className="mt-3">
              <AuthorLine authors={pub.authors} />
            </div>

            {(pub.venue || pub.venueDetail) && (
              <p className="mt-2 font-mono text-xs text-zinc-500 leading-relaxed">
                {[pub.venue, pub.venueDetail].filter(Boolean).join(' · ')}
              </p>
            )}

            {pub.abstract && (
              <div className="mt-4">
                <button
                  type="button"
                  onClick={() => setAbstractOpen((open) => !open)}
                  aria-expanded={abstractOpen}
                  className="inline-flex items-center gap-1.5 font-mono text-[11px] text-zinc-500 hover:text-white transition-colors"
                >
                  Abstract
                  <ChevronDown
                    className={`w-3 h-3 transition-transform duration-300 ${
                      abstractOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {abstractOpen && (
                  <p className="mt-3 text-sm text-zinc-400 leading-relaxed max-w-2xl">
                    {pub.abstract}
                  </p>
                )}
              </div>
            )}

            <div className="mt-5 pt-4 border-t border-white/10 flex flex-wrap items-center gap-x-5 gap-y-3 text-xs font-mono">
              {pub.links.map((link) => (
                <ArtifactLink key={`${link.label}-${link.href}`} link={link} />
              ))}
              {pub.bibtex && <CopyBibtex title={pub.title} bibtex={pub.bibtex} />}
              {pub.links.length === 0 && !pub.bibtex && (
                <span className="text-zinc-600">No public artifact attached yet</span>
              )}
            </div>
          </div>
        </div>
      </div>
    </motion.li>
  );
};

const Publications = () => (
  <section
    id="publications"
    className="py-20 sm:py-24 bg-black border-t border-white/10 font-sans"
  >
    <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
      <SectionHeading
        eyebrow="Publications"
        title="Papers, preprints, and what is still under review."
        description="The part of a research record someone else can check. Every entry here carries a status and a resolvable link — nothing is listed as a paper before it is one."
        className="mb-12"
      />

      {publications.length === 0 ? (
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-px bg-white/10 border border-white/10">
            <div className="lg:col-span-3 bg-black p-8 sm:p-10">
              <p className="text-sm font-mono text-zinc-500 tracking-widest uppercase mb-4">
                Current state
              </p>
              <h3 className="text-xl sm:text-2xl font-medium text-white leading-snug max-w-xl">
                Nothing published yet — so nothing is listed.
              </h3>
              <p className="mt-4 text-sm sm:text-base text-zinc-500 leading-relaxed max-w-xl">
                This section fills in the moment a paper exists: accepted at a
                named venue, posted as a preprint, or under review. Until then it
                stays empty on purpose. A citation that cannot be resolved is
                worse than a blank section.
              </p>
              <div className="mt-8 flex flex-col sm:flex-row sm:items-center gap-4">
                <a
                  href="#research-projects"
                  className="group inline-flex items-center gap-3 text-sm font-mono text-white transition-colors hover:text-zinc-300"
                >
                  See the experiments
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </a>
                <a
                  href="#contact"
                  className="text-sm font-mono text-zinc-500 hover:text-white transition-colors"
                >
                  Discuss a collaboration
                </a>
              </div>
            </div>

            <div className="lg:col-span-2 bg-black p-8 sm:p-10">
              <p className="text-sm font-mono text-zinc-500 tracking-widest uppercase mb-5">
                What each entry carries
              </p>
              <ul className="space-y-3">
                {[
                  'Title, author order, venue, and year',
                  'Status: published, accepted, preprint, or under review',
                  'PDF, DOI, arXiv, or repository link',
                  'BibTeX, so the reference is exact',
                ].map((item) => (
                  <li
                    key={item}
                    className="flex gap-3 text-xs font-mono text-zinc-500 leading-relaxed"
                  >
                    <span className="text-zinc-700" aria-hidden="true">
                      /
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
      ) : (
        <motion.ol
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="border border-white/10 divide-y divide-white/10"
        >
          {sortedPublications.map((pub) => (
            <PublicationRow key={pub.id} pub={pub} />
          ))}
        </motion.ol>
      )}

      {inPreparation.length > 0 && (
        <div className="mt-12">
          <Reveal className="mb-6 pb-3 border-b border-white/10">
            <h3 className="text-sm font-mono text-zinc-400">
              In preparation — not submitted, not citable
            </h3>
          </Reveal>
          <ul className="space-y-5">
            {inPreparation.map((item) => (
              <li key={item.title} className="flex flex-col sm:flex-row sm:gap-8">
                <span className="sm:w-32 shrink-0 font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-600 sm:pt-1">
                  {item.stage}
                </span>
                <div>
                  <p className="text-sm text-zinc-200 leading-snug">{item.title}</p>
                  <p className="mt-1 text-xs text-zinc-500 leading-relaxed">{item.note}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}

      <Reveal delay={0.1}>
        <p className="mt-10 text-xs font-mono text-zinc-600 leading-relaxed max-w-3xl">
          Ordered by year, then by how close the work is to publication. Statuses
          are stated by the author, not inferred: a preprint is not a peer-reviewed
          paper, and an under-review submission carries no acceptance guarantee.
        </p>
      </Reveal>
    </div>
  </section>
);

export default Publications;

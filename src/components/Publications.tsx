import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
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
import { academicProfiles } from '../data/profile';
import {
  kindLabel,
  publications,
  selfName,
  sortedPublications,
  statusLabel,
  type Publication,
  type PublicationLink,
  type PublicationStatus,
} from '../data/publications';

const statusTone: Record<PublicationStatus, string> = {
  published: 'bg-emerald-500/10 text-emerald-500 border-emerald-500/30',
  accepted: 'bg-emerald-500/10 text-emerald-500 border-emerald-500/30',
  preprint: 'bg-primary/10 text-primary border-primary/30',
  'under-review': 'bg-amber-500/10 text-amber-500 border-amber-500/30',
  'in-preparation': 'bg-muted text-muted-foreground border-border',
};

const linkIcon = (label: string) => {
  const key = label.toLowerCase();
  if (key.includes('code') || key.includes('repo')) return Github;
  if (key.includes('doi') || key.includes('arxiv')) return Link2;
  if (key.includes('bib')) return Quote;
  return FileText;
};

const AuthorLine = ({ authors }: { authors: string[] }) => (
  <p className="text-sm text-muted-foreground leading-relaxed">
    {authors.map((author, index) => (
      <span key={`${author}-${index}`}>
        {author === selfName ? (
          <strong className="font-semibold text-foreground underline decoration-primary/40 underline-offset-4">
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
      setCopied(false);
    }
  };

  return (
    <button
      type="button"
      onClick={copy}
      aria-label={copied ? 'BibTeX copied' : `Copy BibTeX for ${title}`}
      className="inline-flex items-center gap-1.5 text-muted-foreground hover:text-primary transition-colors"
    >
      {copied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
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
      className="inline-flex items-center gap-1.5 text-foreground hover:text-primary transition-colors"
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
      className={`rounded-xl border bg-surface p-6 sm:p-7 transition-colors hover:border-primary/40 ${
        pub.selected ? 'border-primary/40' : 'border-border'
      }`}
    >
      <div className="flex flex-col sm:flex-row sm:gap-8">
        <div className="sm:w-16 shrink-0 mb-3 sm:mb-0 sm:pt-0.5">
          <span className="font-mono text-xs text-muted-foreground tabular-nums">
            {pub.year ?? '—'}
          </span>
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2 mb-3">
            <span className="px-2.5 py-0.5 rounded-md bg-muted border border-border text-[10px] font-mono uppercase tracking-wider text-muted-foreground">
              {kindLabel[pub.kind]}
            </span>
            <span
              className={`px-2.5 py-0.5 rounded-md border text-[10px] font-mono uppercase tracking-wider ${
                statusTone[pub.status]
              }`}
            >
              {statusLabel[pub.status]}
            </span>
          </div>

          <h3 className="font-display text-lg font-semibold text-foreground leading-snug">
            {pub.title}
          </h3>

          <div className="mt-2">
            <AuthorLine authors={pub.authors} />
          </div>

          {(pub.venue || pub.venueDetail) && (
            <p className="mt-1.5 font-mono text-xs text-primary">
              {[pub.venue, pub.venueDetail].filter(Boolean).join(' · ')}
            </p>
          )}

          {pub.abstract && (
            <div className="mt-3">
              <button
                type="button"
                onClick={() => setAbstractOpen((open) => !open)}
                aria-expanded={abstractOpen}
                className="inline-flex items-center gap-1.5 font-mono text-xs text-muted-foreground hover:text-primary transition-colors"
              >
                Abstract
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    abstractOpen ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>
              {abstractOpen && (
                <p className="mt-2.5 text-sm text-muted-foreground leading-relaxed max-w-2xl">
                  {pub.abstract}
                </p>
              )}
            </div>
          )}

          <div className="mt-4 pt-4 border-t border-border flex flex-wrap items-center gap-5 text-xs font-mono">
            {pub.links.map((link) => (
              <ArtifactLink key={`${link.label}-${link.href}`} link={link} />
            ))}
            {pub.bibtex && <CopyBibtex title={pub.title} bibtex={pub.bibtex} />}
          </div>
        </div>
      </div>
    </motion.li>
  );
};

const Publications = () => (
  <section
    id="publications"
    className="py-20 sm:py-24 bg-background border-t border-border font-sans"
  >
    <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
      <SectionHeading
        eyebrow="Publications"
        title="Papers, preprints & manuscripts."
        description="Academic publications, workshop submissions, and preprints with verifiable links and BibTeX citations."
        className="mb-12"
      />

      {publications.length === 0 ? (
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Clean Placeholder Card */}
            <div className="lg:col-span-7 rounded-xl border border-border bg-surface p-7 sm:p-9 flex flex-col justify-between">
              <div>
                <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-md bg-muted border border-border text-[11px] font-mono text-muted-foreground uppercase tracking-wider mb-4">
                  <BookOpen className="w-3.5 h-3.5 text-primary" />
                  Placeholder · Coming Soon
                </div>
                <h3 className="font-display text-xl sm:text-2xl font-semibold text-foreground leading-snug">
                  Publications will be listed here.
                </h3>
                <p className="mt-3 text-sm sm:text-base text-muted-foreground leading-relaxed max-w-xl">
                  This section is reserved for upcoming peer-reviewed papers, workshop manuscripts, and arXiv preprints in NLP, Vision-Language Models, 3D Vision, Spatial Intelligence, World Models, Embodied AI, and Explainable AI.
                </p>
              </div>

              <div className="mt-7 pt-5 border-t border-border flex flex-wrap items-center gap-6 text-xs font-mono">
                <a
                  href="#projects"
                  className="inline-flex items-center gap-2 text-primary hover:underline font-medium"
                >
                  Explore current projects
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
                <a
                  href="#contact"
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  Collaborate on a paper
                </a>
              </div>
            </div>

            {/* Academic Profiles & Format Spec */}
            <div className="lg:col-span-5 rounded-xl border border-border bg-surface p-7 sm:p-9 flex flex-col justify-between space-y-6">
              <div>
                <p className="text-xs font-mono text-muted-foreground uppercase tracking-wider mb-4">
                  Researcher Profiles
                </p>
                <div className="space-y-2.5">
                  {academicProfiles.map((profile) => (
                    <div
                      key={profile.label}
                      className="flex items-center justify-between py-2 border-b border-border/70 last:border-0 text-xs font-mono"
                    >
                      <span className="text-muted-foreground">{profile.label}</span>
                      {profile.href ? (
                        <a
                          href={profile.href}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 text-primary hover:underline"
                        >
                          Connected
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>
                      ) : (
                        <span className="text-muted-foreground/70">Pending</span>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-border">
                <p className="text-xs font-mono text-muted-foreground uppercase tracking-wider mb-3">
                  Planned Entry Metadata
                </p>
                <ul className="space-y-1.5 text-xs font-mono text-muted-foreground">
                  <li>/ Title, authors, venue, and publication year</li>
                  <li>/ PDF, arXiv, DOI, and reproducible code links</li>
                  <li>/ Expandable abstract and BibTeX citation</li>
                </ul>
              </div>
            </div>
          </div>
        </Reveal>
      ) : (
        <motion.ol
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="space-y-4 list-none"
        >
          {sortedPublications.map((pub) => (
            <PublicationRow key={pub.id} pub={pub} />
          ))}
        </motion.ol>
      )}
    </div>
  </section>
);

export default Publications;

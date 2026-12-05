import { useNavigate, useParams, Link } from 'react-router-dom';
import type { ReactNode } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Github } from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import Reveal from '../components/motion/Reveal';
import { TerminalProvider } from '../components/TerminalContext';
import { findProject, researchProjects } from '../data/projects';

const statusLabel = {
  'artifacts-published': 'Artifacts published',
  'metrics-pending': 'Metrics pending',
} as const;

const Section = ({ title, children }: { title: string; children: ReactNode }) => (
  <section className="border-t border-white/10 pt-8 mt-8 first:border-0 first:pt-0 first:mt-0">
    <h2 className="text-sm font-mono text-zinc-500 tracking-widest uppercase mb-5">
      {title}
    </h2>
    {children}
  </section>
);

const Writeup = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const project = slug ? findProject(slug) : undefined;

  if (!project) {
    return (
      <TerminalProvider>
        <div className="min-h-screen bg-black font-sans">
          <Header />
          <main className="max-w-3xl mx-auto px-6 pt-40 pb-24">
            <h1 className="text-3xl font-semibold text-white mb-4">Note not found</h1>
            <p className="text-zinc-500 mb-8">
              That slug does not match a listed project.
            </p>
            <Link to="/" className="text-sm font-mono text-white hover:text-zinc-300">
              Back to the front page
            </Link>
          </main>
          <Footer />
        </div>
      </TerminalProvider>
    );
  }

  const writeup = project.writeup;
  const notes = researchProjects.filter((item) => item.writeup);
  const index = notes.findIndex((item) => item.slug === project.slug);
  const previous = index > 0 ? notes[index - 1] : undefined;
  const next = index >= 0 && index < notes.length - 1 ? notes[index + 1] : undefined;
  const emptyRows = writeup ? writeup.results.filter((row) => row.value === null).length : 0;

  return (
    <TerminalProvider>
      <div className="min-h-screen bg-black relative font-sans selection:bg-white/30">
        <Header />

        <main className="relative z-10 pt-32 pb-24">
          <div className="max-w-6xl mx-auto px-6 sm:px-8 lg:px-12">
            <button
              onClick={() => navigate(-1)}
              className="group flex items-center gap-2 text-zinc-500 hover:text-white transition-colors mb-8 text-sm font-medium"
            >
              <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
              Back
            </button>

            <div className="flex flex-wrap items-center gap-3 mb-6">
              <span className="px-2 py-1 border border-white/10 bg-white/5 text-[10px] font-mono uppercase tracking-[0.2em] text-zinc-400">
                {project.track}
              </span>
              {writeup && (
                <span
                  className={`px-2 py-1 border text-[10px] font-mono uppercase tracking-[0.2em] ${
                    writeup.status === 'artifacts-published'
                      ? 'border-white/40 text-white'
                      : 'border-white/10 text-zinc-500'
                  }`}
                >
                  {statusLabel[writeup.status]}
                </span>
              )}
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-white max-w-3xl">
              {project.title}
            </h1>

            {writeup && (
              <p className="mt-6 max-w-3xl text-lg sm:text-xl text-zinc-400 leading-relaxed border-l border-white/20 pl-5">
                {writeup.question}
              </p>
            )}

            <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_260px] gap-12 lg:gap-20 mt-12">
              {/* Main column */}
              <div className="max-w-3xl">
                {writeup ? (
                  <>
                    <Section title="Setup">
                      <ul className="space-y-3">
                        {writeup.setup.map((item) => (
                          <li key={item} className="flex gap-3 text-zinc-400 leading-relaxed">
                            <span className="text-zinc-700 font-mono" aria-hidden="true">—</span>
                            {item}
                          </li>
                        ))}
                      </ul>
                    </Section>

                    <Section title="Method">
                      <ol className="space-y-4">
                        {writeup.method.map((item, i) => (
                          <li key={item} className="flex gap-4 text-zinc-400 leading-relaxed">
                            <span className="text-xs font-mono text-zinc-600 pt-1 w-5 shrink-0">
                              {String(i + 1).padStart(2, '0')}
                            </span>
                            {item}
                          </li>
                        ))}
                      </ol>
                    </Section>

                    <Section title="Results">
                      <div className="border border-white/10">
                        {writeup.results.map((row) => (
                          <div
                            key={row.label}
                            className="flex items-center justify-between gap-6 px-4 py-3 border-b border-white/10 last:border-b-0"
                          >
                            <span className="text-sm text-zinc-400">{row.label}</span>
                            <span
                              className={`text-sm font-mono ${
                                row.value ? 'text-white' : 'text-zinc-700'
                              }`}
                              title={row.value ? undefined : 'Not recorded during the run'}
                            >
                              {row.value ?? '—'}
                            </span>
                          </div>
                        ))}
                      </div>
                      {writeup.resultsNote && (
                        <p className="mt-4 text-xs font-mono text-zinc-600 leading-relaxed">
                          {emptyRows > 0 && `${emptyRows} row${emptyRows > 1 ? 's' : ''} unrecorded. `}
                          {writeup.resultsNote}
                        </p>
                      )}
                    </Section>

                    <Section title="Failure analysis">
                      <p className="text-zinc-400 leading-relaxed">{writeup.failureAnalysis}</p>
                    </Section>

                    <Section title="Limitations">
                      <ul className="space-y-3">
                        {writeup.limitations.map((item) => (
                          <li key={item} className="flex gap-3 text-zinc-400 leading-relaxed">
                            <span className="text-zinc-700 font-mono" aria-hidden="true">—</span>
                            {item}
                          </li>
                        ))}
                      </ul>
                    </Section>

                    <Section title="Next">
                      <ol className="space-y-4">
                        {writeup.nextSteps.map((item, i) => (
                          <li key={item} className="flex gap-4 text-zinc-400 leading-relaxed">
                            <span className="text-xs font-mono text-zinc-600 pt-1 w-5 shrink-0">
                              {String(i + 1).padStart(2, '0')}
                            </span>
                            {item}
                          </li>
                        ))}
                      </ol>
                    </Section>
                  </>
                ) : (
                  <div className="border border-white/10 p-8">
                    <h2 className="text-lg font-medium text-white mb-3">Note in progress</h2>
                    <p className="text-zinc-500 leading-relaxed">{project.description}</p>
                    <p className="mt-4 text-sm text-zinc-600 leading-relaxed">
                      Engineering case studies follow a different template — deployment
                      constraints, pipeline shape, and failure handling — and have not
                      been written yet. The repository is the current record.
                    </p>
                  </div>
                )}
              </div>

              {/* Sidebar */}
              <aside className="lg:sticky lg:top-28 self-start space-y-8">
                <div>
                  <h2 className="text-xs font-mono text-zinc-500 tracking-widest uppercase mb-4">
                    Artifacts
                  </h2>
                  <div className="space-y-3 text-sm">
                    {project.demo ? (
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center gap-2 text-white hover:text-zinc-300 transition-colors"
                      >
                        {project.demoLabel ?? 'Open project'}
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    ) : (
                      <p className="text-zinc-600">No public demo yet.</p>
                    )}
                    {project.github ? (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center gap-2 text-zinc-400 hover:text-white transition-colors"
                      >
                        <Github className="w-3.5 h-3.5" />
                        Source
                      </a>
                    ) : (
                      <p className="text-zinc-600">Repository not published.</p>
                    )}
                  </div>
                </div>

                <div>
                  <h2 className="text-xs font-mono text-zinc-500 tracking-widest uppercase mb-4">
                    Tags
                  </h2>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-1 bg-white/5 border border-white/10 text-[11px] font-mono text-zinc-400"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="border-t border-white/10 pt-6">
                  <p className="text-xs font-mono text-zinc-600 leading-relaxed">
                    No publications or preprints are attached to this note.
                  </p>
                </div>
              </aside>
            </div>

            {/* Prev / next notes */}
            <Reveal className="mt-20 border-t border-white/10 pt-8 flex flex-col sm:flex-row gap-6 sm:justify-between">
              {previous ? (
                <Link
                  to={`/work/${previous.slug}`}
                  className="group text-left max-w-xs"
                >
                  <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-zinc-600">
                    Previous note
                  </span>
                  <span className="mt-2 block text-sm text-zinc-300 group-hover:text-white transition-colors">
                    {previous.title}
                  </span>
                </Link>
              ) : (
                <span />
              )}
              {next && (
                <Link
                  to={`/work/${next.slug}`}
                  className="group text-left sm:text-right max-w-xs sm:ml-auto"
                >
                  <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-zinc-600">
                    Next note
                  </span>
                  <span className="mt-2 flex items-center gap-2 text-sm text-zinc-300 group-hover:text-white transition-colors sm:justify-end">
                    {next.title}
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              )}
            </Reveal>
          </div>
        </main>

        <Footer />
      </div>
    </TerminalProvider>
  );
};

export default Writeup;

import React, { useState, useEffect, useRef } from 'react';
import { X, Terminal as TerminalIcon } from 'lucide-react';
import { useTerminal } from './TerminalContext';
import { publications, statusLabel } from '../data/publications';

interface CommandOutput {
  id: string;
  command: string;
  output: React.ReactNode;
}

const TerminalOverlay: React.FC = () => {
  const { isTerminalOpen, closeTerminal } = useTerminal();
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<CommandOutput[]>([]);
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isTerminalOpen) {
      document.body.style.overflow = 'hidden';
      setTimeout(() => inputRef.current?.focus(), 100);

      if (history.length === 0) {
        setHistory([
          {
            id: 'welcome',
            command: '',
            output: (
              <div className="mb-4">
                <div className="text-blue-400 font-bold">
                  AI Researcher &amp; ML Engineer Terminal
                </div>
                <div className="text-zinc-400 mt-1">
                  Type &apos;help&apos; to inspect research areas, publications, projects, and skills.
                </div>
              </div>
            ),
          },
        ]);
      }
    } else {
      document.body.style.overflow = '';
    }

    return () => {
      document.body.style.overflow = '';
    };
  }, [isTerminalOpen, history.length]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isTerminalOpen) {
        closeTerminal();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isTerminalOpen, closeTerminal]);

  const handleCommand = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    let output: React.ReactNode = null;
    const cmd = input.trim().toLowerCase();

    switch (cmd) {
      case 'help':
        output = (
          <ul className="list-disc pl-5 mt-2 space-y-1">
            <li><span className="font-bold text-blue-400">about</span> - Researcher &amp; engineer profile.</li>
            <li><span className="font-bold text-blue-400">experience</span> - Industry &amp; internship experience.</li>
            <li><span className="font-bold text-blue-400">research</span> - Core AI research areas.</li>
            <li><span className="font-bold text-blue-400">publications</span> - Publications status.</li>
            <li><span className="font-bold text-blue-400">projects</span> - Unified research &amp; engineering projects.</li>
            <li><span className="font-bold text-blue-400">skills</span> - Deep learning, AI automation, and MLOps stack.</li>
            <li><span className="font-bold text-blue-400">contact</span> - Email and researcher links.</li>
            <li><span className="font-bold text-blue-400">ls</span> - List portfolio files.</li>
            <li><span className="font-bold text-blue-400">cat [file]</span> - Inspect file contents.</li>
            <li><span className="font-bold text-blue-400">clear</span> / <span className="font-bold text-blue-400">exit</span></li>
          </ul>
        );
        break;
      case 'about':
        output =
          "Rakib Uddin — AI Researcher & Machine Learning Engineer (B.Sc. CSE, Cox's Bazar International University).";
        break;
      case 'experience':
        output =
          'Machine Learning Engineer (Internship) — FlyRank AI (Jun 2026 – Sep 2026 · Remote)\n• Built an end-to-end Search Intelligence & Content Opportunity Scoring pipeline using pseudonymized search-performance data.\n• Developed leakage-aware features, leakage audits, error analysis, feature interpretation, and ranked recommendations.\n• Published the resulting analysis as a deployed research paper with reproducible notebooks and documentation.';
        break;
      case 'research':
        output =
          'Research Areas:\n- Natural Language Processing (NLP)\n- Vision-Language Models (VLMs)\n- 3D Vision\n- Spatial Intelligence\n- World Models\n- Embodied AI\n- Explainable AI (XAI)';
        break;
      case 'publications':
        output = publications.length
          ? publications
              .map(
                (paper) =>
                  `${paper.year ?? 'n.d.'} — ${paper.title} (${statusLabel[paper.status]}${
                    paper.venue ? `, ${paper.venue}` : ''
                  })`,
              )
              .join('\n')
          : 'Publications section is currently a placeholder — papers and preprints will be listed once published or posted.';
        break;
      case 'projects':
        output =
          'Research: Vision Transformer pet classification, Token classification (CoNLL-2003), Audio classification, Anomaly detection in time series, Speech emotion recognition.\nEngineering: House-price prediction app, End-to-end MLOps pipeline, AI-powered face mask detector.';
        break;
      case 'skills':
        output =
          'Research & ML: PyTorch, TensorFlow, Transformers, Scikit-learn, OpenCV, YOLOv5, Pandas, NumPy.\nAI Automation: LangChain, RAG, GraphRAG, FastAPI, Gradio.\nEngineering & MLOps: Python, C++, TypeScript, React, Golang, Docker, Kubernetes, MLflow, DVC, Grafana, Git.';
        break;
      case 'contact':
        output =
          'Email: rakibuddinraki2003@gmail.com\nGitHub: github.com/MDrakib-uddin\nHugging Face: huggingface.co/rakib730\nLinkedIn: linkedin.com/in/rakib-uddin-4050381b4/';
        break;
      case 'ls':
        output = (
          <div className="flex flex-wrap gap-4 text-cyan-400">
            <span>about.txt</span>
            <span>experience.md</span>
            <span>research.txt</span>
            <span>publications.bib</span>
            <span>projects.md</span>
            <span>skills.json</span>
            <span>contact.cfg</span>
          </div>
        );
        break;
      case 'cat about.txt':
        output =
          "Rakib Uddin — AI Researcher & Machine Learning Engineer studying CSE at Cox's Bazar International University.";
        break;
      case 'cat experience.md':
        output =
          '# Experience\n## Machine Learning Engineer (Internship) — FlyRank AI (Jun 2026 – Sep 2026 · Remote)\n- End-to-end Search Intelligence & Content Opportunity Scoring pipeline\n- Leakage-aware feature engineering, validation, leakage audits & error analysis\n- Non-causal content-review priorities & deployed research paper with reproducible notebooks';
        break;
      case 'cat research.txt':
        output =
          'Natural Language Processing (NLP) | Vision-Language Models (VLMs) | 3D Vision | Spatial Intelligence | World Models | Embodied AI | Explainable AI (XAI)';
        break;
      case 'cat publications.bib':
        output = publications.length
          ? publications.map((paper) => paper.bibtex ?? `% ${paper.title}: no BibTeX recorded`).join('\n\n')
          : '% publications.bib — placeholder (no published entries listed yet).';
        break;
      case 'cat projects.md':
        output =
          '# Projects\n- Fine-tuned ViT Image Classification (Research)\n- Fine-tuned Token Classification LLM (Research)\n- Fine-tuned Audio Classification (Research)\n- Anomaly Detection in Time Series (Research)\n- Speech Emotion Recognition (Research)\n- House Price Prediction (Engineering)\n- End-to-End MLOps Car Price Prediction (Engineering)\n- AI-powered Face Mask Detector (Engineering)';
        break;
      case 'cat skills.json':
        output =
          '{\n  "languages": ["Python", "C++", "JavaScript", "TypeScript", "Golang"],\n  "ml_ai": ["PyTorch", "TensorFlow", "Transformers", "LangChain", "RAG", "GraphRAG", "YOLOv5"],\n  "mlops": ["Docker", "Kubernetes", "MLflow", "DVC", "Grafana", "FastAPI"]\n}';
        break;
      case 'cat contact.cfg':
        output = 'email=rakibuddinraki2003@gmail.com\ngithub=MDrakib-uddin\nhuggingface=rakib730';
        break;
      case 'sudo':
        output = <span className="text-red-400 font-bold">Permission denied: portfolio shell only.</span>;
        break;
      case 'clear':
        setHistory([]);
        setInput('');
        return;
      case 'exit':
        closeTerminal();
        setInput('');
        return;
      default:
        if (cmd.startsWith('cat ')) {
          output = `cat: ${cmd.substring(4)}: No such file or directory`;
        } else {
          output = `Command not found: ${input}. Type 'help' for a list of commands.`;
        }
    }

    setHistory((prev) => [
      ...prev,
      {
        id: Date.now().toString(),
        command: input,
        output,
      },
    ]);
    setInput('');
  };

  if (!isTerminalOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 sm:p-8"
      onClick={closeTerminal}
    >
      <div
        className="relative w-full max-w-4xl h-[80vh] bg-[#0b101b] border border-blue-500/30 rounded-xl shadow-2xl flex flex-col overflow-hidden font-mono text-sm sm:text-base text-emerald-400"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-4 py-2.5 bg-[#101726] border-b border-blue-500/20 select-none">
          <div className="flex items-center space-x-2">
            <TerminalIcon className="w-4 h-4 text-blue-400" />
            <span className="text-zinc-300 text-xs">rakib@ai-research:~$</span>
          </div>
          <button
            onClick={closeTerminal}
            className="p-1 hover:bg-white/10 rounded-md transition-colors text-zinc-400 hover:text-white"
            aria-label="Close terminal"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div
          className="flex-1 overflow-y-auto p-4 sm:p-6"
          onClick={() => inputRef.current?.focus()}
        >
          {history.map((item) => (
            <div key={item.id} className="mb-4">
              {item.command && (
                <div className="flex items-center">
                  <span className="text-blue-400 mr-2">guest@ai-research:~$</span>
                  <span className="text-white">{item.command}</span>
                </div>
              )}
              {item.output && (
                <div className="mt-1 text-zinc-300 whitespace-pre-wrap">{item.output}</div>
              )}
            </div>
          ))}

          <form onSubmit={handleCommand} className="flex items-center">
            <span className="text-blue-400 mr-2">guest@ai-research:~$</span>
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className="flex-1 bg-transparent border-none outline-none text-emerald-400 w-full"
              autoComplete="off"
              spellCheck="false"
              autoFocus
            />
          </form>
          <div ref={bottomRef} />
        </div>
      </div>
    </div>
  );
};

export default TerminalOverlay;

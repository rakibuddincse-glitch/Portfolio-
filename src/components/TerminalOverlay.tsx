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
            // Auto focus after a short delay to allow transition
            setTimeout(() => inputRef.current?.focus(), 100);

            // Welcome message
            if (history.length === 0) {
                setHistory([
                    {
                        id: 'welcome',
                        command: '',
                        output: (
                            <div className="mb-4">
                                <div className="text-primary font-bold">Welcome to AI-Portfolio Terminal v1.0.0</div>
                                <div className="text-muted-foreground mt-1">Type 'help' to see a list of available commands.</div>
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
        // Scroll to bottom whenever history changes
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
                        <li><span className="font-bold text-primary">about</span> - Brief description of who I am.</li>
                        <li><span className="font-bold text-primary">skills</span> - Overview of my technical skills.</li>
                        <li><span className="font-bold text-primary">projects</span> - View listed research and engineering work.</li>
                        <li><span className="font-bold text-primary">publications</span> - View papers, preprints, and submissions.</li>
                        <li><span className="font-bold text-primary">research</span> - View current research interests.</li>
                        <li><span className="font-bold text-primary">engineering</span> - View shipped systems.</li>
                        <li><span className="font-bold text-primary">contact</span> - Find ways to reach me.</li>
                        <li><span className="font-bold text-primary">ls</span> - List major website sections.</li>
                        <li><span className="font-bold text-primary">cat [section]</span> - Display section details.</li>
                        <li><span className="font-bold text-primary">clear</span> - Clear the terminal window.</li>
                        <li><span className="font-bold text-primary">exit</span> - Close the terminal.</li>
                    </ul>
                );
                break;
            case 'about':
                output = "I'm Rakib Uddin, a Computer Science and Engineering student interested in applied machine learning and software development.";
                break;
            case 'skills':
                output = "Python, PyTorch, TensorFlow, Transformers, Scikit-learn, Pandas, NumPy, Jupyter, JavaScript, TypeScript, React, FastAPI, C++, Docker, Kubernetes, MLflow, Git.";
                break;
            case 'projects':
                output = "Research track: Vision Transformer pet classification, token classification, audio classification, anomaly detection, speech emotion recognition. Each opens a research note with setup, method, results, limitations.\nEngineering track: house-price app, end-to-end MLOps pipeline, real-time face-mask detector.";
                break;
            case 'research':
                output = "Direction: efficient adaptation of pretrained encoders under limited data and domain shift. Two threads: adaptation, and evaluation that survives domain shift. No publications or preprints are listed.";
                break;
            case 'publications':
                output = publications.length
                    ? publications
                        .map((paper) => `${paper.year ?? 'n.d.'} — ${paper.title} (${statusLabel[paper.status]}${paper.venue ? `, ${paper.venue}` : ''})`)
                        .join('\n')
                    : "No publications or preprints are listed yet. The publications section stays empty until a paper actually exists.";
                break;
            case 'engineering':
                output = "Engineering track: models served behind interfaces and pipelines. Stack: Python, FastAPI, React, TypeScript, Docker, Kubernetes, MLflow, Git.";
                break;
            case 'contact':
                output = "Email: rakibuddinraki2003@gmail.com\nGitHub: github.com/MDrakib-uddin\nLinkedIn: linkedin.com/in/rakib-uddin-4050381b4/";
                break;
            case 'ls':
                output = (
                    <div className="flex space-x-4 text-blue-400">
                        <span>about.txt</span>
                        <span>skills.json</span>
                        <span>projects.md</span>
                        <span>publications.bib</span>
                        <span>research.txt</span>
                        <span>engineering.md</span>
                        <span>contact.cfg</span>
                    </div>
                );
                break;
            case 'cat about.txt':
                output = "I'm Rakib Uddin, a Computer Science and Engineering student interested in applied machine learning and software development.";
                break;
            case 'cat skills.json':
                output = "{\n  \"languages\": [\"Python\", \"JavaScript\", \"TypeScript\", \"C++\"],\n  \"frameworks\": [\"React\", \"FastAPI\", \"TensorFlow\", \"PyTorch\", \"Transformers\"],\n  \"tools\": [\"Docker\", \"Kubernetes\", \"MLflow\", \"Git\", \"Pandas\", \"NumPy\", \"Jupyter\"]\n}";
                break;
            case 'cat projects.md':
                output = "# Research track\n- Vision Transformer pet classification\n- Token classification\n- Audio classification\n- Anomaly detection in sensor streams\n- Speech emotion recognition\n\n# Engineering track\n- House-price prediction app\n- End-to-end MLOps for car-price prediction\n- Real-time face-mask detector";
                break;
            case 'cat publications.bib':
                output = publications.length
                    ? publications.map((paper) => paper.bibtex ?? `% ${paper.title}: no BibTeX recorded`).join('\n\n')
                    : "% publications.bib is empty: no publications recorded yet.";
                break;
            case 'cat research.txt':
                output = "Direction: efficient adaptation of pretrained encoders under limited data and domain shift.\nThreads: (1) parameter-efficient adaptation, (2) evaluation that survives domain shift.\nNo publications or preprints are currently listed.";
                break;
            case 'cat engineering.md':
                output = "# Engineering\nModels served behind interfaces, APIs, and pipelines.\nStack: Python, FastAPI, React, TypeScript, Docker, Kubernetes, MLflow, Git.";
                break;
            case 'cat contact.cfg':
                output = "email=rakibuddinraki2003@gmail.com\ngithub=MDrakib-uddin";
                break;
            case 'sudo':
                output = <span className="text-red-500 font-bold">Nice try! You do not have root privileges on this portfolio.</span>;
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
                output: output,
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
                className="relative w-full max-w-4xl h-[80vh] bg-black/95 border border-primary/30 rounded-lg shadow-[0_0_30px_rgba(var(--primary),0.2)] flex flex-col overflow-hidden font-mono text-sm sm:text-base text-green-400"
                onClick={(e) => e.stopPropagation()} // Prevent clicks inside terminal from closing it
            >
                {/* Terminal Header */}
                <div className="flex items-center justify-between px-4 py-2 bg-zinc-900 border-b border-primary/30 select-none">
                    <div className="flex items-center space-x-2">
                        <TerminalIcon className="w-4 h-4 text-primary" />
                        <span className="text-zinc-400 text-xs">AI-Portfolio Terminal</span>
                    </div>
                    <button
                        onClick={closeTerminal}
                        className="p-1 hover:bg-zinc-800 rounded-md transition-colors text-zinc-400 hover:text-white"
                    >
                        <X className="w-4 h-4" />
                    </button>
                </div>

                {/* Terminal Body */}
                <div
                    className="flex-1 overflow-y-auto p-4 sm:p-6"
                    onClick={() => inputRef.current?.focus()}
                >
                    {history.map((item) => (
                        <div key={item.id} className="mb-4">
                            {item.command && (
                                <div className="flex items-center">
                                    <span className="text-primary mr-2">guest@ai-portfolio:~$</span>
                                    <span>{item.command}</span>
                                </div>
                            )}
                            {item.output && (
                                <div className="mt-1 text-gray-300 whitespace-pre-wrap">
                                    {item.output}
                                </div>
                            )}
                        </div>
                    ))}

                    {/* Input Line */}
                    <form onSubmit={handleCommand} className="flex items-center">
                        <span className="text-primary mr-2">guest@ai-portfolio:~$</span>
                        <input
                            ref={inputRef}
                            type="text"
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            className="flex-1 bg-transparent border-none outline-none text-green-400 w-full"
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

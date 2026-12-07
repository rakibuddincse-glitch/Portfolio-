import React, { useState, useRef, useEffect } from 'react';
import { Bot, X, Send, User, Loader2, KeyRound } from 'lucide-react';
import { GoogleGenAI } from '@google/genai';
import ReactMarkdown from 'react-markdown';
import { portfolioData } from '../lib/portfolioData';
import { projects } from '../data/projects';
import { publications, statusLabel } from '../data/publications';

interface Message {
  role: 'user' | 'model';
  content: string;
}

const QUICK_PROMPTS = [
  'FlyRank AI experience',
  'Research areas',
  'Projects summary',
  'Tech stack',
];

/** Local deterministic responder supporting English & Bengali queries when Gemini API key is absent or unavailable. */
function localPortfolioAnswer(query: string): string {
  const q = query.toLowerCase();

  // Greetings
  if (/^(hi|hello|hey|assalamu|salam|হাই|হ্যালো|সালাম)\b/i.test(q.trim())) {
    return `Hello! I'm **Rakib Uddin's** AI portfolio assistant. Ask me about his **FlyRank AI internship**, **research areas**, **projects**, **education**, **competitive programming**, or **contact details**.`;
  }

  // Specific project matching first
  const matchedProject = projects.find(
    (p) =>
      q.includes(p.slug.replace('-', ' ')) ||
      q.includes(p.slug) ||
      p.tags.some((t) => q.includes(t.toLowerCase())) ||
      (q.includes('pet') && p.slug === 'vit-pets') ||
      (q.includes('token') && p.slug === 'token-classification') ||
      (q.includes('ner') && p.slug === 'token-classification') ||
      (q.includes('audio') && p.slug === 'audio-classification') ||
      (q.includes('anomaly') && p.slug === 'anomaly-detection') ||
      (q.includes('emotion') && p.slug === 'speech-emotion') ||
      (q.includes('house') && p.slug === 'house-price') ||
      (q.includes('car') && p.slug === 'mlops-car-price') ||
      (q.includes('mlops') && p.slug === 'mlops-car-price') ||
      (q.includes('mask') && p.slug === 'face-mask'),
  );

  if (matchedProject) {
    const links = [
      matchedProject.github ? `[Code / Model](${matchedProject.github})` : null,
      matchedProject.demo ? `[${matchedProject.demoLabel ?? 'Demo'}](${matchedProject.demo})` : null,
    ]
      .filter(Boolean)
      .join(' · ');

    return `**${matchedProject.title}** (${matchedProject.track} track)\n\n${matchedProject.description}\n\n**Tags:** ${matchedProject.tags.join(', ')}${links ? `\n\n**Links:** ${links}` : ''}`;
  }

  // Experience / FlyRank AI
  if (
    q.includes('experience') ||
    q.includes('intern') ||
    q.includes('flyrank') ||
    q.includes('job') ||
    q.includes('অভিজ্ঞতা') ||
    q.includes('ইন্টার্ন') ||
    q.includes('কাজ')
  ) {
    return `**Machine Learning Engineer (Internship) — FlyRank AI**\n*Jun 2026 – Sep 2026 · 4 mos · Remote (Cox's Bazar, Bangladesh)*\n- Built an end-to-end **Search Intelligence & Content Opportunity Scoring** pipeline using pseudonymized search-performance data.\n- Developed leakage-aware features from search visibility, clicks, traffic, engagement, content freshness, and performance trends.\n- Conducted data validation, leakage audits, error analysis, feature interpretation, and ranked recommendation generation.\n- Translated model outputs into actionable content-review priorities with careful non-causal claims, and published the analysis as a deployed research paper with reproducible notebooks.`;
  }

  // Publications
  if (
    q.includes('publication') ||
    q.includes('paper') ||
    q.includes('preprint') ||
    q.includes('cite') ||
    q.includes('পেপার') ||
    q.includes('পাবলিকেশন')
  ) {
    if (publications.length > 0) {
      return `**Listed Publications (${publications.length}):**\n${publications
        .map((p) => `- **${p.title}** (${statusLabel[p.status]}${p.venue ? `, ${p.venue}` : ''}, ${p.year ?? 'n.d.'})`)
        .join('\n')}`;
    }
    return `The **Publications** section is currently kept as a placeholder — upcoming peer-reviewed papers, workshop manuscripts, and arXiv preprints will be listed under **#publications** once published or posted.`;
  }

  // Research areas
  if (
    q.includes('research') ||
    q.includes('area') ||
    q.includes('nlp') ||
    q.includes('vlm') ||
    q.includes('3d') ||
    q.includes('spatial') ||
    q.includes('world') ||
    q.includes('embodied') ||
    q.includes('xai') ||
    q.includes('রিসার্চ') ||
    q.includes('গবেষণা')
  ) {
    return `Rakib's core AI research areas are:\n- **Natural Language Processing (NLP)**\n- **Vision-Language Models (VLMs)**\n- **3D Vision**\n- **Spatial Intelligence**\n- **World Models**\n- **Embodied AI**\n- **Explainable AI (XAI)**\n\nSee the **#research-interests** section for details on each focus area.`;
  }

  // Projects overview
  if (q.includes('project') || q.includes('experiment') || q.includes('প্রজেক্ট')) {
    return `All **${projects.length} projects** (5 research experiments & 3 engineering systems) are listed under **#projects**:\n${projects
      .map((p) => `- **${p.title}** (*${p.track}*)`)
      .join('\n')}`;
  }

  // Education & Certifications
  if (
    q.includes('education') ||
    q.includes('university') ||
    q.includes('degree') ||
    q.includes('cgpa') ||
    q.includes('gpa') ||
    q.includes('course') ||
    q.includes('certif') ||
    q.includes('পড়াশোনা') ||
    q.includes('শিক্ষা')
  ) {
    return `**Education:**\n- **B.Sc. in Computer Science & Engineering** — Cox's Bazar International University (2023–2027, GPA: 3.62 / 4.00)\n\n**Certifications:** Deep Learning Specialization (Andrew Ng, in progress), Quantum Program – 2025, Deep Learning & Reinforcement Learning (IBM), Machine Learning with Python (IBM).`;
  }

  // Competitive Programming
  if (
    q.includes('competitive') ||
    q.includes('codeforces') ||
    q.includes('leetcode') ||
    q.includes('codechef') ||
    q.includes('cp') ||
    q.includes('problem')
  ) {
    return `**Competitive Programming (1,200+ problems solved):**\n- **Codeforces** (@Rakib731): Pupil · 1294 rating · 900+ solved\n- **CodeChef** (@rakib730): 3★ · 1707 max rating\n- **LeetCode** (@rakib730): 1538 rating (Top 20%) · 200+ solved`;
  }

  // Skills & Stack
  if (q.includes('skill') || q.includes('stack') || q.includes('tool') || q.includes('tech') || q.includes('স্কিল')) {
    return `**Technical Stack:**\n- **AI / ML:** PyTorch, TensorFlow, Keras, Hugging Face Transformers, Scikit-learn, OpenCV, YOLOv5\n- **LLM & Automation:** LangChain, RAG, GraphRAG, FastAPI, Gradio\n- **Engineering & MLOps:** Python, C/C++, TypeScript, React, Golang, Docker, Kubernetes, MLflow, DVC, Grafana, Git`;
  }

  // About / Who is Rakib
  if (q.includes('who') || q.includes('about') || q.includes('rakib') || q.includes('কে') || q.includes('পরিচয়')) {
    return `**Rakib Uddin** is an AI Researcher and Machine Learning Engineer studying B.Sc. CSE at Cox's Bazar International University. He previously interned as a Machine Learning Engineer at **FlyRank AI** and focuses on NLP, VLMs, 3D Vision, Spatial Intelligence, World Models, Embodied AI, and Explainable AI (XAI).`;
  }

  // Contact / CV
  if (
    q.includes('contact') ||
    q.includes('email') ||
    q.includes('hire') ||
    q.includes('collaborat') ||
    q.includes('cv') ||
    q.includes('resume') ||
    q.includes('যোগাযোগ')
  ) {
    return `**Contact Rakib Uddin:**\n- **Email:** rakibuddinraki2003@gmail.com\n- **GitHub:** [MDrakib-uddin](https://github.com/MDrakib-uddin)\n- **Hugging Face:** [rakib730](https://huggingface.co/rakib730)\n- **LinkedIn:** [Rakib Uddin](https://www.linkedin.com/in/rakib-uddin-4050381b4/)\n- **CV:** Download directly from the Hero section (\`/Rakib-resume.pdf\`).`;
  }

  return `I can answer questions about Rakib's **FlyRank AI internship**, **7 research areas** (NLP, VLMs, 3D Vision, Spatial Intelligence, World Models, Embodied AI, XAI), **projects**, **education**, **competitive programming**, **tech stack**, or **contact info**. Try clicking one of the quick topics below or connect a Gemini API key via the key icon above for open-ended AI chat.`;
}

const STORAGE_KEY = 'portfolio_gemini_api_key';

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [showKeyConfig, setShowKeyConfig] = useState(false);
  const [customKey, setCustomKey] = useState<string>(() => {
    try {
      return localStorage.getItem(STORAGE_KEY) || '';
    } catch {
      return '';
    }
  });
  const [keyDraft, setKeyDraft] = useState(customKey);
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'model',
      content:
        "Hi! I'm Rakib's portfolio assistant. Ask me about his **FlyRank AI experience**, **research areas**, **projects**, or **tech stack**.",
    },
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const envApiKey = (import.meta.env.VITE_GEMINI_API_KEY as string | undefined)?.trim();
  const activeApiKey = customKey.trim() || envApiKey || '';

  const ai = React.useMemo(
    () => (activeApiKey ? new GoogleGenAI({ apiKey: activeApiKey }) : null),
    [activeApiKey],
  );

  const chatSessionRef = useRef<ReturnType<GoogleGenAI['chats']['create']> | null>(null);
  const activeModelRef = useRef<string>('gemini-2.5-flash');

  useEffect(() => {
    chatSessionRef.current = null;
    if (ai) {
      try {
        activeModelRef.current = 'gemini-2.5-flash';
        chatSessionRef.current = ai.chats.create({
          model: activeModelRef.current,
          config: {
            systemInstruction: portfolioData,
            temperature: 0.5,
          },
        });
      } catch (error) {
        console.error('Failed to initialize Gemini:', error);
      }
    }
  }, [ai]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isOpen, isTyping]);

  const sendMessageText = async (userMsg: string) => {
    if (!userMsg.trim()) return;
    const trimmed = userMsg.trim();
    setMessages((prev) => [...prev, { role: 'user', content: trimmed }]);

    if (!activeApiKey || !ai) {
      setMessages((prev) => [...prev, { role: 'model', content: localPortfolioAnswer(trimmed) }]);
      return;
    }

    setIsTyping(true);
    try {
      if (!chatSessionRef.current) {
        chatSessionRef.current = ai.chats.create({
          model: activeModelRef.current,
          config: { systemInstruction: portfolioData, temperature: 0.5 },
        });
      }
      const response = await chatSessionRef.current.sendMessage({ message: trimmed });
      const aiResponseText = response.text || localPortfolioAnswer(trimmed);
      setMessages((prev) => [...prev, { role: 'model', content: aiResponseText }]);
    } catch (primaryError) {
      // Retry once with gemini-2.0-flash if gemini-2.5-flash is unavailable for this key
      try {
        const fallbackChat = ai.chats.create({
          model: 'gemini-2.0-flash',
          config: { systemInstruction: portfolioData, temperature: 0.5 },
        });
        chatSessionRef.current = fallbackChat;
        activeModelRef.current = 'gemini-2.0-flash';
        const retryResponse = await fallbackChat.sendMessage({ message: trimmed });
        const retryText = retryResponse.text || localPortfolioAnswer(trimmed);
        setMessages((prev) => [...prev, { role: 'model', content: retryText }]);
      } catch (fallbackError) {
        console.error('Gemini error:', primaryError, fallbackError);
        setMessages((prev) => [
          ...prev,
          {
            role: 'model',
            content: `${localPortfolioAnswer(trimmed)}\n\n*(Note: Gemini API call failed — answered using local portfolio index.)*`,
          },
        ]);
      }
    } finally {
      setIsTyping(false);
    }
  };

  const handleSend = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!input.trim() || isTyping) return;
    const text = input;
    setInput('');
    await sendMessageText(text);
  };

  const saveKey = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = keyDraft.trim();
    setCustomKey(cleaned);
    try {
      if (cleaned) localStorage.setItem(STORAGE_KEY, cleaned);
      else localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors in private browsing
    }
    setShowKeyConfig(false);
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className={`fixed bottom-6 right-6 z-50 p-3.5 rounded-xl bg-primary text-primary-foreground shadow-lg hover:opacity-90 transition-all duration-200 ${
          isOpen ? 'hidden' : 'flex items-center gap-2'
        }`}
        aria-label="Open AI Portfolio Assistant"
      >
        <Bot className="w-5 h-5" />
        <span className="hidden sm:inline text-xs font-mono font-medium pr-1">Ask AI</span>
      </button>

      <div
        className={`fixed bottom-6 right-6 z-50 w-[340px] sm:w-[390px] h-[520px] max-h-[82vh] flex flex-col bg-surface/95 backdrop-blur-xl border border-border rounded-xl shadow-2xl transition-all duration-200 transform origin-bottom-right ${
          isOpen ? 'scale-100 opacity-100' : 'scale-0 opacity-0 pointer-events-none'
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-border bg-muted/40 rounded-t-xl">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-primary/10 text-primary border border-primary/20">
              <Bot className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-display font-semibold text-sm text-foreground">Research Assistant</h3>
              <div className="flex items-center gap-1.5">
                <span
                  className={`w-1.5 h-1.5 rounded-full ${
                    activeApiKey ? 'bg-emerald-500' : 'bg-amber-500'
                  }`}
                />
                <span className="text-[11px] font-mono text-muted-foreground">
                  {activeApiKey ? 'Gemini Live' : 'Portfolio Index'}
                </span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => setShowKeyConfig((prev) => !prev)}
              className={`p-1.5 rounded-lg transition-colors ${
                showKeyConfig
                  ? 'bg-primary/15 text-primary'
                  : 'hover:bg-muted text-muted-foreground hover:text-foreground'
              }`}
              title="Configure Gemini API key"
              aria-label="Configure Gemini API key"
            >
              <KeyRound className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="p-1.5 rounded-lg hover:bg-muted text-muted-foreground hover:text-foreground transition-colors"
              aria-label="Close assistant"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Optional API Key Bar */}
        {showKeyConfig && (
          <form onSubmit={saveKey} className="p-3 border-b border-border bg-muted/50 space-y-2">
            <label className="block text-[11px] font-mono text-muted-foreground">
              Gemini API Key (saved locally in browser)
            </label>
            <div className="flex gap-2">
              <input
                type="password"
                value={keyDraft}
                onChange={(e) => setKeyDraft(e.target.value)}
                placeholder={envApiKey ? 'Using VITE_GEMINI_API_KEY env' : 'AIza...'}
                className="flex-1 bg-background border border-border rounded-lg px-2.5 py-1.5 text-xs font-mono text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
              />
              <button
                type="submit"
                className="px-3 py-1.5 rounded-lg bg-primary text-primary-foreground text-xs font-mono hover:opacity-90"
              >
                Save
              </button>
            </div>
          </form>
        )}

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.map((msg, idx) => (
            <div
              key={idx}
              className={`flex gap-2.5 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              {msg.role === 'model' && (
                <div className="flex-shrink-0 w-7 h-7 rounded-lg bg-primary/10 flex items-center justify-center text-primary mt-1">
                  <Bot className="w-3.5 h-3.5" />
                </div>
              )}

              <div
                className={`max-w-[82%] rounded-xl px-3.5 py-2.5 text-sm ${
                  msg.role === 'user'
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-muted text-foreground border border-border/60'
                }`}
              >
                {msg.role === 'user' ? (
                  <p className="whitespace-pre-wrap">{msg.content}</p>
                ) : (
                  <div className="prose prose-sm dark:prose-invert max-w-none prose-p:my-1 prose-ul:my-1">
                    <ReactMarkdown>{msg.content}</ReactMarkdown>
                  </div>
                )}
              </div>

              {msg.role === 'user' && (
                <div className="flex-shrink-0 w-7 h-7 rounded-lg bg-muted flex items-center justify-center text-foreground mt-1">
                  <User className="w-3.5 h-3.5" />
                </div>
              )}
            </div>
          ))}

          {isTyping && (
            <div className="flex gap-2.5 justify-start">
              <div className="flex-shrink-0 w-7 h-7 rounded-lg bg-primary/10 flex items-center justify-center text-primary mt-1">
                <Bot className="w-3.5 h-3.5" />
              </div>
              <div className="bg-muted rounded-xl px-3.5 py-2.5 flex items-center gap-1 border border-border/60">
                <span className="w-1.5 h-1.5 rounded-full bg-muted-foreground animate-bounce" style={{ animationDelay: '0ms' }} />
                <span className="w-1.5 h-1.5 rounded-full bg-muted-foreground animate-bounce" style={{ animationDelay: '150ms' }} />
                <span className="w-1.5 h-1.5 rounded-full bg-muted-foreground animate-bounce" style={{ animationDelay: '300ms' }} />
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Quick prompts */}
        <div className="px-3 pt-2 pb-1 border-t border-border/60 flex flex-wrap gap-1.5 bg-muted/20">
          {QUICK_PROMPTS.map((prompt) => (
            <button
              key={prompt}
              type="button"
              disabled={isTyping}
              onClick={() => sendMessageText(prompt)}
              className="px-2 py-1 rounded-md bg-surface border border-border text-[10px] font-mono text-muted-foreground hover:text-primary hover:border-primary/40 transition-colors disabled:opacity-50"
            >
              {prompt}
            </button>
          ))}
        </div>

        {/* Input */}
        <div className="p-3 border-t border-border bg-muted/30 rounded-b-xl">
          <form onSubmit={handleSend} className="flex items-center gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about experience, research, projects..."
              className="flex-1 bg-background border border-border rounded-lg px-3.5 py-2 text-xs text-foreground focus:outline-none focus:ring-2 focus:ring-primary/40"
              disabled={isTyping}
            />
            <button
              type="submit"
              disabled={!input.trim() || isTyping}
              className="p-2 rounded-lg bg-primary text-primary-foreground hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed transition-opacity"
              aria-label="Send message"
            >
              {isTyping ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
            </button>
          </form>
        </div>
      </div>
    </>
  );
};

export default Chatbot;

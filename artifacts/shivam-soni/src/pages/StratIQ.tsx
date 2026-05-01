import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, Send, Lock, Sparkles, BarChart3, FlaskConical, TrendingUp, Briefcase, BookOpen, Building2, ChevronDown, Copy, Check } from "lucide-react";
import { Button } from "@/components/ui/button";

const ACCESS_CODE = "STRATIQ500";
const STORAGE_KEY = "stratiq_unlocked";

const TOPICS = [
  { id: "bams", label: "BAMS Research", icon: <FlaskConical className="h-4 w-4" />, color: "from-emerald-500/20 to-emerald-500/5", prompt: "BAMS and Ayurvedic medical research, thesis writing, clinical study design" },
  { id: "startup", label: "Startup Strategy", icon: <TrendingUp className="h-4 w-4" />, color: "from-orange-500/20 to-orange-500/5", prompt: "startup market sizing, competitive analysis, pitch deck research, business model" },
  { id: "equity", label: "Equity Research", icon: <BarChart3 className="h-4 w-4" />, color: "from-blue-500/20 to-blue-500/5", prompt: "equity research, stock analysis, DCF valuation, financial modelling" },
  { id: "market", label: "Market Analysis", icon: <Building2 className="h-4 w-4" />, color: "from-purple-500/20 to-purple-500/5", prompt: "market research, industry analysis, TAM sizing, consumer behaviour" },
  { id: "diligence", label: "Due Diligence", icon: <Briefcase className="h-4 w-4" />, color: "from-red-500/20 to-red-500/5", prompt: "business due diligence, risk assessment, startup financial review" },
  { id: "academic", label: "Academic Papers", icon: <BookOpen className="h-4 w-4" />, color: "from-amber-500/20 to-amber-500/5", prompt: "academic research paper writing, literature review, thesis structure, citations" },
];

interface Message {
  role: "user" | "assistant";
  content: string;
}

function Paywall({ onUnlock }: { onUnlock: () => void }) {
  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  const [checking, setChecking] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setChecking(true);
    setError("");
    setTimeout(() => {
      if (code.trim().toUpperCase() === ACCESS_CODE) {
        localStorage.setItem(STORAGE_KEY, "true");
        onUnlock();
      } else {
        setError("Invalid access code. Please check your code and try again.");
        setChecking(false);
      }
    }, 800);
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-6">
      <motion.div className="w-full max-w-lg"
        initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/30 text-primary px-4 py-2 rounded-none font-mono text-xs uppercase tracking-widest mb-6">
            <Sparkles className="h-3.5 w-3.5" /> StratIQ AI Engine
          </div>
          <h1 className="text-4xl font-serif font-medium mb-4">Unlock Strategic Intelligence</h1>
          <p className="text-muted-foreground leading-relaxed">
            StratIQ is Shivam Soni's proprietary AI research engine — trained to deliver institutional-grade analysis across BAMS research, equity markets, startup strategy, and more.
          </p>
        </div>

        <div className="bg-card border border-border p-8 mb-6">
          <div className="flex items-start gap-3 mb-8 p-4 bg-primary/5 border border-primary/20">
            <Lock className="h-4 w-4 text-primary mt-0.5 shrink-0" />
            <div>
              <div className="text-sm font-medium mb-1">One-time Access — ₹500</div>
              <div className="text-xs text-muted-foreground leading-relaxed">
                Pay via UPI to <span className="font-mono text-foreground">1.ssoni1999@gmail.com</span> and WhatsApp/email for your access code.
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-xs font-mono uppercase tracking-widest text-muted-foreground">Access Code</label>
              <input
                type="text"
                value={code}
                onChange={(e) => setCode(e.target.value)}
                placeholder="Enter your access code"
                className="w-full bg-background border border-border px-4 py-3 focus:outline-none focus:border-primary transition-colors rounded-none text-sm font-mono tracking-wider"
              />
            </div>
            {error && (
              <p className="text-xs text-red-400 font-mono">{error}</p>
            )}
            <Button type="submit" className="w-full rounded-none h-12 font-bold tracking-wider uppercase text-sm" disabled={!code.trim() || checking}>
              {checking ? "Verifying..." : "Unlock StratIQ →"}
            </Button>
          </form>
        </div>

        <div className="grid grid-cols-2 gap-3">
          {TOPICS.slice(0, 4).map((t) => (
            <div key={t.id} className={`bg-gradient-to-br ${t.color} border border-border p-4 flex items-center gap-3`}>
              <span className="text-primary">{t.icon}</span>
              <span className="text-xs font-mono">{t.label}</span>
            </div>
          ))}
        </div>

        <p className="text-center text-xs text-muted-foreground mt-6 font-mono">
          <a href="/" className="hover:text-primary transition-colors">← Back to main site</a>
        </p>
      </motion.div>
    </div>
  );
}

function ChatInterface({ topic, messages, onSend, loading }: {
  topic: typeof TOPICS[0];
  messages: Message[];
  onSend: (text: string) => void;
  loading: boolean;
}) {
  const [input, setInput] = useState("");
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const handleSend = () => {
    if (!input.trim() || loading) return;
    onSend(input.trim());
    setInput("");
  };

  const STARTERS = {
    bams: ["Structure my thesis on Ayurvedic neuropathy treatment", "How to write a systematic review for my BAMS dissertation", "Framework for clinical trial methodology in Panchakarma research"],
    startup: ["Analyze market size for a B2B SaaS in logistics", "How do I build a defensible competitive moat for my startup?", "Create a go-to-market framework for Tier-2 India expansion"],
    equity: ["Walk me through a DCF model for an FMCG company", "How to do peer comparable analysis for a mid-cap IT stock", "Identify red flags in a company's balance sheet"],
    market: ["Industry analysis framework for the EV two-wheeler market", "Consumer research methodology for a D2C skincare brand", "Competitive landscape mapping for edtech in India"],
    diligence: ["What are the top 10 financial red flags in startup audits?", "Due diligence checklist for acquiring a SaaS startup", "How to validate revenue quality in pre-Series A diligence"],
    academic: ["Help me write an abstract for my MBA dissertation", "Literature review structure for a paper on ESG investing", "Citation and referencing best practices for research papers"],
  };

  const starters = STARTERS[topic.id as keyof typeof STARTERS] || [];

  return (
    <div className="flex flex-col h-full">
      {messages.length === 0 ? (
        <div className="flex-1 flex flex-col items-center justify-center px-6 py-12">
          <div className={`inline-flex items-center gap-2 bg-gradient-to-br ${topic.color} border border-border text-primary px-4 py-2 font-mono text-xs uppercase tracking-widest mb-6`}>
            {topic.icon} {topic.label}
          </div>
          <h3 className="text-2xl font-serif font-medium mb-2 text-center">What would you like to research?</h3>
          <p className="text-sm text-muted-foreground mb-10 text-center max-w-md">Ask anything in this domain — StratIQ delivers structured, expert-level analysis.</p>
          <div className="w-full max-w-xl space-y-3">
            {starters.map((s) => (
              <button key={s} onClick={() => onSend(s)} disabled={loading}
                className="w-full text-left px-5 py-3.5 border border-border hover:border-primary/50 hover:bg-card/50 transition-all text-sm text-muted-foreground hover:text-foreground">
                {s}
              </button>
            ))}
          </div>
        </div>
      ) : (
        <div className="flex-1 overflow-y-auto px-4 py-6 space-y-6">
          {messages.map((m, i) => (
            <ChatMessage key={i} message={m} />
          ))}
          {loading && (
            <div className="flex gap-3">
              <div className="h-7 w-7 rounded-none bg-primary/10 border border-primary/30 flex items-center justify-center shrink-0">
                <Sparkles className="h-3.5 w-3.5 text-primary" />
              </div>
              <div className="flex items-center gap-1.5 pt-1">
                {[0, 1, 2].map((i) => (
                  <motion.div key={i} className="h-1.5 w-1.5 rounded-full bg-primary/60"
                    animate={{ opacity: [0.3, 1, 0.3] }} transition={{ repeat: Infinity, duration: 1.2, delay: i * 0.2 }} />
                ))}
              </div>
            </div>
          )}
          <div ref={bottomRef} />
        </div>
      )}

      <div className="border-t border-border p-4">
        <div className="flex gap-3 max-w-3xl mx-auto">
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); handleSend(); } }}
            placeholder={`Ask about ${topic.label.toLowerCase()}...`}
            rows={2}
            className="flex-1 bg-background border border-border px-4 py-3 focus:outline-none focus:border-primary transition-colors resize-none rounded-none text-sm"
          />
          <Button onClick={handleSend} disabled={!input.trim() || loading}
            className="rounded-none px-5 self-end h-[calc(2*1.5rem+1.5rem)]">
            <Send className="h-4 w-4" />
          </Button>
        </div>
        <p className="text-center text-xs text-muted-foreground mt-2 font-mono">StratIQ may produce inaccuracies. Always verify data with authoritative sources.</p>
      </div>
    </div>
  );
}

function ChatMessage({ message }: { message: Message }) {
  const [copied, setCopied] = useState(false);
  const isUser = message.role === "user";

  const copy = () => {
    navigator.clipboard.writeText(message.content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className={`flex gap-3 ${isUser ? "flex-row-reverse" : ""}`}>
      <div className={`h-7 w-7 rounded-none flex items-center justify-center shrink-0 text-xs font-mono font-bold ${isUser ? "bg-primary text-primary-foreground" : "bg-primary/10 border border-primary/30 text-primary"}`}>
        {isUser ? "You" : <Sparkles className="h-3.5 w-3.5" />}
      </div>
      <div className={`max-w-[80%] group relative ${isUser ? "items-end" : ""}`}>
        <div className={`px-5 py-3.5 text-sm leading-relaxed whitespace-pre-wrap ${isUser ? "bg-primary text-primary-foreground" : "bg-card border border-border text-foreground"}`}>
          {message.content}
        </div>
        {!isUser && (
          <button onClick={copy} className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity p-1 hover:text-primary">
            {copied ? <Check className="h-3 w-3 text-primary" /> : <Copy className="h-3 w-3 text-muted-foreground" />}
          </button>
        )}
      </div>
    </div>
  );
}

export default function StratIQ() {
  const [unlocked, setUnlocked] = useState(() => localStorage.getItem(STORAGE_KEY) === "true");
  const [selectedTopic, setSelectedTopic] = useState(TOPICS[0]);
  const [topicOpen, setTopicOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    document.documentElement.classList.add("dark");
  }, []);

  const handleTopicChange = (topic: typeof TOPICS[0]) => {
    setSelectedTopic(topic);
    setMessages([]);
    setTopicOpen(false);
  };

  const handleSend = async (text: string) => {
    const newMessages: Message[] = [...messages, { role: "user", content: text }];
    setMessages(newMessages);
    setLoading(true);

    const assistantMessage: Message = { role: "assistant", content: "" };
    setMessages([...newMessages, assistantMessage]);

    try {
      const res = await fetch("/api/stratiq/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: newMessages, topic: selectedTopic.prompt }),
      });

      if (!res.ok || !res.body) throw new Error("API error");

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let buffer = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split("\n");
        buffer = lines.pop() ?? "";

        for (const line of lines) {
          if (!line.startsWith("data: ")) continue;
          try {
            const parsed = JSON.parse(line.slice(6));
            if (parsed.content) {
              assistantMessage.content += parsed.content;
              setMessages([...newMessages, { ...assistantMessage }]);
            }
            if (parsed.done || parsed.error) {
              if (parsed.error) assistantMessage.content = parsed.error;
            }
          } catch { }
        }
      }
    } catch {
      setMessages([...newMessages, { role: "assistant", content: "Sorry, I encountered an error. Please try again." }]);
    } finally {
      setLoading(false);
    }
  };

  if (!unlocked) return <Paywall onUnlock={() => setUnlocked(true)} />;

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col" style={{ height: "100dvh" }}>
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm px-4 py-3 flex items-center gap-4 shrink-0">
        <a href="/" className="text-muted-foreground hover:text-primary transition-colors">
          <ArrowLeft className="h-4 w-4" />
        </a>
        <div className="flex items-center gap-2">
          <Sparkles className="h-4 w-4 text-primary" />
          <span className="font-serif font-medium">StratIQ</span>
          <span className="text-xs text-muted-foreground font-mono hidden sm:inline">AI Research Engine</span>
        </div>

        {/* Topic selector */}
        <div className="ml-auto relative">
          <button onClick={() => setTopicOpen(!topicOpen)}
            className={`flex items-center gap-2 border border-border px-3 py-1.5 text-xs font-mono hover:border-primary/50 transition-colors bg-gradient-to-r ${selectedTopic.color}`}>
            <span className="text-primary">{selectedTopic.icon}</span>
            <span className="hidden sm:inline">{selectedTopic.label}</span>
            <ChevronDown className="h-3 w-3 text-muted-foreground" />
          </button>

          <AnimatePresence>
            {topicOpen && (
              <motion.div className="absolute right-0 top-full mt-1 w-52 bg-card border border-border shadow-xl z-50"
                initial={{ opacity: 0, y: -5 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -5 }}>
                {TOPICS.map((t) => (
                  <button key={t.id} onClick={() => handleTopicChange(t)}
                    className={`w-full flex items-center gap-3 px-4 py-3 text-xs font-mono hover:bg-primary/5 transition-colors text-left ${t.id === selectedTopic.id ? "text-primary" : "text-muted-foreground"}`}>
                    <span className="text-primary">{t.icon}</span>
                    {t.label}
                  </button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <button onClick={() => setMessages([])}
          className="text-xs font-mono text-muted-foreground hover:text-primary transition-colors border border-border px-3 py-1.5 hidden sm:block">
          New Chat
        </button>
      </header>

      {/* Chat area */}
      <div className="flex-1 overflow-hidden">
        <ChatInterface
          topic={selectedTopic}
          messages={messages}
          onSend={handleSend}
          loading={loading}
        />
      </div>
    </div>
  );
}

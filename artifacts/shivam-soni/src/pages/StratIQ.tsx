import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, Send, Lock, Sparkles, BarChart3, FlaskConical, TrendingUp, Briefcase, BookOpen, Building2, ChevronDown, Copy, Check, Smartphone, QrCode, IndianRupee } from "lucide-react";
import { Button } from "@/components/ui/button";
import { QRCodeSVG } from "qrcode.react";

const ACCESS_CODE = "STRATIQ500";
const STORAGE_KEY = "stratiq_unlocked";
const UPI_ID = "1.ssoni1999@okicici";
const UPI_NAME = "Shivam Soni";
const UPI_AMOUNT = "500";
const UPI_NOTE = "StratIQ AI Access";
const UPI_DEEP_LINK = `upi://pay?pa=${UPI_ID}&pn=${encodeURIComponent(UPI_NAME)}&am=${UPI_AMOUNT}&cu=INR&tn=${encodeURIComponent(UPI_NOTE)}`;
const GPAY_LINK = `tez://upi/pay?pa=${UPI_ID}&pn=${encodeURIComponent(UPI_NAME)}&am=${UPI_AMOUNT}&cu=INR&tn=${encodeURIComponent(UPI_NOTE)}`;

const TOPICS = [
  { id: "bams", label: "BAMS Research", icon: <FlaskConical className="h-4 w-4" />, color: "from-emerald-500/20 to-emerald-500/5", prompt: "BAMS and Ayurvedic medical research, thesis writing, clinical study design, pharmacology" },
  { id: "startup", label: "Startup Strategy", icon: <TrendingUp className="h-4 w-4" />, color: "from-orange-500/20 to-orange-500/5", prompt: "startup market sizing, competitive analysis, pitch deck research, business model, GTM strategy" },
  { id: "equity", label: "Equity Research", icon: <BarChart3 className="h-4 w-4" />, color: "from-blue-500/20 to-blue-500/5", prompt: "equity research, stock analysis, DCF valuation, financial modelling, sector analysis" },
  { id: "market", label: "Market Analysis", icon: <Building2 className="h-4 w-4" />, color: "from-purple-500/20 to-purple-500/5", prompt: "market research, industry analysis, TAM sizing, consumer behaviour, competitive landscape" },
  { id: "diligence", label: "Due Diligence", icon: <Briefcase className="h-4 w-4" />, color: "from-red-500/20 to-red-500/5", prompt: "business due diligence, risk assessment, startup financial review, M&A diligence" },
  { id: "academic", label: "Academic Papers", icon: <BookOpen className="h-4 w-4" />, color: "from-amber-500/20 to-amber-500/5", prompt: "academic research paper writing, literature review, thesis structure, citations, methodology" },
];

interface Message {
  role: "user" | "assistant";
  content: string;
}

function PaymentStep({ onPaid }: { onPaid: () => void }) {
  const [copied, setCopied] = useState(false);

  const copyUPI = () => {
    navigator.clipboard.writeText(UPI_ID);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const openGPay = () => {
    window.location.href = GPAY_LINK;
    setTimeout(() => {
      window.location.href = UPI_DEEP_LINK;
    }, 500);
  };

  return (
    <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
      <div className="text-center">
        <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/30 text-primary px-4 py-1.5 font-mono text-xs uppercase tracking-widest mb-4">
          <IndianRupee className="h-3.5 w-3.5" /> Pay ₹500 to Unlock
        </div>
        <p className="text-muted-foreground text-sm">Pay via any UPI app — GPay, PhonePe, Paytm, or your bank app.</p>
      </div>

      {/* QR Code */}
      <div className="flex flex-col items-center gap-4">
        <div className="bg-white p-4 rounded-none inline-block">
          <QRCodeSVG
            value={UPI_DEEP_LINK}
            size={180}
            bgColor="#ffffff"
            fgColor="#0f172a"
            level="M"
          />
        </div>
        <p className="text-xs text-muted-foreground font-mono text-center">Scan with any UPI app to pay ₹500</p>
      </div>

      {/* UPI ID copy */}
      <div className="flex items-center gap-3 bg-background border border-border p-4">
        <div className="flex-1">
          <div className="text-xs text-muted-foreground font-mono uppercase tracking-wider mb-1">UPI ID</div>
          <div className="font-mono font-medium text-foreground">{UPI_ID}</div>
        </div>
        <button onClick={copyUPI}
          className="flex items-center gap-2 text-xs font-mono text-primary border border-primary/30 px-3 py-2 hover:bg-primary/10 transition-colors">
          {copied ? <><Check className="h-3.5 w-3.5" /> Copied!</> : <><Copy className="h-3.5 w-3.5" /> Copy</>}
        </button>
      </div>

      {/* GPay / UPI button */}
      <button onClick={openGPay}
        className="w-full flex items-center justify-center gap-3 bg-[#1a73e8] hover:bg-[#1557b0] text-white py-4 font-medium transition-colors">
        <Smartphone className="h-5 w-5" />
        Open GPay / UPI App — Pay ₹500
      </button>

      <div className="text-center border-t border-border pt-5">
        <p className="text-sm text-muted-foreground mb-3">After paying, WhatsApp or email your screenshot to get your access code:</p>
        <a href="https://wa.me/917073630877?text=Hi+Shivam%2C+I+have+paid+%E2%82%B9500+for+StratIQ+access.+Please+share+the+code." target="_blank" rel="noreferrer"
          className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#1ebe5d] text-white px-6 py-2.5 text-sm font-medium transition-colors mr-3 mb-2">
          WhatsApp
        </a>
        <a href="mailto:1.ssoni1999@gmail.com?subject=StratIQ+Payment&body=Hi+Shivam%2C+I+have+paid+%E2%82%B9500+for+StratIQ+access.+Please+share+the+code."
          className="inline-flex items-center gap-2 border border-border text-muted-foreground hover:text-foreground px-6 py-2.5 text-sm font-medium transition-colors mb-2">
          Email
        </a>
      </div>

      <button onClick={onPaid}
        className="w-full text-center text-xs text-muted-foreground hover:text-primary transition-colors font-mono mt-2 py-2 border border-border/50 hover:border-primary/30">
        I already have my access code →
      </button>
    </motion.div>
  );
}

function AccessCodeStep({ onUnlock }: { onUnlock: () => void }) {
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
        setError("Invalid code. WhatsApp +91 70736 30877 if you need help.");
        setChecking(false);
      }
    }, 800);
  };

  return (
    <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="space-y-1.5">
          <label className="text-xs font-mono uppercase tracking-widest text-muted-foreground">Access Code</label>
          <input type="text" value={code} onChange={(e) => setCode(e.target.value)} placeholder="Enter your access code"
            className="w-full bg-background border border-border px-4 py-3 focus:outline-none focus:border-primary transition-colors rounded-none text-sm font-mono tracking-wider" />
        </div>
        {error && <p className="text-xs text-red-400 font-mono">{error}</p>}
        <Button type="submit" className="w-full rounded-none h-12 font-bold tracking-wider uppercase text-sm" disabled={!code.trim() || checking}>
          {checking ? "Verifying..." : "Unlock StratIQ →"}
        </Button>
      </form>
    </motion.div>
  );
}

function Paywall({ onUnlock }: { onUnlock: () => void }) {
  const [step, setStep] = useState<"pay" | "code">("pay");

  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-6 py-16">
      <div className="w-full max-w-md">
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/30 text-primary px-4 py-2 rounded-none font-mono text-xs uppercase tracking-widest mb-6">
            <Sparkles className="h-3.5 w-3.5" /> StratIQ AI Engine
          </div>
          <h1 className="text-3xl font-serif font-medium mb-3">Unlock Strategic Intelligence</h1>
          <p className="text-muted-foreground text-sm leading-relaxed">
            Shivam Soni's proprietary AI engine — institutional-grade analysis across BAMS research, equity markets, startup strategy, and more.
          </p>
        </div>

        {/* Step tabs */}
        <div className="flex mb-6 border border-border">
          <button onClick={() => setStep("pay")}
            className={`flex-1 py-2.5 text-xs font-mono uppercase tracking-wider transition-colors ${step === "pay" ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"}`}>
            1. Pay ₹500
          </button>
          <button onClick={() => setStep("code")}
            className={`flex-1 py-2.5 text-xs font-mono uppercase tracking-wider transition-colors ${step === "code" ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"}`}>
            2. Enter Code
          </button>
        </div>

        <div className="bg-card border border-border p-8">
          <AnimatePresence mode="wait">
            {step === "pay" ? (
              <PaymentStep key="pay" onPaid={() => setStep("code")} />
            ) : (
              <AccessCodeStep key="code" onUnlock={onUnlock} />
            )}
          </AnimatePresence>
        </div>

        <p className="text-center text-xs text-muted-foreground mt-6 font-mono">
          <a href="/" className="hover:text-primary transition-colors">← Back to main site</a>
        </p>
      </div>
    </div>
  );
}

function ChatInterface({ topic, messages, onSend, loading }: {
  topic: typeof TOPICS[0]; messages: Message[];
  onSend: (text: string) => void; loading: boolean;
}) {
  const [input, setInput] = useState("");
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: "smooth" }); }, [messages, loading]);

  const handleSend = () => {
    if (!input.trim() || loading) return;
    onSend(input.trim());
    setInput("");
  };

  const STARTERS: Record<string, string[]> = {
    bams: ["Structure my BAMS thesis on Ayurvedic treatment for neuropathy", "Write a literature review framework for Panchakarma clinical trials", "Help me design a research methodology for my BAMS dissertation"],
    startup: ["Analyze market size for a B2B SaaS in Indian logistics", "Build a competitive moat framework for my early-stage startup", "Create a GTM strategy for Tier-2 India expansion"],
    equity: ["Walk me through building a DCF model for an FMCG company", "How to screen for quality compounders in Indian mid-caps", "Identify red flags in this company's balance sheet"],
    market: ["Industry analysis framework for EV two-wheelers in India", "Consumer research methodology for a D2C skincare brand", "Competitive landscape mapping for edtech in Tier-2 cities"],
    diligence: ["Top 10 financial red flags to check in startup audits", "Due diligence checklist before writing an angel cheque", "How to assess revenue quality in pre-Series A companies"],
    academic: ["Help me write an abstract for my MBA dissertation", "Structure a literature review for a paper on ESG investing", "APA vs AMA citation style — which should I use?"],
  };

  const starters = STARTERS[topic.id] || [];

  return (
    <div className="flex flex-col h-full">
      {messages.length === 0 ? (
        <div className="flex-1 flex flex-col items-center justify-center px-6 py-12">
          <div className={`inline-flex items-center gap-2 bg-gradient-to-br ${topic.color} border border-border text-primary px-4 py-2 font-mono text-xs uppercase tracking-widest mb-5`}>
            {topic.icon} {topic.label}
          </div>
          <h3 className="text-2xl font-serif font-medium mb-2 text-center">What would you like to research?</h3>
          <p className="text-sm text-muted-foreground mb-8 text-center max-w-md">Ask anything in this domain — StratIQ delivers structured, expert-level analysis.</p>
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
          {messages.map((m, i) => <ChatMessage key={i} message={m} />)}
          {loading && (
            <div className="flex gap-3">
              <div className="h-7 w-7 bg-primary/10 border border-primary/30 flex items-center justify-center shrink-0">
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
          <textarea value={input} onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); handleSend(); } }}
            placeholder={`Ask about ${topic.label.toLowerCase()}...`} rows={2}
            className="flex-1 bg-background border border-border px-4 py-3 focus:outline-none focus:border-primary transition-colors resize-none rounded-none text-sm" />
          <Button onClick={handleSend} disabled={!input.trim() || loading} className="rounded-none px-5 self-end" style={{ height: "calc(2*1.5rem + 1.5rem)" }}>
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
      <div className={`h-7 w-7 flex items-center justify-center shrink-0 text-xs font-mono font-bold ${isUser ? "bg-primary text-primary-foreground" : "bg-primary/10 border border-primary/30 text-primary"}`}>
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

  useEffect(() => { document.documentElement.classList.add("dark"); }, []);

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
      <header className="border-b border-border bg-card/50 backdrop-blur-sm px-4 py-3 flex items-center gap-4 shrink-0">
        <a href="/" className="text-muted-foreground hover:text-primary transition-colors"><ArrowLeft className="h-4 w-4" /></a>
        <div className="flex items-center gap-2">
          <Sparkles className="h-4 w-4 text-primary" />
          <span className="font-serif font-medium">StratIQ</span>
          <span className="text-xs text-muted-foreground font-mono hidden sm:inline">AI Research Engine</span>
        </div>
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
                    <span className="text-primary">{t.icon}</span>{t.label}
                  </button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
        <button onClick={() => setMessages([])} className="text-xs font-mono text-muted-foreground hover:text-primary transition-colors border border-border px-3 py-1.5 hidden sm:block">
          New Chat
        </button>
      </header>
      <div className="flex-1 overflow-hidden">
        <ChatInterface topic={selectedTopic} messages={messages} onSend={handleSend} loading={loading} />
      </div>
    </div>
  );
}

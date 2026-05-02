import { useEffect } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, CheckCircle, Shield, Search, FileText, BarChart3, AlertTriangle, Users, TrendingDown, Clock, Star, Briefcase, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const METHODOLOGY = [
  {
    step: "01",
    title: "Information Request & Data Room Review",
    duration: "Day 1–2",
    desc: "We begin with a structured information request covering financials, legal documents, customer data, cap table, and operational records. Every document is catalogued and cross-referenced — nothing goes unread.",
    bullets: ["3-year audited financials", "Cap table & shareholder agreements", "Customer contracts & churn data", "Key employee agreements"],
  },
  {
    step: "02",
    title: "Financial Forensics & Quality of Earnings",
    duration: "Day 2–4",
    desc: "We rebuild the P&L from scratch to normalise one-time items, expose cash vs accrual gaps, and assess whether reported revenue is real, recurring, and durable. No assumptions accepted at face value.",
    bullets: ["Revenue recognition audit", "EBITDA normalisation", "Working capital cycle analysis", "Debt & contingent liability mapping"],
  },
  {
    step: "03",
    title: "Operational & Market Risk Assessment",
    duration: "Day 4–6",
    desc: "We stress-test the business model against market dynamics, competitive threats, and operational bottlenecks. We look for concentration risk, key-man dependency, and supplier/customer leverage.",
    bullets: ["Customer & revenue concentration", "Competitive moat validation", "Key-person risk scoring", "Operational scalability audit"],
  },
  {
    step: "04",
    title: "Legal & Compliance Deep-Dive",
    duration: "Day 5–7",
    desc: "IP ownership, pending litigation, regulatory compliance, and employment contracts are reviewed in detail. We flag any deal-breaker risks before they become post-acquisition liabilities.",
    bullets: ["IP & trademark verification", "Pending litigation review", "Regulatory compliance check", "Labour & vendor contract audit"],
  },
  {
    step: "05",
    title: "Risk Matrix & Investment Memorandum",
    duration: "Day 7–10",
    desc: "All findings are synthesised into a prioritised risk matrix with colour-coded severity, mitigation strategies, and deal-adjustment recommendations. Delivered as a boardroom-ready report.",
    bullets: ["Executive summary", "Prioritised risk register", "Deal-breaker flags", "Valuation adjustment recommendations"],
  },
];

const DELIVERABLES = [
  { icon: <FileText className="h-5 w-5" />, title: "Full Diligence Report", desc: "50–80 page comprehensive report covering every dimension of risk." },
  { icon: <AlertTriangle className="h-5 w-5" />, title: "Risk Matrix", desc: "RAG-rated risk register with severity, probability, and mitigation for each finding." },
  { icon: <BarChart3 className="h-5 w-5" />, title: "Quality of Earnings Analysis", desc: "Normalised EBITDA bridge and recurring revenue waterfall." },
  { icon: <TrendingDown className="h-5 w-5" />, title: "Valuation Adjustment Note", desc: "Data-backed recommendations on pricing adjustments based on risks found." },
  { icon: <Users className="h-5 w-5" />, title: "Management Assessment", desc: "Structured evaluation of leadership depth, alignment, and key-person risk." },
  { icon: <Shield className="h-5 w-5" />, title: "Legal Red Flag Summary", desc: "Clean one-page summary of legal risks for legal counsel and board review." },
];

const SOCIAL_PROOF = [
  { stat: "$47M+", label: "Deal value analysed" },
  { stat: "100%", label: "Clients who found material risks" },
  { stat: "10 days", label: "Average turnaround" },
  { stat: "3+", label: "Deals re-priced post-diligence" },
];

export default function BusinessDiligence() {
  useEffect(() => {
    document.documentElement.classList.add("dark");
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Nav bar */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-background/90 backdrop-blur-md border-b border-border py-4 px-6 flex items-center gap-4">
        <a href="/" className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors text-sm font-mono">
          <ArrowLeft className="h-4 w-4" /> Back
        </a>
        <div className="h-4 w-px bg-border" />
        <span className="text-xs font-mono text-muted-foreground uppercase tracking-widest">Business Diligence</span>
        <div className="ml-auto">
          <a href="#engage"><Button className="rounded-none h-9 px-6 text-xs font-mono uppercase tracking-widest">Start Diligence</Button></a>
        </div>
      </header>

      {/* Hero */}
      <section className="pt-32 pb-20 border-b border-border relative overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff06_1px,transparent_1px),linear-gradient(to_bottom,#ffffff06_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none" />
        <div className="container mx-auto px-6 max-w-5xl relative z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <div className="flex items-center gap-3 mb-6">
              <div className="h-px w-8 bg-primary" />
              <span className="text-primary font-mono text-xs uppercase tracking-widest">Core Expertise</span>
            </div>
            <div className="flex items-start gap-6 mb-8">
              <div className="h-16 w-16 bg-primary/10 border border-primary/30 flex items-center justify-center shrink-0">
                <Briefcase className="h-8 w-8 text-primary" />
              </div>
              <div>
                <h1 className="text-4xl md:text-6xl font-serif font-medium mb-4 leading-tight">Business Due<br /><span className="text-primary italic">Diligence</span></h1>
                <p className="text-xl text-muted-foreground max-w-2xl leading-relaxed font-light">
                  You're about to write a large cheque or make a major strategic bet. The difference between a great deal and a catastrophic one is what you know before you sign — not after.
                </p>
              </div>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-12">
              {SOCIAL_PROOF.map((s) => (
                <div key={s.label} className="border border-border bg-card/50 p-5 text-center">
                  <div className="text-2xl font-serif text-primary font-medium">{s.stat}</div>
                  <div className="text-xs font-mono text-muted-foreground uppercase tracking-wider mt-1">{s.label}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* The problem */}
      <section className="py-20 border-b border-border bg-card/20">
        <div className="container mx-auto px-6 max-w-5xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="flex items-center gap-3 mb-4"><div className="h-px w-8 bg-primary" /><span className="text-primary font-mono text-xs uppercase tracking-widest">The Reality</span></div>
              <h2 className="text-3xl md:text-4xl font-serif font-medium mb-6">Most deals look clean — until they don't.</h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>Management always presents the best version of their business. Revenue looks clean. Growth looks real. Risks look manageable. But beneath every pitch deck are questions the founder won't volunteer answers to.</p>
                <p className="text-foreground font-medium">My job is to ask those questions — and find the answers before you commit capital.</p>
                <p>Whether you're making an angel investment, acquiring a business, or evaluating a strategic partnership, independent diligence protects you from assumptions that turn into losses.</p>
              </div>
            </div>
            <div className="space-y-4">
              {["Revenue that disappears when you look closer", "Key customers who aren't under contract", "Cap table surprises that dilute your return", "Legal liabilities no one mentioned", "EBITDA that's been engineered, not earned"].map((risk, i) => (
                <motion.div key={i} className="flex items-start gap-3 p-4 border border-red-900/30 bg-red-950/20"
                  initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}>
                  <AlertTriangle className="h-4 w-4 text-red-400 shrink-0 mt-0.5" />
                  <span className="text-sm text-muted-foreground">{risk}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Methodology */}
      <section className="py-20 border-b border-border">
        <div className="container mx-auto px-6 max-w-5xl">
          <div className="mb-14">
            <div className="flex items-center gap-3 mb-4"><div className="h-px w-8 bg-primary" /><span className="text-primary font-mono text-xs uppercase tracking-widest">The Process</span></div>
            <h2 className="text-3xl md:text-4xl font-serif font-medium mb-3">A 10-Day Systematic Methodology</h2>
            <p className="text-muted-foreground max-w-2xl">Every engagement follows a proven, repeatable framework — comprehensive enough to catch what matters, fast enough to keep your deal timeline moving.</p>
          </div>
          <div className="space-y-6">
            {METHODOLOGY.map((step, i) => (
              <motion.div key={i} className="border border-border hover:border-primary/30 transition-colors bg-background p-8 flex flex-col md:flex-row gap-8"
                initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
                <div className="shrink-0">
                  <div className="text-5xl font-serif text-primary/20 font-bold leading-none">{step.step}</div>
                  <div className="flex items-center gap-1.5 mt-2 text-xs font-mono text-primary bg-primary/10 border border-primary/20 px-2.5 py-1 w-fit">
                    <Clock className="h-3 w-3" />{step.duration}
                  </div>
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-serif font-medium mb-3">{step.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-4">{step.desc}</p>
                  <div className="grid grid-cols-2 gap-2">
                    {step.bullets.map((b) => (
                      <div key={b} className="flex items-center gap-2 text-xs text-muted-foreground">
                        <ChevronRight className="h-3 w-3 text-primary shrink-0" />{b}
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Deliverables */}
      <section className="py-20 border-b border-border bg-card/20">
        <div className="container mx-auto px-6 max-w-5xl">
          <div className="mb-12">
            <div className="flex items-center gap-3 mb-4"><div className="h-px w-8 bg-primary" /><span className="text-primary font-mono text-xs uppercase tracking-widest">What You Receive</span></div>
            <h2 className="text-3xl font-serif font-medium">Everything You Need to Decide with Confidence</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {DELIVERABLES.map((d, i) => (
              <motion.div key={i} className="border border-border bg-background p-6 hover:border-primary/30 transition-colors"
                initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}>
                <div className="text-primary mb-4">{d.icon}</div>
                <h3 className="font-serif text-base font-medium mb-2">{d.title}</h3>
                <p className="text-sm text-muted-foreground">{d.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why me */}
      <section className="py-20 border-b border-border">
        <div className="container mx-auto px-6 max-w-5xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div>
              <div className="flex items-center gap-3 mb-4"><div className="h-px w-8 bg-primary" /><span className="text-primary font-mono text-xs uppercase tracking-widest">Why Shivam Soni</span></div>
              <h2 className="text-3xl font-serif font-medium mb-6">The analyst who's sat on both sides of the table.</h2>
              <div className="space-y-4 text-sm text-muted-foreground leading-relaxed">
                <p>As a Portfolio Manager at Digifin Advisors and former Derivative Trader at Futures First, I've built and deconstructed financial models under real capital pressure. At MetroRide, I ran the Founder's Office — which means I know exactly how founders present data and what they leave out.</p>
                <p>I bring Bloomberg Terminal-grade analytical rigour to every diligence engagement, combined with the startup operational awareness that most pure-finance analysts lack.</p>
                <p className="text-foreground font-medium border-l-2 border-primary pl-4">MBA BITS Pilani. Six years of real-world deal experience. Zero cookie-cutter reports.</p>
              </div>
            </div>
            <div className="space-y-4">
              {[
                { icon: <Star className="h-4 w-4 text-primary" />, title: "Independent, not conflicted", desc: "I have no relationship with the seller. My only obligation is to give you the truth." },
                { icon: <Search className="h-4 w-4 text-primary" />, title: "Goes beyond the data room", desc: "I cross-reference management claims with external sources, industry data, and primary research." },
                { icon: <Shield className="h-4 w-4 text-primary" />, title: "Confidentiality guaranteed", desc: "Every engagement is covered by NDA. Your deal, your data — completely protected." },
                { icon: <CheckCircle className="h-4 w-4 text-primary" />, title: "Actionable, not academic", desc: "Every finding comes with a recommendation — proceed, renegotiate, or walk away." },
              ].map((item, i) => (
                <div key={i} className="flex gap-4 p-5 border border-border bg-background">
                  <div className="h-8 w-8 bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0">{item.icon}</div>
                  <div>
                    <div className="font-medium text-sm mb-1">{item.title}</div>
                    <div className="text-xs text-muted-foreground">{item.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section id="engage" className="py-24">
        <div className="container mx-auto px-6 max-w-3xl text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <div className="text-xs font-mono text-primary uppercase tracking-widest mb-4">Ready to Protect Your Investment?</div>
            <h2 className="text-3xl md:text-5xl font-serif font-medium mb-6">Don't sign until you know what you're signing.</h2>
            <p className="text-muted-foreground mb-10 text-lg leading-relaxed">Every day of delay costs less than one bad deal. Let's talk about your target and scope a diligence that gives you genuine conviction.</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="/#contact">
                <Button size="lg" className="rounded-none px-10 h-14 text-base font-semibold tracking-wide">
                  Start My Diligence <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </a>
              <a href="/">
                <Button size="lg" variant="outline" className="rounded-none px-10 h-14 text-base border-primary/40 text-primary hover:bg-primary/10">
                  View All Services
                </Button>
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

import { useEffect } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, BarChart3, CheckCircle, TrendingUp, FileText, Database, Clock, Star, ChevronRight, Target, Layers, PieChart } from "lucide-react";
import { Button } from "@/components/ui/button";

const METHODOLOGY = [
  {
    step: "01",
    title: "Business & Sector Immersion",
    duration: "Day 1–2",
    desc: "We begin by developing a deep understanding of the company's business model, competitive positioning, and the dynamics of its sector. This is the foundation — no model is better than the assumptions feeding it.",
    bullets: ["Industry structure & value chain mapping", "Competitive moat assessment", "Management quality evaluation", "Regulatory & macro tailwinds/headwinds"],
  },
  {
    step: "02",
    title: "Historical Financial Reconstruction",
    duration: "Day 2–3",
    desc: "We rebuild the company's P&L, balance sheet, and cash flow statement from scratch — normalising for one-time items, adjusting for accounting policies, and calculating true owner earnings over 5+ years.",
    bullets: ["5-year financial restatement", "EBITDA & FCF normalisation", "Working capital cycle analysis", "Return on invested capital (ROIC) trend"],
  },
  {
    step: "03",
    title: "3-Statement Financial Model",
    duration: "Day 3–5",
    desc: "A fully integrated 3-statement model is built with explicit revenue drivers, margin assumptions, and capex forecasts — all tied to operational metrics you can sense-check. Not a black box.",
    bullets: ["Revenue build-up by segment/product", "Operating leverage & margin bridge", "Capital expenditure forecasting", "Working capital & cash conversion modelling"],
  },
  {
    step: "04",
    title: "Multi-Method Valuation",
    duration: "Day 5–7",
    desc: "We run multiple valuation methodologies in parallel and triangulate to a defensible range. No single method dominates — the truth lies in the convergence.",
    bullets: ["DCF with scenario analysis (bull/base/bear)", "EV/EBITDA & P/E peer benchmarking", "EV/Sales for high-growth companies", "Sum-of-parts where applicable"],
  },
  {
    step: "05",
    title: "Investment Thesis & Report",
    duration: "Day 7–10",
    desc: "The analysis is synthesised into a full equity research report with an investment thesis, key catalysts, risk factors, and a price target — written to institutional sell-side standards.",
    bullets: ["Executive summary & investment thesis", "12-month price target with methodology", "Bull/base/bear case scenarios", "Key catalysts & risk register"],
  },
];

const DELIVERABLES = [
  { icon: <FileText className="h-5 w-5" />, title: "Equity Research Report", desc: "30–60 page institutional-standard report with investment thesis, valuation, and recommendation." },
  { icon: <Layers className="h-5 w-5" />, title: "3-Statement Financial Model", desc: "Fully integrated Excel/Sheets model with 5-year historicals and 3-year forward projections." },
  { icon: <PieChart className="h-5 w-5" />, title: "Valuation Dashboard", desc: "Visual summary of DCF outputs, peer multiples, and implied upside/downside scenarios." },
  { icon: <Target className="h-5 w-5" />, title: "Price Target & Scenarios", desc: "12-month price target with explicit bull, base, and bear case assumptions." },
  { icon: <TrendingUp className="h-5 w-5" />, title: "Comps Analysis Table", desc: "Peer comparable company analysis across EV/EBITDA, P/E, EV/Sales, and growth metrics." },
  { icon: <Database className="h-5 w-5" />, title: "Bloomberg Data Pack", desc: "Raw Bloomberg Terminal data used in the analysis — consensus estimates, price history, financials." },
];

const TOOLS = ["Bloomberg Terminal", "Excel / Google Sheets", "Capital IQ Data", "CMIE Prowess (India)", "SEC / BSE / NSE Filings", "Industry Reports"];

export default function EquityResearch() {
  useEffect(() => {
    document.documentElement.classList.add("dark");
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="fixed top-0 left-0 right-0 z-50 bg-background/90 backdrop-blur-md border-b border-border py-4 px-6 flex items-center gap-4">
        <a href="/" className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors text-sm font-mono">
          <ArrowLeft className="h-4 w-4" /> Back
        </a>
        <div className="h-4 w-px bg-border" />
        <span className="text-xs font-mono text-muted-foreground uppercase tracking-widest">Equity Research</span>
        <div className="ml-auto">
          <a href="#engage"><Button className="rounded-none h-9 px-6 text-xs font-mono uppercase tracking-widest">Get a Report</Button></a>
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
                <BarChart3 className="h-8 w-8 text-primary" />
              </div>
              <div>
                <h1 className="text-4xl md:text-6xl font-serif font-medium mb-4 leading-tight">Equity<br /><span className="text-primary italic">Research</span></h1>
                <p className="text-xl text-muted-foreground max-w-2xl leading-relaxed font-light">
                  Institutional-grade equity research is not about gut calls. It's about building a model you can defend, a thesis you believe in, and a valuation the market hasn't found yet.
                </p>
              </div>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-12">
              {[
                { stat: "Bloomberg", label: "Terminal Access" },
                { stat: "10-day", label: "Full report delivery" },
                { stat: "3x", label: "Valuation methods used" },
                { stat: "5-year", label: "Historical modelling" },
              ].map((s) => (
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
              <div className="flex items-center gap-3 mb-4"><div className="h-px w-8 bg-primary" /><span className="text-primary font-mono text-xs uppercase tracking-widest">The Edge</span></div>
              <h2 className="text-3xl md:text-4xl font-serif font-medium mb-6">Retail research gets you retail returns. Institutional analysis gets you edge.</h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>Most investors read broker notes, rely on screeners, and follow consensus estimates. That's exactly why they get consensus results. Real alpha comes from doing the work the crowd won't.</p>
                <p className="text-foreground font-medium">I bring Bloomberg Terminal access, a BITS Pilani MBA in analytics, and front-office trading experience to every engagement — not a templated model from a generic finance course.</p>
                <p>Whether you're a family office evaluating an Indian mid-cap, a fund stress-testing a position, or a founder benchmarking against public peers, you'll receive analysis that stands up to scrutiny.</p>
              </div>
            </div>
            <div className="border border-border bg-background p-8">
              <div className="text-xs font-mono text-primary uppercase tracking-widest mb-6">Tools & Data Sources</div>
              <div className="flex flex-wrap gap-2 mb-8">
                {TOOLS.map((t) => (
                  <span key={t} className="px-3 py-1.5 border border-border bg-card text-xs font-mono">{t}</span>
                ))}
              </div>
              <div className="border-t border-border pt-6">
                <div className="text-xs font-mono text-muted-foreground mb-3">Coverage capability</div>
                {["Indian listed equities (NSE/BSE)", "Global ADRs & cross-listed stocks", "Pre-IPO and private company comps", "Sector deep-dives across any industry"].map((c) => (
                  <div key={c} className="flex items-center gap-2 text-sm py-2 border-b border-border/40 last:border-0">
                    <CheckCircle className="h-3.5 w-3.5 text-primary shrink-0" />{c}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Methodology */}
      <section className="py-20 border-b border-border">
        <div className="container mx-auto px-6 max-w-5xl">
          <div className="mb-14">
            <div className="flex items-center gap-3 mb-4"><div className="h-px w-8 bg-primary" /><span className="text-primary font-mono text-xs uppercase tracking-widest">Methodology</span></div>
            <h2 className="text-3xl md:text-4xl font-serif font-medium mb-3">Five Phases. Ten Days. Full Conviction.</h2>
            <p className="text-muted-foreground max-w-2xl">Every report follows the same rigorous sequence — starting with deep business understanding before a single number is modelled.</p>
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
            <div className="flex items-center gap-3 mb-4"><div className="h-px w-8 bg-primary" /><span className="text-primary font-mono text-xs uppercase tracking-widest">Deliverables</span></div>
            <h2 className="text-3xl font-serif font-medium">What You Walk Away With</h2>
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
              <div className="flex items-center gap-3 mb-4"><div className="h-px w-8 bg-primary" /><span className="text-primary font-mono text-xs uppercase tracking-widest">The Difference</span></div>
              <h2 className="text-3xl font-serif font-medium mb-6">Built by someone who's traded on the models, not just built them.</h2>
              <div className="space-y-4 text-sm text-muted-foreground leading-relaxed">
                <p>At Futures First, I traded derivatives using the same financial models I now build for clients. That experience of having real P&L riding on model outputs makes my analysis fundamentally different — I know which assumptions actually move the needle.</p>
                <p>As a Portfolio Manager at Digifin Advisors, I evaluated listed equity positions using Bloomberg Terminal data, sector forecasts, and management calls. Every research output I deliver meets that same institutional standard.</p>
                <p className="text-foreground font-medium border-l-2 border-primary pl-4">The goal isn't a model that looks impressive. It's a model that's right.</p>
              </div>
            </div>
            <div className="space-y-4">
              {[
                { icon: <Star className="h-4 w-4 text-primary" />, title: "Bloomberg Terminal access", desc: "Real institutional data — not just Yahoo Finance. Consensus estimates, price history, peer comps." },
                { icon: <BarChart3 className="h-4 w-4 text-primary" />, title: "Front-office trading background", desc: "Models built by someone who's had real capital riding on their outputs. No academic fluff." },
                { icon: <CheckCircle className="h-4 w-4 text-primary" />, title: "One revision included", desc: "If your view or inputs change, one full revision pass is included with every engagement." },
                { icon: <TrendingUp className="h-4 w-4 text-primary" />, title: "Sector-agnostic coverage", desc: "FMCG, IT, banking, pharma, industrials — the framework adapts to the sector's specific drivers." },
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
            <div className="text-xs font-mono text-primary uppercase tracking-widest mb-4">Ready for Real Analysis?</div>
            <h2 className="text-3xl md:text-5xl font-serif font-medium mb-6">Stop guessing. Start knowing.</h2>
            <p className="text-muted-foreground mb-10 text-lg leading-relaxed">Tell me the company or sector you want covered. I'll scope the engagement, share a timeline, and deliver analysis you can act on.</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="/#contact">
                <Button size="lg" className="rounded-none px-10 h-14 text-base font-semibold tracking-wide">
                  Request an Equity Report <ArrowRight className="ml-2 h-5 w-5" />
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

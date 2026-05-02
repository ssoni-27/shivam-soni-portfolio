import { useEffect } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, TrendingUp, CheckCircle, Building2, FileText, Map, Clock, Star, ChevronRight, Users, Target, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";

const METHODOLOGY = [
  {
    step: "01",
    title: "Scope Definition & Research Design",
    duration: "Day 1",
    desc: "We align on the exact question you need answered — not a generic market report, but a targeted analysis designed to inform a specific decision. Geography, segment, time horizon, and level of detail are set upfront.",
    bullets: ["Decision context mapping", "Key question framework", "Scope & deliverable alignment", "Primary vs secondary research plan"],
  },
  {
    step: "02",
    title: "Market Sizing (TAM/SAM/SOM)",
    duration: "Day 2–3",
    desc: "We build market size estimates bottom-up and top-down, triangulating against published industry data, regulatory filings, and proprietary estimates. Every number has a source and a methodology you can interrogate.",
    bullets: ["Bottom-up demand modelling", "Top-down validation from industry reports", "TAM/SAM/SOM waterfall", "5-year market growth forecast"],
  },
  {
    step: "03",
    title: "Competitive Landscape Mapping",
    duration: "Day 3–5",
    desc: "We identify every meaningful player in the market — incumbents, challengers, and adjacent threats — and map them across pricing, positioning, distribution, funding, and go-to-market strategy.",
    bullets: ["Full competitor identification", "Positioning matrix", "Pricing strategy benchmarking", "Funding & growth trajectory analysis"],
  },
  {
    step: "04",
    title: "Customer & Demand Analysis",
    duration: "Day 4–6",
    desc: "Understanding who buys, why they buy, and what would make them switch is at the heart of any actionable market analysis. We map buying behaviour, pain points, and decision triggers — drawing on primary and secondary research.",
    bullets: ["Buyer persona development", "Jobs-to-be-done analysis", "Willingness-to-pay research", "Switching cost assessment"],
  },
  {
    step: "05",
    title: "Strategic Recommendations & Report",
    duration: "Day 6–8",
    desc: "All analysis feeds into clear strategic recommendations — market entry feasibility, white space identification, optimal positioning, and priority GTM channels. Delivered as an executive-ready presentation.",
    bullets: ["Market entry feasibility assessment", "White space opportunity mapping", "GTM channel prioritisation", "Risk & regulatory landscape"],
  },
];

const DELIVERABLES = [
  { icon: <FileText className="h-5 w-5" />, title: "Market Research Report", desc: "40–70 page comprehensive report covering market size, competition, customers, and strategy." },
  { icon: <Target className="h-5 w-5" />, title: "TAM/SAM/SOM Model", desc: "Structured Excel/Sheets model with documented assumptions and 5-year market projections." },
  { icon: <Map className="h-5 w-5" />, title: "Competitor Map", desc: "Visual competitive landscape showing all players, positioning, and strategic differentiation." },
  { icon: <Users className="h-5 w-5" />, title: "Customer Segmentation", desc: "Buyer persona profiles with decision triggers, pain points, and channel preferences." },
  { icon: <Globe className="h-5 w-5" />, title: "GTM Strategy Framework", desc: "Channel-by-channel go-to-market recommendations prioritised by reach and conversion potential." },
  { icon: <Building2 className="h-5 w-5" />, title: "Executive Presentation", desc: "Board-ready 15-slide summary deck distilling the key findings and action recommendations." },
];

export default function MarketAnalysis() {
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
        <span className="text-xs font-mono text-muted-foreground uppercase tracking-widest">Market Analysis</span>
        <div className="ml-auto">
          <a href="#engage"><Button className="rounded-none h-9 px-6 text-xs font-mono uppercase tracking-widest">Start Analysis</Button></a>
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
                <TrendingUp className="h-8 w-8 text-primary" />
              </div>
              <div>
                <h1 className="text-4xl md:text-6xl font-serif font-medium mb-4 leading-tight">Market<br /><span className="text-primary italic">Analysis</span></h1>
                <p className="text-xl text-muted-foreground max-w-2xl leading-relaxed font-light">
                  Market opportunity isn't self-evident — it has to be rigorously estimated, validated, and contextualised. Decisions built on real intelligence beat decisions built on assumptions every time.
                </p>
              </div>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-12">
              {[
                { stat: "8 days", label: "Typical delivery" },
                { stat: "Bottom-up", label: "Market sizing method" },
                { stat: "2000+", label: "Competitors researched" },
                { stat: "Custom", label: "Every scope" },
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

      {/* Why it matters */}
      <section className="py-20 border-b border-border bg-card/20">
        <div className="container mx-auto px-6 max-w-5xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="flex items-center gap-3 mb-4"><div className="h-px w-8 bg-primary" /><span className="text-primary font-mono text-xs uppercase tracking-widest">Why It Matters</span></div>
              <h2 className="text-3xl md:text-4xl font-serif font-medium mb-6">The market you think you're entering is rarely the one you're actually entering.</h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>Most founders and strategy teams are working with a $XB market size figure they found in a Google search. That number was written for a different geography, a different customer, a different decade — and it's not the market you're actually competing in.</p>
                <p className="text-foreground font-medium">I build market analyses that are specific to your segment, your geography, and your actual customer — not a generic TAM the whole industry shares.</p>
                <p>The output is analysis you can take to a board, an investor, or a strategic partner and defend with data — not a number you've borrowed from someone else's report.</p>
              </div>
            </div>
            <div className="space-y-3">
              {[
                "You're entering a market without knowing who the #2 and #3 players really are",
                "Your TAM slide uses a number from a 3-year-old Statista report",
                "You haven't validated whether customers will actually pay for your solution",
                "You don't know which distribution channel is dominant in your target segment",
                "Your competitive moat exists in your pitch deck but not in your market",
              ].map((risk, i) => (
                <motion.div key={i} className="flex items-start gap-3 p-4 border border-amber-900/30 bg-amber-950/10"
                  initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.07 }}>
                  <TrendingUp className="h-4 w-4 text-amber-400 shrink-0 mt-0.5" />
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
            <div className="flex items-center gap-3 mb-4"><div className="h-px w-8 bg-primary" /><span className="text-primary font-mono text-xs uppercase tracking-widest">Methodology</span></div>
            <h2 className="text-3xl md:text-4xl font-serif font-medium mb-3">Five Phases. Eight Days. Full Clarity.</h2>
            <p className="text-muted-foreground max-w-2xl">Built for speed without sacrificing rigour — from scope definition to strategic recommendations in under two weeks.</p>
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
            <h2 className="text-3xl font-serif font-medium">Everything Needed to Move with Conviction</h2>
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
              <h2 className="text-3xl font-serif font-medium mb-6">Market intelligence built for decisions, not presentations.</h2>
              <div className="space-y-4 text-sm text-muted-foreground leading-relaxed">
                <p>At MetroRide, I ran competitive intelligence and market sizing for a mobility startup operating across Tier-1 and Tier-2 India — understanding firsthand how market structure actually differs from how it looks in reports.</p>
                <p>At ISRO, I led a team working at the intersection of space technology and commercial markets — a context that demands precision in market framing and technical credibility simultaneously.</p>
                <p className="text-foreground font-medium border-l-2 border-primary pl-4">I don't hand you a 100-page document padded with public data. I hand you answers — specific to your business, your segment, your decision.</p>
              </div>
            </div>
            <div className="space-y-4">
              {[
                { icon: <Star className="h-4 w-4 text-primary" />, title: "Custom-scoped, not templated", desc: "Every engagement starts with a conversation about what decision this research needs to drive." },
                { icon: <Globe className="h-4 w-4 text-primary" />, title: "India-specialist with global lens", desc: "Deep experience in Indian market dynamics (Tier-1/2/3, regulatory, distribution) plus global industry benchmarks." },
                { icon: <CheckCircle className="h-4 w-4 text-primary" />, title: "Primary research capability", desc: "I can design and run targeted customer interviews, not just summarise secondary reports." },
                { icon: <TrendingUp className="h-4 w-4 text-primary" />, title: "Strategy-connected output", desc: "Analysis always ends with so-what recommendations — entry, expansion, pricing, or positioning." },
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
            <div className="text-xs font-mono text-primary uppercase tracking-widest mb-4">Ready to Know Your Market?</div>
            <h2 className="text-3xl md:text-5xl font-serif font-medium mb-6">Move faster. With the right intelligence.</h2>
            <p className="text-muted-foreground mb-10 text-lg leading-relaxed">Describe the market question you're trying to answer. I'll design a research scope, share a timeline, and deliver analysis that actually drives your decision.</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="/#contact">
                <Button size="lg" className="rounded-none px-10 h-14 text-base font-semibold tracking-wide">
                  Start a Market Analysis <ArrowRight className="ml-2 h-5 w-5" />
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

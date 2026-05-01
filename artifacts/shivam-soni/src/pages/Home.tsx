import { useEffect, useState } from "react";
import { Menu, X, ArrowRight, BarChart3, Briefcase, Award, GraduationCap, ChevronRight, Mail, Phone, BookOpen, TrendingUp, FlaskConical, Building2, ExternalLink, CheckCircle, Star, Sparkles, IndianRupee } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import photo1 from "@assets/1000076207-removebg-preview_1777631898285.png";
import photo2 from "@assets/1000079219-removebg-preview_1777631898284.png";

const NAV_LINKS = [
  { name: "Expertise", href: "#services" },
  { name: "Pricing", href: "#pricing" },
  { name: "Insights", href: "#blog" },
  { name: "Experience", href: "#experience" },
  { name: "Contact", href: "#contact" },
];

const BLOG_POSTS = [
  {
    category: "BAMS Research",
    icon: <FlaskConical className="h-4 w-4" />,
    title: "Ayurvedic Pharmacology in Modern Clinical Trials: A Systematic Review Framework",
    excerpt: "How to structure a rigorous BAMS thesis that bridges traditional Ayurvedic principles with evidence-based clinical methodology — from literature review to data validation.",
    tag: "Research Papers",
    readTime: "8 min read",
  },
  {
    category: "Startup Strategy",
    icon: <TrendingUp className="h-4 w-4" />,
    title: "Pre-Seed Market Sizing: Why Most Founders Get TAM/SAM/SOM Wrong",
    excerpt: "A structured approach to defensible market sizing for early-stage startups, with frameworks used in real investor decks that closed funding rounds.",
    tag: "Business Analysis",
    readTime: "6 min read",
  },
  {
    category: "Equity Research",
    icon: <BarChart3 className="h-4 w-4" />,
    title: "DCF vs. Relative Valuation: When to Use Each and Why It Matters",
    excerpt: "An institutional perspective on choosing the right equity valuation model — covering free cash flow assumptions, terminal value sensitivities, and peer multiple selection.",
    tag: "Stock Markets",
    readTime: "10 min read",
  },
  {
    category: "Due Diligence",
    icon: <Briefcase className="h-4 w-4" />,
    title: "Red Flags in Startup Financials: A Diligence Checklist for Angel Investors",
    excerpt: "From revenue recognition anomalies to cap table landmines — the 12 financial and operational warning signs that derail acquisitions and early-stage investments.",
    tag: "Business Diligence",
    readTime: "7 min read",
  },
  {
    category: "Academic Writing",
    icon: <BookOpen className="h-4 w-4" />,
    title: "Writing a Literature Review That Reviewers Actually Respect",
    excerpt: "A step-by-step methodology for PhD scholars: how to identify gaps, cite efficiently, avoid common structuring pitfalls, and frame your contribution with precision.",
    tag: "Research Papers",
    readTime: "9 min read",
  },
  {
    category: "Market Research",
    icon: <Building2 className="h-4 w-4" />,
    title: "Competitive Landscape Analysis for D2C Brands Entering Tier-2 Indian Markets",
    excerpt: "A ground-up market research framework covering channel mapping, price benchmarking, consumer sentiment analysis, and distribution feasibility assessment.",
    tag: "Market Analysis",
    readTime: "11 min read",
  },
];

const STATS = [
  { value: "$47M+", label: "Deals Analyzed" },
  { value: "$800K", label: "Capital Raised" },
  { value: "6+", label: "Years Experience" },
  { value: "2000+", label: "Competitors Beaten" },
];

const DISTINCTIONS = [
  { award: "Top 5 Space Race Innovator", body: "DRDO & ISRO — recognized by IAS Ramvataar Meena" },
  { award: "1st Runner-up", body: "IIT Bombay Smart India Hackathon — Unified Multi-Model Mobility" },
  { award: "Top 5 Innovations", body: "KPIT Sparkle — 2297+ competing teams nationwide" },
  { award: "Youngest Student Entrepreneur", body: "BITS Pilani Roll of Honor" },
  { award: "1st Runner-up", body: "Michelin Mobility Innovation Challenge — Top 2 of 2000+ teams, ₹75,000 prize" },
  { award: "Selected Finalist", body: "Rajiv Gandhi Startup Conclave — pitched to CM Ashok Gehlot" },
];

const COMPANIES = [
  { name: "Digifin Advisors", initials: "DA", sub: "Portfolio Manager", bg: "bg-emerald-900/60", text: "text-emerald-400", border: "border-emerald-800/50" },
  { name: "MetroRide", initials: "MR", sub: "Program Manager / Founder's Office", bg: "bg-orange-900/60", text: "text-orange-400", border: "border-orange-800/50" },
  { name: "ISRO", initials: "IS\nRO", sub: "Team Lead — Quantum Satellite", bg: "bg-blue-900/60", text: "text-blue-300", border: "border-blue-800/50" },
  { name: "Classplus / Saarthi", initials: "CP", sub: "Program Manager", bg: "bg-purple-900/60", text: "text-purple-400", border: "border-purple-800/50" },
  { name: "Futures First", initials: "FF", sub: "Derivative Trader", bg: "bg-red-900/60", text: "text-red-400", border: "border-red-800/50" },
  { name: "UrbanTrack India", initials: "UT", sub: "Student Entrepreneur", bg: "bg-teal-900/60", text: "text-teal-400", border: "border-teal-800/50" },
];

const PRICING = [
  {
    service: "Research Paper Writing",
    icon: <BookOpen className="h-6 w-6" />,
    price: "₹2,500",
    unit: "per paper",
    fixed: true,
    features: ["Thesis structuring", "Literature review", "Methodology design", "Citations & references", "Abstract & conclusion"],
    cta: "Order Now",
  },
  {
    service: "Startup Consultation",
    icon: <TrendingUp className="h-6 w-6" />,
    price: "Custom",
    unit: "depends on scope",
    fixed: false,
    features: ["Market sizing & TAM/SAM/SOM", "Competitive landscape", "GTM strategy", "Pitch deck research", "Business model evaluation"],
    cta: "Get a Quote",
  },
  {
    service: "Due Diligence",
    icon: <Briefcase className="h-6 w-6" />,
    price: "Custom",
    unit: "depends on scope",
    fixed: false,
    features: ["Financial risk assessment", "Operational review", "Cap table analysis", "M&A pre-diligence", "Startup audit report"],
    cta: "Get a Quote",
  },
  {
    service: "Equity Research",
    icon: <BarChart3 className="h-6 w-6" />,
    price: "Custom",
    unit: "depends on scope",
    fixed: false,
    features: ["DCF & LBO modelling", "Peer comparable analysis", "Bloomberg data integration", "Sector deep-dives", "Investment thesis report"],
    cta: "Get a Quote",
  },
];

export default function Home() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState("All");

  useEffect(() => {
    document.documentElement.classList.add("dark");
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id.replace("#", ""));
    if (element) element.scrollIntoView({ behavior: "smooth" });
  };

  const filters = ["All", "Stock Markets", "Business Analysis", "Research Papers", "Market Analysis", "Business Diligence"];
  const filteredPosts = activeFilter === "All" ? BLOG_POSTS : BLOG_POSTS.filter((p) => p.tag === activeFilter);

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden selection:bg-primary selection:text-primary-foreground">

      {/* Navigation */}
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b ${isScrolled ? "bg-background/90 backdrop-blur-md border-border py-3" : "bg-transparent border-transparent py-5"}`}>
        <div className="container mx-auto px-6 flex items-center justify-between">
          <div className="text-xl font-serif font-bold text-primary tracking-wider">SS.</div>
          <nav className="hidden md:flex items-center gap-6">
            {NAV_LINKS.map((link) => (
              <button key={link.name} onClick={() => scrollTo(link.href)}
                className="text-xs font-medium text-muted-foreground hover:text-primary transition-colors uppercase tracking-widest">
                {link.name}
              </button>
            ))}
            <a href="/stratiq" className="flex items-center gap-1.5 text-xs font-medium border border-primary/40 text-primary px-3 py-1.5 hover:bg-primary hover:text-primary-foreground transition-colors uppercase tracking-widest font-mono">
              <Sparkles className="h-3 w-3" /> StratIQ AI
            </a>
            <Button onClick={() => scrollTo("#contact")} className="rounded-none font-bold uppercase tracking-wider text-xs px-6 h-9">
              Consult
            </Button>
          </nav>
          <button className="md:hidden text-foreground" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </header>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-background/95 backdrop-blur-lg pt-24 px-6 flex flex-col gap-6 md:hidden">
          {NAV_LINKS.map((link) => (
            <button key={link.name} onClick={() => scrollTo(link.href)}
              className="text-2xl font-serif text-left border-b border-border pb-4">
              {link.name}
            </button>
          ))}
          <a href="/stratiq" className="flex items-center gap-2 text-primary text-lg font-mono border-b border-border pb-4">
            <Sparkles className="h-4 w-4" /> StratIQ AI Engine
          </a>
          <Button onClick={() => scrollTo("#contact")} size="lg" className="rounded-none mt-4 w-full">
            Book a Consultation
          </Button>
        </div>
      )}

      {/* ── HERO ── */}
      <section className="relative min-h-screen flex items-center pt-24 pb-16 overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none" />

        <motion.img src={photo1} alt="Shivam Soni"
          className="hidden lg:block absolute bottom-0 right-[6%] h-[85vh] w-auto object-contain object-bottom z-10 pointer-events-none select-none"
          style={{ filter: "drop-shadow(0 0 40px rgba(212,160,23,0.08))" }}
          initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.5 }} />
        <div className="hidden lg:block absolute bottom-0 right-0 w-[45%] h-32 bg-gradient-to-t from-background to-transparent z-20 pointer-events-none" />

        <div className="container mx-auto px-6 relative z-30">
          <div className="max-w-xl lg:max-w-2xl">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
              <div className="flex items-center gap-4 mb-6">
                <div className="h-px w-12 bg-primary" />
                <span className="text-primary font-mono text-sm uppercase tracking-widest">Shivam Soni</span>
              </div>
            </motion.div>

            <motion.h1 className="text-5xl md:text-7xl lg:text-8xl font-serif font-medium leading-[1.05] mb-8"
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }}>
              Data-Precise<br />
              <span className="text-primary italic">Strategic</span> Analysis.
            </motion.h1>

            <motion.p className="text-lg md:text-xl text-muted-foreground font-light max-w-lg mb-8 leading-relaxed"
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }}>
              Business Analyst & Portfolio Manager — MBA BITS Pilani. Turning complex data into decisions that move businesses, startups, and research forward.
            </motion.p>

            <motion.div className="flex flex-wrap gap-3 mb-8"
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.25 }}>
              {["ISRO Recognized", "BITS Pilani MBA", "Bloomberg Terminal", "IIT Hackathon Winner"].map((t) => (
                <span key={t} className="flex items-center gap-1.5 text-xs text-primary/80 bg-primary/10 border border-primary/20 px-3 py-1.5 font-mono uppercase tracking-wider">
                  <CheckCircle className="h-3 w-3" />{t}
                </span>
              ))}
            </motion.div>

            <motion.div className="flex flex-col sm:flex-row gap-4"
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.3 }}>
              <Button size="lg" className="rounded-none h-13 px-8 text-base font-semibold tracking-wide py-4" onClick={() => scrollTo("#contact")}>
                Book Consultation <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
              <a href="/stratiq">
                <Button size="lg" variant="outline" className="rounded-none h-13 px-8 text-base font-semibold tracking-wide py-4 bg-transparent border-primary/40 hover:bg-primary/10 text-primary w-full sm:w-auto">
                  <Sparkles className="mr-2 h-4 w-4" /> Try StratIQ AI
                </Button>
              </a>
            </motion.div>
          </div>
        </div>

        <div className="absolute bottom-8 left-6 flex gap-6 text-xs font-mono text-muted-foreground uppercase tracking-widest z-30">
          <span>MBA BITS Pilani</span><span>•</span><span>Portfolio Manager</span>
        </div>
      </section>

      {/* ── STATS BAR ── */}
      <section className="border-y border-border bg-primary/5 py-10">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {STATS.map((s, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
                <div className="text-3xl md:text-4xl font-serif text-primary font-medium">{s.value}</div>
                <div className="text-xs font-mono text-muted-foreground uppercase tracking-widest mt-1">{s.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── NOTABLE DISTINCTIONS (near top) ── */}
      <section className="py-16 border-b border-border bg-card/20">
        <div className="container mx-auto px-6">
          <div className="flex items-center gap-4 mb-8">
            <div className="h-px w-8 bg-primary" />
            <span className="text-primary font-mono text-xs uppercase tracking-widest">Recognition</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {DISTINCTIONS.map((d, i) => (
              <motion.div key={i} className="flex gap-3 items-start p-4 border border-border hover:border-primary/30 transition-colors bg-background"
                initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.07 }}>
                <Star className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                <div>
                  <span className="font-medium text-sm block">{d.award}</span>
                  <span className="text-muted-foreground text-xs leading-relaxed">{d.body}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SERVICES ── */}
      <section id="services" className="py-28 bg-card/30 border-b border-border">
        <div className="container mx-auto px-6">
          <div className="mb-16 max-w-2xl">
            <div className="flex items-center gap-4 mb-4"><div className="h-px w-8 bg-primary" /><span className="text-primary font-mono text-xs uppercase tracking-widest">What I do</span></div>
            <h2 className="text-3xl md:text-5xl font-serif font-medium mb-4">Core Expertise</h2>
            <p className="text-muted-foreground text-lg">Rigorous analytical work delivered with institutional precision — for founders, researchers, and enterprises that need clarity, not guesswork.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-border">
            {[
              { title: "Business Diligence", desc: "Comprehensive due diligence for businesses, startups, and acquisition targets. Risk identification, financial validation, and strategic assessment.", icon: <Briefcase className="h-7 w-7 text-primary mb-5" />, cta: "Start Diligence" },
              { title: "Equity Research", desc: "Institutional-grade equity research leveraging DCF, LBO, and comparable analysis with Bloomberg Terminal data. Valuations you can stand behind.", icon: <BarChart3 className="h-7 w-7 text-primary mb-5" />, cta: "Get a Report" },
              { title: "Market Analysis", desc: "In-depth market research for enterprises and startups — TAM/SAM/SOM sizing, competitive mapping, and go-to-market opportunity assessment.", icon: <TrendingUp className="h-7 w-7 text-primary mb-5" />, cta: "Explore Markets" },
              { title: "Research Paper Writing", desc: "Expert thesis structuring and drafting for BAMS, MBA, and PhD researchers. From literature review to methodology to citations — publication-ready output.", icon: <GraduationCap className="h-7 w-7 text-primary mb-5" />, cta: "Get Help" },
            ].map((s, i) => (
              <motion.div key={i} className="bg-background p-10 hover:bg-card/40 transition-colors group cursor-default flex flex-col justify-between"
                initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.1 }}>
                <div>
                  {s.icon}
                  <h3 className="text-xl font-serif font-medium mb-3 group-hover:text-primary transition-colors">{s.title}</h3>
                  <p className="text-muted-foreground leading-relaxed text-sm">{s.desc}</p>
                </div>
                <button onClick={() => scrollTo("#contact")}
                  className="mt-6 flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                  {s.cta} <ArrowRight className="h-3 w-3" />
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PRICING ── */}
      <section id="pricing" className="py-28 border-b border-border">
        <div className="container mx-auto px-6">
          <div className="mb-16 text-center max-w-2xl mx-auto">
            <div className="flex items-center justify-center gap-4 mb-4"><div className="h-px w-8 bg-primary" /><span className="text-primary font-mono text-xs uppercase tracking-widest">Transparent Pricing</span><div className="h-px w-8 bg-primary" /></div>
            <h2 className="text-3xl md:text-5xl font-serif font-medium mb-4">Simple, Clear Pricing</h2>
            <p className="text-muted-foreground">Fixed pricing where scope is clear. Custom quotes for projects that need scoping — always discussed upfront, no surprises.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {PRICING.map((plan, i) => (
              <motion.div key={i}
                className={`border flex flex-col ${plan.fixed ? "border-primary/50 bg-primary/5 relative" : "border-border bg-background"}`}
                initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
                {plan.fixed && (
                  <div className="absolute top-0 left-0 right-0 flex justify-center">
                    <span className="bg-primary text-primary-foreground text-xs font-mono uppercase tracking-widest px-4 py-1 -translate-y-1/2">Fixed Rate</span>
                  </div>
                )}
                <div className="p-7 flex-1">
                  <div className="text-primary mb-4 mt-2">{plan.icon}</div>
                  <h3 className="font-serif text-lg font-medium mb-3">{plan.service}</h3>
                  <div className="mb-6">
                    <div className="flex items-baseline gap-1">
                      <span className="text-3xl font-serif font-medium text-primary">{plan.price}</span>
                    </div>
                    <div className="text-xs text-muted-foreground font-mono mt-0.5 uppercase tracking-wider">{plan.unit}</div>
                  </div>
                  <ul className="space-y-2.5">
                    {plan.features.map((f) => (
                      <li key={f} className="flex items-start gap-2 text-sm text-muted-foreground">
                        <ChevronRight className="h-3.5 w-3.5 text-primary shrink-0 mt-0.5" />
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="p-7 pt-0">
                  <Button onClick={() => scrollTo("#contact")} className={`w-full rounded-none h-11 text-xs font-mono uppercase tracking-widest ${plan.fixed ? "" : "bg-transparent border border-border text-foreground hover:bg-primary hover:text-primary-foreground hover:border-primary transition-colors"}`}
                    variant={plan.fixed ? "default" : "outline"}>
                    {plan.cta}
                  </Button>
                </div>
              </motion.div>
            ))}
          </div>

          {/* StratIQ AI upsell */}
          <motion.div className="mt-12 border border-primary/30 bg-primary/5 p-8 flex flex-col md:flex-row items-center justify-between gap-6"
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <div className="flex items-center gap-5">
              <div className="h-12 w-12 border border-primary/30 bg-primary/10 flex items-center justify-center shrink-0">
                <Sparkles className="h-5 w-5 text-primary" />
              </div>
              <div>
                <div className="font-serif text-lg font-medium mb-1">StratIQ — AI Research Engine</div>
                <p className="text-sm text-muted-foreground">Instant AI-powered research across all domains — BAMS, equity, startups, market analysis. One-time access.</p>
              </div>
            </div>
            <div className="flex items-center gap-6 shrink-0">
              <div className="text-center">
                <div className="flex items-center gap-1 text-2xl font-serif text-primary font-medium"><IndianRupee className="h-5 w-5" />500</div>
                <div className="text-xs text-muted-foreground font-mono uppercase tracking-wider">one-time</div>
              </div>
              <a href="/stratiq">
                <Button className="rounded-none px-8 font-mono text-xs uppercase tracking-widest">
                  Access StratIQ <ArrowRight className="ml-2 h-3 w-3" />
                </Button>
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section className="py-24 bg-card/20 border-b border-border">
        <div className="container mx-auto px-6 max-w-5xl">
          <div className="mb-14 text-center">
            <div className="flex items-center justify-center gap-4 mb-4"><div className="h-px w-8 bg-primary" /><span className="text-primary font-mono text-xs uppercase tracking-widest">Process</span><div className="h-px w-8 bg-primary" /></div>
            <h2 className="text-3xl md:text-4xl font-serif font-medium">How We Work Together</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { step: "01", title: "Discovery Call", desc: "We discuss your requirement — thesis, market report, equity note, or diligence — and agree on scope, depth, and deliverable format." },
              { step: "02", title: "Research & Analysis", desc: "Deep-dive into primary and secondary sources, financial models, or academic literature. Every deliverable is data-driven, not templated." },
              { step: "03", title: "Structured Delivery", desc: "You receive a polished, presentation-ready document with executive summary, key findings, and actionable recommendations — on time." },
            ].map((step, i) => (
              <motion.div key={i} className="relative p-8 border border-border hover:border-primary/40 transition-colors bg-background"
                initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.15 }}>
                <div className="text-6xl font-serif text-primary/10 font-bold absolute top-4 right-5 leading-none">{step.step}</div>
                <div className="text-xs font-mono text-primary uppercase tracking-widest mb-4">{step.step}</div>
                <h3 className="text-xl font-serif font-medium mb-3">{step.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── BLOG / INSIGHTS ── */}
      <section id="blog" className="py-28 border-b border-border">
        <div className="container mx-auto px-6">
          <div className="mb-10 flex flex-col md:flex-row justify-between items-end gap-6">
            <div>
              <div className="flex items-center gap-4 mb-4"><div className="h-px w-8 bg-primary" /><span className="text-primary font-mono text-xs uppercase tracking-widest">Published Insights</span></div>
              <h2 className="text-3xl md:text-5xl font-serif font-medium mb-3">Research & Analysis</h2>
              <p className="text-muted-foreground max-w-xl">Deep-dive articles across business, equity markets, academic research, and startup strategy — the same frameworks applied in real engagements.</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2 mb-10">
            {filters.map((f) => (
              <button key={f} onClick={() => setActiveFilter(f)}
                className={`px-4 py-1.5 text-xs font-mono uppercase tracking-wider border transition-colors ${activeFilter === f ? "bg-primary text-primary-foreground border-primary" : "border-border text-muted-foreground hover:border-primary/50 hover:text-foreground"}`}>
                {f}
              </button>
            ))}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredPosts.map((post, i) => (
              <motion.div key={post.title} className="bg-background border border-border p-7 hover:border-primary/40 transition-all group cursor-pointer flex flex-col"
                initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}
                onClick={() => scrollTo("#contact")}>
                <div className="flex items-center justify-between mb-5">
                  <span className="flex items-center gap-2 text-xs font-mono text-primary uppercase tracking-wider bg-primary/10 border border-primary/20 px-2.5 py-1">
                    {post.icon}{post.category}
                  </span>
                  <span className="text-xs text-muted-foreground font-mono">{post.readTime}</span>
                </div>
                <h3 className="text-base font-serif font-medium mb-3 group-hover:text-primary transition-colors leading-snug flex-1">{post.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-5">{post.excerpt}</p>
                <div className="flex items-center justify-between">
                  <span className="text-xs border border-border px-2.5 py-1 font-mono text-muted-foreground">{post.tag}</span>
                  <span className="flex items-center gap-1 text-xs text-primary opacity-0 group-hover:opacity-100 transition-opacity font-mono uppercase tracking-wider">
                    Discuss this <ExternalLink className="h-3 w-3" />
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
          <div className="mt-12 text-center border-t border-border pt-12">
            <p className="text-muted-foreground mb-6 text-sm">Need a custom analysis or research paper on a specific topic?</p>
            <Button variant="outline" size="lg" className="rounded-none h-12 px-10 border-primary/40 text-primary hover:bg-primary hover:text-primary-foreground transition-colors" onClick={() => scrollTo("#contact")}>
              Request a Custom Report
            </Button>
          </div>
        </div>
      </section>

      {/* ── EXPERIENCE TIMELINE — logos, no dates ── */}
      <section id="experience" className="py-28 border-b border-border bg-card/10">
        <div className="container mx-auto px-6 max-w-5xl">
          <div className="mb-16 text-center">
            <div className="flex items-center justify-center gap-4 mb-4"><div className="h-px w-8 bg-primary" /><span className="text-primary font-mono text-xs uppercase tracking-widest">Background</span><div className="h-px w-8 bg-primary" /></div>
            <h2 className="text-3xl md:text-5xl font-serif font-medium">Professional Tenure</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {COMPANIES.map((c, i) => (
              <motion.div key={i}
                className={`${c.bg} border ${c.border} p-6 flex items-center gap-5 hover:scale-[1.02] transition-transform`}
                initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}>
                {/* Logo badge */}
                <div className={`h-14 w-14 shrink-0 rounded-none border ${c.border} flex items-center justify-center font-mono font-bold text-sm leading-tight text-center whitespace-pre-line ${c.text} bg-black/20`}>
                  {c.initials}
                </div>
                <div>
                  <div className="font-serif text-base font-medium text-foreground">{c.name}</div>
                  <div className={`text-xs font-mono mt-1 ${c.text}`}>{c.sub}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CREDENTIALS ── */}
      <section id="credentials" className="py-28 bg-card border-y border-border relative overflow-hidden">
        <motion.img src={photo2} alt=""
          className="hidden xl:block absolute bottom-0 right-0 h-[70vh] w-auto object-contain object-bottom opacity-[0.12] pointer-events-none select-none z-0"
          initial={{ opacity: 0 }} whileInView={{ opacity: 0.12 }} viewport={{ once: true }} transition={{ duration: 1 }} />
        <div className="container mx-auto px-6 relative z-10">
          <div className="mb-14">
            <div className="flex items-center gap-4 mb-4"><div className="h-px w-8 bg-primary" /><span className="text-primary font-mono text-xs uppercase tracking-widest">Qualifications</span></div>
            <h2 className="text-3xl md:text-5xl font-serif font-medium">Academic Credentials</h2>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div>
              <div className="flex items-center gap-3 mb-8">
                <GraduationCap className="text-primary h-5 w-5" />
                <h3 className="text-2xl font-serif font-medium">Academic Pedigree</h3>
              </div>
              <div className="space-y-6">
                <div className="border-l-2 border-primary pl-5">
                  <div className="text-lg font-medium">MBA Business Analytics</div>
                  <div className="text-primary font-mono text-sm mt-0.5">BITS Pilani — Pilani Campus</div>
                </div>
                <div className="border-l-2 border-border pl-5">
                  <div className="text-lg font-medium">M.Sc (Hons.) General Studies</div>
                  <div className="text-muted-foreground font-mono text-sm mt-0.5">BITS Pilani (2017–2021)</div>
                </div>
                <div className="border-l-2 border-border pl-5">
                  <div className="text-lg font-medium">XII & X Science</div>
                  <div className="text-muted-foreground font-mono text-sm mt-0.5">Birla High School</div>
                </div>
              </div>
              <div className="mt-12">
                <h4 className="text-xs font-mono text-muted-foreground uppercase tracking-widest mb-4">Technical Arsenal</h4>
                <div className="flex flex-wrap gap-2">
                  {["Due Diligence", "AI Risk Assessment", "Advanced Excel", "DCF/LBO/MA Modeling", "Bloomberg Terminal", "Equity & Debt Analysis", "Balance Sheet Analysis", "MIS Reporting"].map((skill) => (
                    <span key={skill} className="px-3 py-1.5 border border-border bg-background text-xs font-mono">{skill}</span>
                  ))}
                </div>
              </div>
            </div>
            <div>
              <div className="flex items-center gap-3 mb-8">
                <Award className="text-primary h-5 w-5" />
                <h3 className="text-2xl font-serif font-medium">Why Clients Trust Me</h3>
              </div>
              <div className="space-y-4 text-sm text-muted-foreground leading-relaxed">
                <p>With an MBA from BITS Pilani and hands-on experience across ISRO, Futures First, and MetroRide, my analysis is not academic — it is forged in real capital allocation and high-stakes environments.</p>
                <p>I have led projects that competed against 2000+ teams nationally, been recognized by DRDO and ISRO, and built an equity portfolio from scratch. Every deliverable I produce carries that standard.</p>
                <p className="text-foreground font-medium">You don't get a template. You get thinking.</p>
              </div>
              <div className="mt-8 p-6 border border-primary/20 bg-primary/5">
                <div className="text-xs font-mono text-primary uppercase tracking-widest mb-3">Client Promise</div>
                {["Delivered on time, every time", "Data-backed, not opinion-led", "Confidentiality guaranteed", "One revision included in every project"].map((p) => (
                  <div key={p} className="flex items-center gap-2 text-sm text-muted-foreground py-1.5 border-b border-border/50 last:border-0">
                    <CheckCircle className="h-3.5 w-3.5 text-primary shrink-0" />{p}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── CONTACT ── */}
      <section id="contact" className="py-28">
        <div className="container mx-auto px-6 max-w-5xl">
          <div className="bg-card border border-border p-8 md:p-14 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-48 h-48 bg-primary/5 rounded-bl-full pointer-events-none" />
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 relative z-10">
              <div>
                <div className="flex items-center gap-4 mb-4"><div className="h-px w-8 bg-primary" /><span className="text-primary font-mono text-xs uppercase tracking-widest">Let's Talk</span></div>
                <h2 className="text-4xl font-serif font-medium mb-4">Start a Conversation.</h2>
                <p className="text-muted-foreground mb-8 leading-relaxed">Whether you need a research paper structured, a market study commissioned, an equity deep-dive, or diligence on a deal — reach out. First response within 24 hours.</p>
                <div className="space-y-4 font-mono text-sm">
                  <a href="mailto:1.ssoni1999@gmail.com"
                    className="flex items-center gap-4 hover:text-primary transition-colors group">
                    <div className="h-10 w-10 border border-border flex items-center justify-center group-hover:border-primary transition-colors shrink-0">
                      <Mail className="h-4 w-4" />
                    </div>
                    1.ssoni1999@gmail.com
                  </a>
                  <a href="tel:+917073630877"
                    className="flex items-center gap-4 hover:text-primary transition-colors group">
                    <div className="h-10 w-10 border border-border flex items-center justify-center group-hover:border-primary transition-colors shrink-0">
                      <Phone className="h-4 w-4" />
                    </div>
                    +91 70736 30877
                  </a>
                </div>
              </div>
              <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
                <div className="space-y-1.5">
                  <label className="text-xs font-mono uppercase tracking-widest text-muted-foreground">Full Name</label>
                  <input type="text" className="w-full bg-background border border-border px-4 py-3 focus:outline-none focus:border-primary transition-colors rounded-none text-sm" placeholder="Your Name" />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-mono uppercase tracking-widest text-muted-foreground">Email Address</label>
                  <input type="email" className="w-full bg-background border border-border px-4 py-3 focus:outline-none focus:border-primary transition-colors rounded-none text-sm" placeholder="you@company.com" />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-mono uppercase tracking-widest text-muted-foreground">Service Needed</label>
                  <select className="w-full bg-background border border-border px-4 py-3 focus:outline-none focus:border-primary transition-colors rounded-none text-sm text-muted-foreground">
                    <option value="">Select a service...</option>
                    <option>Research Paper Writing — ₹2,500</option>
                    <option>Startup Consultation — Custom Quote</option>
                    <option>Due Diligence — Custom Quote</option>
                    <option>Equity Research — Custom Quote</option>
                    <option>StratIQ AI Access — ₹500</option>
                  </select>
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-mono uppercase tracking-widest text-muted-foreground">Brief</label>
                  <textarea rows={4} className="w-full bg-background border border-border px-4 py-3 focus:outline-none focus:border-primary transition-colors resize-none rounded-none text-sm" placeholder="Describe your requirement in a few lines..." />
                </div>
                <Button type="submit" className="w-full rounded-none font-bold tracking-wider uppercase text-sm py-4 h-auto">
                  Send Request <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="py-8 border-t border-border bg-card/30">
        <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-mono text-muted-foreground">
          <div>&copy; {new Date().getFullYear()} Shivam Soni. All rights reserved.</div>
          <div className="flex gap-6">
            <a href="/stratiq" className="hover:text-primary transition-colors flex items-center gap-1">
              <Sparkles className="h-3 w-3" /> StratIQ AI
            </a>
            <span>MBA BITS Pilani</span>
            <span>Pilani, India</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

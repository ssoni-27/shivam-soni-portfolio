import { useEffect, useState } from "react";
import { Menu, X, ArrowRight, BarChart3, Briefcase, Award, GraduationCap, ChevronRight, Mail, Phone, BookOpen, TrendingUp, FlaskConical, Building2, ExternalLink, CheckCircle, Star } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import photo1 from "@assets/1000076207-removebg-preview_1777631898285.png";
import photo2 from "@assets/1000079219-removebg-preview_1777631898284.png";

const NAV_LINKS = [
  { name: "Expertise", href: "#services" },
  { name: "Insights", href: "#blog" },
  { name: "Experience", href: "#experience" },
  { name: "Credentials", href: "#credentials" },
  { name: "Contact", href: "#contact" },
];

const BLOG_POSTS = [
  {
    category: "BAMS Research",
    icon: <FlaskConical className="h-4 w-4" />,
    title: "Ayurvedic Pharmacology in Modern Clinical Trials: A Systematic Review Framework",
    excerpt: "How to structure a rigorous BAMS thesis that bridges traditional Ayurvedic principles with evidence-based clinical methodology — from literature review to data validation.",
    tag: "Academic Research",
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

const PROCESS_STEPS = [
  {
    step: "01",
    title: "Discovery Call",
    desc: "We discuss your specific requirement — thesis, market report, equity note, or diligence — and agree on scope, depth, and deliverable format.",
  },
  {
    step: "02",
    title: "Research & Analysis",
    desc: "Deep-dive into primary and secondary sources, financial models, or academic literature. Every deliverable is data-driven, not templated.",
  },
  {
    step: "03",
    title: "Structured Delivery",
    desc: "You receive a polished, presentation-ready document with executive summary, key findings, and actionable recommendations — within the agreed timeline.",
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
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b ${isScrolled ? "bg-background/90 backdrop-blur-md border-border py-3" : "bg-transparent border-transparent py-6"}`}>
        <div className="container mx-auto px-6 flex items-center justify-between">
          <div className="text-xl font-serif font-bold text-primary tracking-wider">SS.</div>
          <nav className="hidden md:flex items-center gap-7">
            {NAV_LINKS.map((link) => (
              <button key={link.name} onClick={() => scrollTo(link.href)}
                className="text-xs font-medium text-muted-foreground hover:text-primary transition-colors uppercase tracking-widest">
                {link.name}
              </button>
            ))}
            <Button onClick={() => scrollTo("#contact")} className="rounded-none font-bold uppercase tracking-wider text-xs px-7">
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
          <Button onClick={() => scrollTo("#contact")} size="lg" className="rounded-none mt-4 w-full">
            Book a Consultation
          </Button>
        </div>
      )}

      {/* ── HERO ── */}
      <section className="relative min-h-screen flex items-center pt-24 pb-16 overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none" />

        {/* Cutout figure */}
        <motion.img
          src={photo1}
          alt="Shivam Soni"
          className="hidden lg:block absolute bottom-0 right-[6%] h-[85vh] w-auto object-contain object-bottom z-10 pointer-events-none select-none"
          style={{ filter: "drop-shadow(0 0 40px rgba(212,160,23,0.08))" }}
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
        />
        {/* Fade figure feet into background */}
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

            <motion.p className="text-lg md:text-xl text-muted-foreground font-light max-w-lg mb-10 leading-relaxed"
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }}>
              Business Analyst & Portfolio Manager — MBA BITS Pilani. Turning complex data into decisions that move businesses, startups, and research forward.
            </motion.p>

            {/* Trust signals */}
            <motion.div className="flex flex-wrap gap-3 mb-10"
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.25 }}>
              {["ISRO Recognized", "BITS Pilani MBA", "Bloomberg Terminal", "IIT Hackathon Winner"].map((t) => (
                <span key={t} className="flex items-center gap-1.5 text-xs text-primary/80 bg-primary/10 border border-primary/20 px-3 py-1.5 font-mono uppercase tracking-wider">
                  <CheckCircle className="h-3 w-3" />{t}
                </span>
              ))}
            </motion.div>

            <motion.div className="flex flex-col sm:flex-row gap-4"
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.3 }}>
              <Button size="lg" className="rounded-none h-14 px-8 text-base font-semibold tracking-wide" onClick={() => scrollTo("#contact")}>
                Book Consultation <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
              <Button size="lg" variant="outline" className="rounded-none h-14 px-8 text-base font-semibold tracking-wide bg-transparent border-primary/30 hover:bg-primary/5 text-foreground hover:text-primary" onClick={() => scrollTo("#blog")}>
                Read Insights
              </Button>
            </motion.div>
          </div>
        </div>

        <div className="absolute bottom-8 left-6 flex gap-6 text-xs font-mono text-muted-foreground uppercase tracking-widest z-30">
          <span>MBA BITS Pilani</span>
          <span>•</span>
          <span>Portfolio Manager</span>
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

      {/* ── HOW IT WORKS ── */}
      <section className="py-28 border-b border-border">
        <div className="container mx-auto px-6 max-w-5xl">
          <div className="mb-16 text-center">
            <div className="flex items-center justify-center gap-4 mb-4"><div className="h-px w-8 bg-primary" /><span className="text-primary font-mono text-xs uppercase tracking-widest">Process</span><div className="h-px w-8 bg-primary" /></div>
            <h2 className="text-3xl md:text-5xl font-serif font-medium">How We Work Together</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {PROCESS_STEPS.map((step, i) => (
              <motion.div key={i} className="relative p-8 border border-border hover:border-primary/40 transition-colors"
                initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.15 }}>
                <div className="text-6xl font-serif text-primary/10 font-bold absolute top-4 right-6 leading-none">{step.step}</div>
                <div className="text-xs font-mono text-primary uppercase tracking-widest mb-4">{step.step}</div>
                <h3 className="text-xl font-serif font-medium mb-3">{step.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{step.desc}</p>
              </motion.div>
            ))}
          </div>
          <div className="mt-12 text-center">
            <Button size="lg" className="rounded-none h-14 px-12 font-semibold tracking-wide" onClick={() => scrollTo("#contact")}>
              Start Your Project <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </div>
      </section>

      {/* ── BLOG / INSIGHTS ── */}
      <section id="blog" className="py-28 bg-card/20 border-b border-border">
        <div className="container mx-auto px-6">
          <div className="mb-10 flex flex-col md:flex-row justify-between items-end gap-6">
            <div>
              <div className="flex items-center gap-4 mb-4"><div className="h-px w-8 bg-primary" /><span className="text-primary font-mono text-xs uppercase tracking-widest">Published Insights</span></div>
              <h2 className="text-3xl md:text-5xl font-serif font-medium mb-3">Research & Analysis</h2>
              <p className="text-muted-foreground max-w-xl">Deep-dive articles across business, equity markets, academic research, and startup strategy — the same frameworks applied in real engagements.</p>
            </div>
          </div>

          {/* Filter Pills */}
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
            <p className="text-muted-foreground mb-6 text-sm">Need a custom analysis or research paper on a topic not covered here?</p>
            <Button variant="outline" size="lg" className="rounded-none h-12 px-10 border-primary/40 text-primary hover:bg-primary hover:text-primary-foreground transition-colors" onClick={() => scrollTo("#contact")}>
              Request a Custom Report
            </Button>
          </div>
        </div>
      </section>

      {/* ── EXPERIENCE TIMELINE ── */}
      <section id="experience" className="py-28 border-b border-border">
        <div className="container mx-auto px-6 max-w-5xl">
          <div className="mb-16 text-center">
            <div className="flex items-center justify-center gap-4 mb-4"><div className="h-px w-8 bg-primary" /><span className="text-primary font-mono text-xs uppercase tracking-widest">Background</span><div className="h-px w-8 bg-primary" /></div>
            <h2 className="text-3xl md:text-5xl font-serif font-medium">Professional Tenure</h2>
          </div>
          <div className="space-y-10">
            {[
              { role: "Portfolio Manager", company: "Digiﬁn Advisors", date: "Aug 2024 – Present" },
              { role: "Program Manager / Founder's Office", company: "MetroRide", date: "May 2023 – Aug 2024" },
              { role: "Team Lead — Quantum Satellite", company: "ISRO, Govt. of India", date: "2022 – 2023" },
              { role: "Program Manager", company: "Classplus / Saarthi", date: "June 2021 – Oct 2022" },
              { role: "Derivative Trader", company: "Futures First", date: "Feb – May 2021" },
              { role: "Student Entrepreneur", company: "UrbanTrack India", date: "July 2018 – Jan 2021" },
            ].map((exp, i) => (
              <motion.div key={i} className="relative pl-8 md:pl-0"
                initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.08 }}>
                <div className="md:grid md:grid-cols-[1fr_20px_1fr] gap-6 items-center">
                  <div className="hidden md:block text-right pr-4">
                    <div className="text-lg font-serif text-primary">{exp.role}</div>
                    <div className="font-mono text-sm text-muted-foreground mt-0.5">{exp.company}</div>
                  </div>
                  <div className="absolute left-0 top-1.5 md:relative md:flex md:justify-center md:items-start md:pt-2">
                    <div className="h-2.5 w-2.5 rounded-full bg-primary ring-2 ring-primary/20 relative z-10" />
                    {i < 5 && <div className="absolute left-[4px] top-3 bottom-[-40px] w-px bg-border md:hidden" />}
                  </div>
                  <div className="pb-8 md:pb-0 pl-0">
                    <div className="md:hidden mb-1">
                      <div className="text-lg font-serif text-primary">{exp.role}</div>
                      <div className="font-mono text-sm text-muted-foreground">{exp.company}</div>
                    </div>
                    <span className="inline-block px-3 py-1 bg-secondary text-secondary-foreground text-xs font-mono uppercase tracking-wider border border-border">
                      {exp.date}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CREDENTIALS & ACHIEVEMENTS ── */}
      <section id="credentials" className="py-28 bg-card border-y border-border relative overflow-hidden">
        {/* B&W cutout ghost — credentials section */}
        <motion.img
          src={photo2}
          alt=""
          className="hidden xl:block absolute bottom-0 right-0 h-[70vh] w-auto object-contain object-bottom opacity-[0.12] pointer-events-none select-none z-0"
          initial={{ opacity: 0 }} whileInView={{ opacity: 0.12 }} viewport={{ once: true }} transition={{ duration: 1 }}
        />
        <div className="container mx-auto px-6 relative z-10">
          <div className="mb-14">
            <div className="flex items-center gap-4 mb-4"><div className="h-px w-8 bg-primary" /><span className="text-primary font-mono text-xs uppercase tracking-widest">Why Trust Me</span></div>
            <h2 className="text-3xl md:text-5xl font-serif font-medium">Credentials & Recognition</h2>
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
                    <span key={skill} className="px-3 py-1.5 border border-border bg-background text-xs font-mono">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
            <div>
              <div className="flex items-center gap-3 mb-8">
                <Award className="text-primary h-5 w-5" />
                <h3 className="text-2xl font-serif font-medium">Notable Distinctions</h3>
              </div>
              <ul className="space-y-5">
                {[
                  { award: "Top 5 Space Race Innovator", body: "DRDO & ISRO — recognized by IAS Ramvataar Meena" },
                  { award: "1st Runner-up", body: "IIT Bombay Smart India Hackathon — Unified Multi-Model Mobility" },
                  { award: "Top 5 Innovations", body: "KPIT Sparkle — 2297+ competing teams nationwide" },
                  { award: "Youngest Student Entrepreneur", body: "BITS Pilani Roll of Honor" },
                  { award: "1st Runner-up", body: "Michelin Mobility Innovation Challenge — Top 2 of 2000+ teams, INR 75,000 prize" },
                  { award: "Selected Finalist", body: "Rajiv Gandhi Startup Conclave — pitched to CM Ashok Gehlot" },
                ].map((a, i) => (
                  <motion.li key={i} className="flex gap-3 items-start"
                    initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}>
                    <Star className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                    <div>
                      <span className="font-medium text-sm">{a.award}</span>
                      <span className="text-muted-foreground text-sm"> — {a.body}</span>
                    </div>
                  </motion.li>
                ))}
              </ul>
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
                  <a href="mailto:1.ssoni1999@gmail.com" data-testid="link-email"
                    className="flex items-center gap-4 hover:text-primary transition-colors group">
                    <div className="h-10 w-10 border border-border flex items-center justify-center group-hover:border-primary transition-colors shrink-0">
                      <Mail className="h-4 w-4" />
                    </div>
                    1.ssoni1999@gmail.com
                  </a>
                  <a href="tel:+917073630877" data-testid="link-phone"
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
                  <input type="text" data-testid="input-name"
                    className="w-full bg-background border border-border px-4 py-3 focus:outline-none focus:border-primary transition-colors rounded-none text-sm"
                    placeholder="Your Name" />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-mono uppercase tracking-widest text-muted-foreground">Email Address</label>
                  <input type="email" data-testid="input-email"
                    className="w-full bg-background border border-border px-4 py-3 focus:outline-none focus:border-primary transition-colors rounded-none text-sm"
                    placeholder="you@company.com" />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-mono uppercase tracking-widest text-muted-foreground">Service Needed</label>
                  <select data-testid="select-service"
                    className="w-full bg-background border border-border px-4 py-3 focus:outline-none focus:border-primary transition-colors rounded-none text-sm text-muted-foreground">
                    <option value="">Select a service...</option>
                    <option>Research Paper Writing</option>
                    <option>Market Research & Analysis</option>
                    <option>Equity Research</option>
                    <option>Business Diligence</option>
                    <option>Other</option>
                  </select>
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-mono uppercase tracking-widest text-muted-foreground">Brief</label>
                  <textarea rows={4} data-testid="input-message"
                    className="w-full bg-background border border-border px-4 py-3 focus:outline-none focus:border-primary transition-colors resize-none rounded-none text-sm"
                    placeholder="Describe your requirement in a few lines..." />
                </div>
                <Button type="submit" data-testid="button-submit" className="w-full rounded-none h-13 font-bold tracking-wider uppercase text-sm py-4">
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
            <span>MBA BITS Pilani</span>
            <span>Pilani, India</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

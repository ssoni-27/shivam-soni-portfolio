import { useEffect } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, GraduationCap, CheckCircle, BookOpen, FileText, Edit3, Clock, Star, ChevronRight, Layers, Search, Award } from "lucide-react";
import { Button } from "@/components/ui/button";

const METHODOLOGY = [
  {
    step: "01",
    title: "Topic Refinement & Research Gap Identification",
    duration: "Day 1–2",
    desc: "A strong paper starts with a well-defined research question. We work together to narrow your topic to something specific, achievable, and — critically — original. We map existing literature to identify the exact gap your paper will fill.",
    bullets: ["Research question sharpening", "Literature gap identification", "Scope and feasibility assessment", "Preliminary keyword & database search"],
  },
  {
    step: "02",
    title: "Literature Review & Citation Architecture",
    duration: "Day 2–5",
    desc: "We conduct a systematic review of existing research, organising sources thematically to build the theoretical framework your paper sits within. Every citation is cross-checked, formatted correctly, and placed with intention — not padding.",
    bullets: ["Systematic literature search (PubMed, Scopus, WoS)", "Thematic synthesis of 30–80 sources", "Citation management (APA/AMA/Vancouver/MLA)", "Theoretical framework development"],
  },
  {
    step: "03",
    title: "Methodology Design",
    duration: "Day 4–6",
    desc: "The methodology chapter is where most papers succeed or fail. We design a research approach that is rigorous, appropriate to your question, and defensible under reviewer scrutiny — whether qualitative, quantitative, or mixed methods.",
    bullets: ["Research design selection (qual/quant/mixed)", "Sampling & data collection plan", "Statistical approach selection", "Ethical consideration documentation"],
  },
  {
    step: "04",
    title: "Drafting: Results, Discussion & Conclusion",
    duration: "Day 5–8",
    desc: "We structure the body of the paper with precision — presenting results objectively, interpreting them in context of the literature, and drawing a conclusion that flows logically from everything that precedes it. No filler. No repetition.",
    bullets: ["Results presentation & tables", "Discussion anchored to literature", "Limitations & future scope", "Conclusion with clear contribution statement"],
  },
  {
    step: "05",
    title: "Abstract, Revision & Submission Polish",
    duration: "Day 8–10",
    desc: "The abstract is written last — once the entire paper is clear. We then do a full review pass for flow, language, formatting, and journal-specific compliance before handing you a submission-ready manuscript.",
    bullets: ["Structured abstract (250 words)", "Journal/university formatting compliance", "Plagiarism check & paraphrase review", "Final proofreading pass"],
  },
];

const DELIVERABLES = [
  { icon: <FileText className="h-5 w-5" />, title: "Full Manuscript", desc: "Complete, publication-ready paper structured to your journal or university guidelines." },
  { icon: <Search className="h-5 w-5" />, title: "Literature Review", desc: "Thematically organised review of 30–80 sources with gap analysis and theoretical framework." },
  { icon: <Layers className="h-5 w-5" />, title: "Methodology Chapter", desc: "Fully justified research design — defensible at viva or peer review." },
  { icon: <Edit3 className="h-5 w-5" />, title: "Structured Abstract", desc: "250-word abstract following background/objective/method/results/conclusion structure." },
  { icon: <BookOpen className="h-5 w-5" />, title: "References List", desc: "Correctly formatted reference list in your required citation style — verified, not auto-generated." },
  { icon: <Award className="h-5 w-5" />, title: "One Revision Pass", desc: "One complete revision cycle after your feedback — included in every engagement." },
];

const DOMAINS = [
  { label: "BAMS / Ayurvedic Research", desc: "Clinical studies, Panchakarma trials, herbal pharmacology, integrative medicine" },
  { label: "MBA Dissertations", desc: "Strategy, finance, marketing, analytics — BITS Pilani format specialist" },
  { label: "Public Health & Epidemiology", desc: "Population studies, health systems, disease burden analysis" },
  { label: "Management & Business", desc: "Organisational behaviour, supply chain, digital transformation, HRM" },
  { label: "Finance & Economics", desc: "Capital markets, behavioural finance, banking regulation, development economics" },
  { label: "Social Sciences", desc: "Sociology, psychology, education research, policy analysis" },
];

export default function ResearchPaper() {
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
        <span className="text-xs font-mono text-muted-foreground uppercase tracking-widest">Research Paper Writing</span>
        <div className="ml-auto">
          <a href="#engage"><Button className="rounded-none h-9 px-6 text-xs font-mono uppercase tracking-widest">Get Started — ₹2,500</Button></a>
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
                <GraduationCap className="h-8 w-8 text-primary" />
              </div>
              <div>
                <h1 className="text-4xl md:text-6xl font-serif font-medium mb-4 leading-tight">Research Paper<br /><span className="text-primary italic">Writing</span></h1>
                <p className="text-xl text-muted-foreground max-w-2xl leading-relaxed font-light">
                  A research paper is how the academic world judges your thinking. Whether it's a BAMS thesis, an MBA dissertation, or a journal submission — it needs to be rigorous, original, and professionally structured.
                </p>
              </div>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-12">
              {[
                { stat: "₹2,500", label: "Fixed price per paper" },
                { stat: "10 days", label: "Typical turnaround" },
                { stat: "Q1–Q4", label: "Journal-level quality" },
                { stat: "1 revision", label: "Included free" },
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
              <div className="flex items-center gap-3 mb-4"><div className="h-px w-8 bg-primary" /><span className="text-primary font-mono text-xs uppercase tracking-widest">The Challenge</span></div>
              <h2 className="text-3xl md:text-4xl font-serif font-medium mb-6">Research writing is a craft. Most researchers are trained in their field — not in how to write about it.</h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>A BAMS final-year student understands Ayurvedic medicine deeply. An MBA graduate understands their industry. A PhD candidate has spent years on their research. The problem isn't knowledge — it's translating that knowledge into the precise, structured format that reviewers and examiners expect.</p>
                <p className="text-foreground font-medium">I bridge that gap. I bring your ideas, your data, and your domain expertise — and structure it into a paper that reads with authority.</p>
                <p>Every paper I help write is original, cited correctly, formatted to the required standard, and written in your voice — not a generic academic tone that sounds like everyone else's paper.</p>
              </div>
            </div>
            <div className="space-y-4">
              <div className="border border-border bg-background p-6">
                <div className="text-xs font-mono text-primary uppercase tracking-widest mb-4">Domains I Cover</div>
                <div className="space-y-3">
                  {DOMAINS.map((d, i) => (
                    <div key={i} className="flex gap-3">
                      <ChevronRight className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                      <div>
                        <div className="text-sm font-medium">{d.label}</div>
                        <div className="text-xs text-muted-foreground">{d.desc}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Methodology */}
      <section className="py-20 border-b border-border">
        <div className="container mx-auto px-6 max-w-5xl">
          <div className="mb-14">
            <div className="flex items-center gap-3 mb-4"><div className="h-px w-8 bg-primary" /><span className="text-primary font-mono text-xs uppercase tracking-widest">The Process</span></div>
            <h2 className="text-3xl md:text-4xl font-serif font-medium mb-3">From a blank page to a submission-ready manuscript.</h2>
            <p className="text-muted-foreground max-w-2xl">A structured 10-day process that covers every section of your paper — with your input at every stage.</p>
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
            <h2 className="text-3xl font-serif font-medium">A Complete, Publication-Ready Paper</h2>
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
              <h2 className="text-3xl font-serif font-medium mb-6">A researcher who understands both the science and the structure.</h2>
              <div className="space-y-4 text-sm text-muted-foreground leading-relaxed">
                <p>As an MBA from BITS Pilani with an M.Sc background, I've written research at the intersection of quantitative analytics, business strategy, and applied science. I know what examiners look for — because I've been trained by the same standards.</p>
                <p>My BAMS research specialisation comes from working closely with medical researchers navigating the challenge of integrating traditional Ayurvedic frameworks with evidence-based methodology requirements. That niche is something very few writers can credibly serve.</p>
                <p className="text-foreground font-medium border-l-2 border-primary pl-4">The Youngest Student Entrepreneur at BITS Pilani. Recognised by ISRO. Selected for Rajiv Gandhi Startup Conclave. I know what rigorous output looks like.</p>
              </div>
            </div>
            <div className="space-y-4">
              {[
                { icon: <Star className="h-4 w-4 text-primary" />, title: "BAMS-specialist capability", desc: "One of very few writers who can handle Ayurvedic research with the technical depth it requires." },
                { icon: <BookOpen className="h-4 w-4 text-primary" />, title: "All citation styles", desc: "APA, AMA, Vancouver, MLA, Chicago — correctly applied and verified, not auto-formatted." },
                { icon: <CheckCircle className="h-4 w-4 text-primary" />, title: "Written in your voice", desc: "I adapt my writing to your academic level, field conventions, and existing style — not one-size-fits-all." },
                { icon: <Award className="h-4 w-4 text-primary" />, title: "Fixed ₹2,500 per paper", desc: "No ambiguity. Full paper, one revision, delivery in 10 days — for a clear, flat fee." },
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
            <div className="text-xs font-mono text-primary uppercase tracking-widest mb-4">₹2,500 · Fixed · 10 Days</div>
            <h2 className="text-3xl md:text-5xl font-serif font-medium mb-6">Your ideas deserve a paper that does them justice.</h2>
            <p className="text-muted-foreground mb-10 text-lg leading-relaxed">Share your topic, your field, and your deadline. I'll confirm scope and get started — delivering a paper you're proud to submit.</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="/#contact">
                <Button size="lg" className="rounded-none px-10 h-14 text-base font-semibold tracking-wide">
                  Order My Paper — ₹2,500 <ArrowRight className="ml-2 h-5 w-5" />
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

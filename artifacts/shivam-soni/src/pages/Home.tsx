import { useEffect, useState } from "react";
import { Menu, X, ArrowRight, BarChart3, Briefcase, Award, GraduationCap, ChevronRight, Mail, Phone, BookOpen, TrendingUp, FlaskConical, Building2, ExternalLink, CheckCircle, Star, Sparkles, IndianRupee, Loader2, Globe, Cpu, Zap, Truck, ShoppingBag, Package, Utensils, Settings, Leaf, HardHat, Landmark, Ship, Radio, Plane, Stethoscope } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import photo1 from "@assets/1000076207-removebg-preview_1777631898285.png";
import photo2 from "@assets/1000079219-removebg-preview_1777631898284.png";

const NAV_LINKS = [
  { name: "Expertise", href: "#services" },
  { name: "Pricing", href: "#pricing" },
  { name: "Reports", href: "#reports" },
  { name: "Insights", href: "#blog" },
  { name: "Experience", href: "#experience" },
  { name: "Contact", href: "#contact" },
];

// ── bussinessinsights.com industry report categories ──────────────────────
const INDUSTRIES = [
  { name: "Healthcare", id: 1, slug: "Healthcare", icon: <Stethoscope className="h-5 w-5" />, color: "from-emerald-500/20", reports: ["Global Biosimilars Treatment Market 2020–2035", "Global Digital Biomarkers Market 2020–2035", "Global Residual DNA Testing Market 2020–2035"] },
  { name: "Chemical & Material", id: 2, slug: "Chemical-&-Material", icon: <FlaskConical className="h-5 w-5" />, color: "from-yellow-500/20", reports: ["Advanced Materials Market Size & Forecast 2025", "Specialty Chemicals Global Report 2020–2035", "Polymer Composites Industry Analysis 2025"] },
  { name: "Information & Technology", id: 3, slug: "Information-&-Technology", icon: <Cpu className="h-5 w-5" />, color: "from-blue-500/20", reports: ["Global IoT for Fisheries & Aquaculture Market", "Global Location-Based Services (LBS) Market", "Global Geomarketing Market 2020–2035"] },
  { name: "Semiconductor & Electronics", id: 4, slug: "Semiconductor-&-Electronics", icon: <Zap className="h-5 w-5" />, color: "from-violet-500/20", reports: ["Power Semiconductor Market Forecast 2020–2035", "Global PCB Manufacturing Market Analysis", "Wearable Electronics Market 2020–2035"] },
  { name: "Automotive & Transportation", id: 5, slug: "Automotive-&-Transportation", icon: <Truck className="h-5 w-5" />, color: "from-orange-500/20", reports: ["Electric Vehicle (EV) Global Market 2020–2035", "Autonomous Vehicles Market Size & Outlook", "Connected Car Technology Market 2025"] },
  { name: "Consumer Goods", id: 6, slug: "Consumers-Goods", icon: <ShoppingBag className="h-5 w-5" />, color: "from-pink-500/20", reports: ["D2C Consumer Goods India Market Analysis", "Luxury Goods Global Forecast 2020–2035", "E-Commerce Consumer Behaviour Report 2025"] },
  { name: "Packaging", id: 7, slug: "Packaging", icon: <Package className="h-5 w-5" />, color: "from-amber-500/20", reports: ["Sustainable Packaging Market 2020–2035", "Smart Packaging Technology Global Report", "Flexible Packaging Industry Analysis 2025"] },
  { name: "Food & Beverages", id: 8, slug: "Food-and-Beverages", icon: <Utensils className="h-5 w-5" />, color: "from-red-500/20", reports: ["Functional Foods & Nutraceuticals Market 2025", "Plant-Based Food Market Global Forecast", "Beverage Innovation Market Report 2020–2035"] },
  { name: "Machinery & Equipment", id: 9, slug: "Machinery-and-Equipments", icon: <Settings className="h-5 w-5" />, color: "from-slate-500/20", reports: ["Industrial Automation Market 2020–2035", "Agricultural Machinery Global Forecast", "Robotics & Smart Manufacturing Report 2025"] },
  { name: "Agriculture", id: 10, slug: "Agriculture", icon: <Leaf className="h-5 w-5" />, color: "from-green-500/20", reports: ["Precision Agriculture Market 2020–2035", "AgriTech Global Investment & Market Report", "Crop Protection Chemicals Industry Analysis"] },
  { name: "Construction", id: 11, slug: "Construction", icon: <HardHat className="h-5 w-5" />, color: "from-stone-500/20", reports: ["Green Building Materials Market 2020–2035", "Global Infrastructure Investment Forecast", "Smart Construction Technology Report 2025"] },
  { name: "BFSI", id: 12, slug: "BFSI", icon: <Landmark className="h-5 w-5" />, color: "from-indigo-500/20", reports: ["Fintech Global Market Forecast 2020–2035", "InsurTech Industry Analysis & Forecast", "Open Banking Market Opportunities 2025"] },
  { name: "Logistics", id: 13, slug: "Logistics", icon: <Ship className="h-5 w-5" />, color: "from-cyan-500/20", reports: ["Cold Chain Logistics Market 2020–2035", "Last-Mile Delivery Technology Forecast", "Global Supply Chain Analytics Report 2025"] },
  { name: "Energy & Power", id: 14, slug: "Energy-&-Power", icon: <Zap className="h-5 w-5" />, color: "from-teal-500/20", reports: ["Renewable Energy Market Global Forecast", "Battery Storage Technology Market 2020–2035", "Smart Grid Industry Analysis & Outlook 2025"] },
  { name: "Medical Devices", id: 15, slug: "Medical-Devices", icon: <Globe className="h-5 w-5" />, color: "from-rose-500/20", reports: ["Diagnostic Imaging Devices Market 2020–2035", "Surgical Robotics Global Market Forecast", "Point-of-Care Diagnostics Report 2025"] },
  { name: "Telecommunication", id: 16, slug: "Telecommunication", icon: <Radio className="h-5 w-5" />, color: "from-sky-500/20", reports: ["5G Infrastructure Market 2020–2035 Forecast", "Satellite Communication Global Report", "Telecom Tower Industry Analysis 2025"] },
  { name: "Aerospace & Defence", id: 18, slug: "Aerospace-&-Defence", icon: <Plane className="h-5 w-5" />, color: "from-gray-500/20", reports: ["Defence Electronics Market 2020–2035", "Commercial Aviation Fleet Forecast 2025", "Space Exploration Technology Market Report"] },
];

// ── 10 posts per category ──────────────────────────────────────────────────
const BLOG_POSTS = [
  // BAMS Research
  { category: "BAMS Research", icon: <FlaskConical className="h-4 w-4" />, tag: "Research Papers", readTime: "8 min", title: "Ayurvedic Pharmacology in Modern Clinical Trials: A Systematic Review Framework", excerpt: "How to structure a BAMS thesis bridging traditional Ayurvedic principles with evidence-based clinical methodology — from literature review to data validation." },
  { category: "BAMS Research", icon: <FlaskConical className="h-4 w-4" />, tag: "Research Papers", readTime: "7 min", title: "Panchakarma Efficacy in Chronic Fatigue Syndrome: Research Design Guidelines", excerpt: "A step-by-step research design for studying Panchakarma in chronic fatigue — covering participant selection, intervention protocols, and outcome measures." },
  { category: "BAMS Research", icon: <FlaskConical className="h-4 w-4" />, tag: "Research Papers", readTime: "9 min", title: "Nadi Pariksha & Heart Rate Variability: Bridging Traditional Diagnostics with Biomarkers", excerpt: "Exploring how Nadi Pariksha pulse diagnosis correlates with modern HRV metrics — a research framework for integrative medicine scholars." },
  { category: "BAMS Research", icon: <FlaskConical className="h-4 w-4" />, tag: "Research Papers", readTime: "6 min", title: "Anti-Diabetic Properties of Bitter Melon (Karela) in Type-2 Diabetes: Meta-Analysis Approach", excerpt: "A methodology guide for conducting a systematic meta-analysis on Karela's efficacy — selecting studies, synthesizing data, and avoiding publication bias." },
  { category: "BAMS Research", icon: <FlaskConical className="h-4 w-4" />, tag: "Research Papers", readTime: "10 min", title: "Hepatoprotective Effects of Kutki (Picrorhiza kurroa): Structuring a Clinical Study", excerpt: "From trial registration to statistical power — how to design a rigorous clinical study on hepatoprotective Ayurvedic herbs." },
  { category: "BAMS Research", icon: <FlaskConical className="h-4 w-4" />, tag: "Research Papers", readTime: "8 min", title: "Rasayana Therapy for Cognitive Decline: Research Methodology for Memory Enhancement Studies", excerpt: "How to frame and conduct clinical research on Rasayana treatments targeting age-related memory loss — ethical considerations and outcome tools." },
  { category: "BAMS Research", icon: <FlaskConical className="h-4 w-4" />, tag: "Research Papers", readTime: "5 min", title: "Writing a BAMS Dissertation: From Topic Selection to Ethical Clearance", excerpt: "A practical roadmap for final-year BAMS students — selecting a viable topic, writing your synopsis, and navigating institutional review boards." },
  { category: "BAMS Research", icon: <FlaskConical className="h-4 w-4" />, tag: "Research Papers", readTime: "9 min", title: "Integrated Medicine Approach to PCOS: Literature Review Framework", excerpt: "How to structure a comprehensive literature review on polycystic ovarian syndrome combining Ayurvedic and allopathic research perspectives." },
  { category: "BAMS Research", icon: <FlaskConical className="h-4 w-4" />, tag: "Research Papers", readTime: "7 min", title: "Triphala's Role in Gut Microbiome Modulation: Designing Your Research Protocol", excerpt: "A structured protocol for studying Triphala's impact on gut flora using 16S rRNA sequencing and patient-reported outcome measures." },
  { category: "BAMS Research", icon: <FlaskConical className="h-4 w-4" />, tag: "Research Papers", readTime: "6 min", title: "How to Build a Strong Abstract for Your BAMS Final Year Project", excerpt: "The anatomy of a compelling research abstract — background, objective, method, results, and conclusion — with examples from published BAMS papers." },

  // Startup Strategy
  { category: "Startup Strategy", icon: <TrendingUp className="h-4 w-4" />, tag: "Business Analysis", readTime: "6 min", title: "Pre-Seed Market Sizing: Why Most Founders Get TAM/SAM/SOM Wrong", excerpt: "A structured approach to defensible market sizing for early-stage startups, with frameworks used in real investor decks that closed funding rounds." },
  { category: "Startup Strategy", icon: <TrendingUp className="h-4 w-4" />, tag: "Business Analysis", readTime: "8 min", title: "Building a Defensible Competitive Moat: Frameworks for Early-Stage Startups", excerpt: "Porter's five forces isn't enough. Here are six concrete moat-building strategies applicable to Indian B2B and D2C startups in 2024." },
  { category: "Startup Strategy", icon: <TrendingUp className="h-4 w-4" />, tag: "Business Analysis", readTime: "7 min", title: "How to Structure a Pitch Deck That VCs Actually Read", excerpt: "Slide-by-slide breakdown of what institutional investors look for — and the three slides where most Indian founders lose their audience." },
  { category: "Startup Strategy", icon: <TrendingUp className="h-4 w-4" />, tag: "Business Analysis", readTime: "9 min", title: "Unit Economics 101: The Metrics That Determine Startup Fundability", excerpt: "CAC, LTV, payback period, and gross margin — how to calculate them correctly, what benchmarks matter by sector, and how VCs use them to screen deals." },
  { category: "Startup Strategy", icon: <TrendingUp className="h-4 w-4" />, tag: "Business Analysis", readTime: "7 min", title: "Identifying PMF: Signals That Tell You Product-Market Fit Is Real", excerpt: "Beyond the 40% Sean Ellis test — six quantitative and qualitative signals that confirm genuine product-market fit in B2B and consumer startups." },
  { category: "Startup Strategy", icon: <TrendingUp className="h-4 w-4" />, tag: "Business Analysis", readTime: "10 min", title: "GTM Strategy for B2B SaaS in India: Channels, Pricing, and First 50 Customers", excerpt: "A playbook for Indian B2B SaaS founders — outbound vs inbound channels, pricing models that work for SMB vs enterprise, and reference customer strategy." },
  { category: "Startup Strategy", icon: <TrendingUp className="h-4 w-4" />, tag: "Business Analysis", readTime: "8 min", title: "Startup Valuation Methods for Pre-Revenue Companies", excerpt: "Scorecard method, Berkus method, VC method — which valuation approach to use at which stage, with worked examples for Indian seed-stage startups." },
  { category: "Startup Strategy", icon: <TrendingUp className="h-4 w-4" />, tag: "Business Analysis", readTime: "6 min", title: "How to Do a Competitive Analysis in 72 Hours with Free Tools", excerpt: "A repeatable framework using Google Trends, SimilarWeb, LinkedIn, and App Store reviews to map your competitive landscape without paying for expensive databases." },
  { category: "Startup Strategy", icon: <TrendingUp className="h-4 w-4" />, tag: "Business Analysis", readTime: "7 min", title: "Why Your Business Model Canvas Is Wrong (and How to Fix It)", excerpt: "The most common mistakes founders make filling in a BMC — and a revised framework that forces you to stress-test assumptions before committing resources." },
  { category: "Startup Strategy", icon: <TrendingUp className="h-4 w-4" />, tag: "Business Analysis", readTime: "5 min", title: "Founder-Market Fit: The Most Overlooked Factor in Early-Stage Investing", excerpt: "Why investors care as much about who is building as what they're building — and how founders can demonstrate unfair advantage in their domain." },

  // Equity Research
  { category: "Equity Research", icon: <BarChart3 className="h-4 w-4" />, tag: "Stock Markets", readTime: "10 min", title: "DCF vs. Relative Valuation: When to Use Each and Why It Matters", excerpt: "An institutional perspective on choosing the right equity valuation model — FCF assumptions, terminal value sensitivities, and peer multiple selection." },
  { category: "Equity Research", icon: <BarChart3 className="h-4 w-4" />, tag: "Stock Markets", readTime: "12 min", title: "How to Build a 3-Statement Financial Model from Scratch", excerpt: "Income statement → balance sheet → cash flow statement: the interconnections, assumptions, and checks that make a model analyst-grade." },
  { category: "Equity Research", icon: <BarChart3 className="h-4 w-4" />, tag: "Stock Markets", readTime: "9 min", title: "Terminal Value: The Most Misunderstood Concept in DCF Analysis", excerpt: "Gordon Growth vs Exit Multiple — how terminal value can account for 60-80% of your DCF result and why that makes your assumptions critical." },
  { category: "Equity Research", icon: <BarChart3 className="h-4 w-4" />, tag: "Stock Markets", readTime: "8 min", title: "Reading Annual Reports Like an Analyst: What to Look For", excerpt: "Beyond the financials — how to decode the MD&A, auditor notes, related-party transactions, and contingent liabilities to find what management doesn't highlight." },
  { category: "Equity Research", icon: <BarChart3 className="h-4 w-4" />, tag: "Stock Markets", readTime: "7 min", title: "EBITDA vs Free Cash Flow: Which Metric Tells the True Story?", excerpt: "Why EBITDA can be manipulated and how free cash flow margin is a more reliable measure of business quality — with Indian listed company examples." },
  { category: "Equity Research", icon: <BarChart3 className="h-4 w-4" />, tag: "Stock Markets", readTime: "11 min", title: "How to Write a Sector-Specific Equity Research Report", excerpt: "FMCG, banking, IT, pharma — how the right metrics, comparable companies, and narrative framing change completely depending on the sector you cover." },
  { category: "Equity Research", icon: <BarChart3 className="h-4 w-4" />, tag: "Stock Markets", readTime: "9 min", title: "Identifying Compounders: Quality Screening Frameworks for Long-Term Investors", excerpt: "ROCE > Cost of Capital, low capex intensity, pricing power — the six quantitative screens that consistently surface long-term wealth creators in NSE/BSE." },
  { category: "Equity Research", icon: <BarChart3 className="h-4 w-4" />, tag: "Stock Markets", readTime: "6 min", title: "Reading Between the Lines: Red Flags in Quarterly Earnings Calls", excerpt: "Language patterns, selective disclosure, and management body language on calls — how sell-side analysts detect deteriorating business quality before the market does." },
  { category: "Equity Research", icon: <BarChart3 className="h-4 w-4" />, tag: "Stock Markets", readTime: "8 min", title: "Bloomberg Terminal for Beginners: Essential Functions for Equity Analysts", excerpt: "WACC, peer comps, earnings estimates, and screeners — the 12 Bloomberg functions every junior equity analyst should master in their first 30 days." },
  { category: "Equity Research", icon: <BarChart3 className="h-4 w-4" />, tag: "Stock Markets", readTime: "7 min", title: "Margin of Safety in Value Investing: A Practical Calculation Guide", excerpt: "Ben Graham's margin of safety in the Indian context — how to apply it across cyclicals, defensives, and growth stocks with different valuation approaches." },

  // Due Diligence
  { category: "Due Diligence", icon: <Briefcase className="h-4 w-4" />, tag: "Business Diligence", readTime: "7 min", title: "Red Flags in Startup Financials: A Diligence Checklist for Angel Investors", excerpt: "Revenue recognition anomalies to cap table landmines — 12 financial and operational warning signs that derail acquisitions and early-stage investments." },
  { category: "Due Diligence", icon: <Briefcase className="h-4 w-4" />, tag: "Business Diligence", readTime: "9 min", title: "How to Structure a Due Diligence Report for an Early-Stage Investment", excerpt: "The anatomy of a professional DD report — executive summary, financial analysis, team assessment, market validation, and risk matrix with mitigation." },
  { category: "Due Diligence", icon: <Briefcase className="h-4 w-4" />, tag: "Business Diligence", readTime: "8 min", title: "Revenue Quality Assessment: Separating Sustainable Growth from Cosmetic Revenue", excerpt: "One-time vs recurring, concentration vs diversified, contracted vs at-risk — the framework for assessing whether reported revenue is real and durable." },
  { category: "Due Diligence", icon: <Briefcase className="h-4 w-4" />, tag: "Business Diligence", readTime: "6 min", title: "Cap Table Analysis: What Every Investor Should Check Before Writing a Cheque", excerpt: "Equity waterfalls, anti-dilution provisions, ESOP overhang, and preference stacks — how to read a cap table and model exit scenarios before investing." },
  { category: "Due Diligence", icon: <Briefcase className="h-4 w-4" />, tag: "Business Diligence", readTime: "10 min", title: "Operational Due Diligence: Beyond the Balance Sheet", excerpt: "People, processes, technology, and culture — the non-financial dimensions of DD that predict whether an acquisition or investment will actually perform." },
  { category: "Due Diligence", icon: <Briefcase className="h-4 w-4" />, tag: "Business Diligence", readTime: "7 min", title: "Customer Concentration Risk: When One Client Is Too Many", excerpt: "How to assess customer dependency in target companies — industry thresholds, contract analysis, and replacement cost of key accounts." },
  { category: "Due Diligence", icon: <Briefcase className="h-4 w-4" />, tag: "Business Diligence", readTime: "8 min", title: "Auditing Founder Claims: Verifying Traction, Metrics, and Competitive Positioning", excerpt: "MoM growth, NPS scores, market share claims — practical techniques for independently verifying the numbers founders put in their data rooms." },
  { category: "Due Diligence", icon: <Briefcase className="h-4 w-4" />, tag: "Business Diligence", readTime: "9 min", title: "Legal & Compliance Diligence for Indian Startups: A Practical Checklist", excerpt: "SEBI regulations, company law compliance, IP ownership, employment agreements — the legal documents every investor must review before closing." },
  { category: "Due Diligence", icon: <Briefcase className="h-4 w-4" />, tag: "Business Diligence", readTime: "6 min", title: "M&A Pre-Diligence Framework: 5 Questions Before Signing the NDA", excerpt: "Strategic fit, integration complexity, valuation range, deal breakers, and timeline — the five questions that determine whether to proceed with diligence at all." },
  { category: "Due Diligence", icon: <Briefcase className="h-4 w-4" />, tag: "Business Diligence", readTime: "8 min", title: "Post-Acquisition Integration Risk: Diligence You Do Before Closing", excerpt: "Culture clash, system incompatibility, talent retention, and customer churn — how to model integration risk and price it into your offer." },

  // Academic Writing
  { category: "Academic Writing", icon: <BookOpen className="h-4 w-4" />, tag: "Research Papers", readTime: "9 min", title: "Writing a Literature Review That Reviewers Actually Respect", excerpt: "How to identify gaps, cite efficiently, avoid common structuring pitfalls, and frame your contribution with precision that impresses peer reviewers." },
  { category: "Academic Writing", icon: <BookOpen className="h-4 w-4" />, tag: "Research Papers", readTime: "8 min", title: "How to Structure Your Research Methodology Chapter (With Examples)", excerpt: "Qualitative vs quantitative, primary vs secondary, deductive vs inductive — the methodology choices and how to justify them in your thesis." },
  { category: "Academic Writing", icon: <BookOpen className="h-4 w-4" />, tag: "Research Papers", readTime: "5 min", title: "The Abstract Formula: Write Your Paper's Most Important 250 Words", excerpt: "Background, objective, method, results, conclusion — the five-sentence structure used by papers published in Nature, Lancet, and top management journals." },
  { category: "Academic Writing", icon: <BookOpen className="h-4 w-4" />, tag: "Research Papers", readTime: "6 min", title: "APA vs AMA vs Vancouver: Choosing the Right Citation Style for Your Field", excerpt: "Which citation format to use for management research, medical papers, and social sciences — with formatting rules, tools, and common mistakes." },
  { category: "Academic Writing", icon: <BookOpen className="h-4 w-4" />, tag: "Research Papers", readTime: "7 min", title: "How to Identify Research Gaps from Existing Literature", excerpt: "Thematic mapping, citation analysis, and contrast tables — three systematic approaches for finding and articulating your paper's unique contribution." },
  { category: "Academic Writing", icon: <BookOpen className="h-4 w-4" />, tag: "Research Papers", readTime: "6 min", title: "Avoiding Plagiarism: Paraphrasing, Citing, and Using AI Tools Responsibly", excerpt: "Where the line is between synthesis and plagiarism, how to use paraphrasing tools correctly, and how to disclose AI assistance in your methodology." },
  { category: "Academic Writing", icon: <BookOpen className="h-4 w-4" />, tag: "Research Papers", readTime: "10 min", title: "Statistical Analysis for Non-Statisticians: What Researchers Must Understand", excerpt: "p-values, confidence intervals, regression basics — the statistical literacy every MBA or medical researcher needs without requiring a statistics degree." },
  { category: "Academic Writing", icon: <BookOpen className="h-4 w-4" />, tag: "Research Papers", readTime: "8 min", title: "How to Turn Your MBA Project Into a Publishable Research Paper", excerpt: "Structure, academic tone, theoretical framing, and journal selection — transforming a B-school capstone into a submission-ready research article." },
  { category: "Academic Writing", icon: <BookOpen className="h-4 w-4" />, tag: "Research Papers", readTime: "7 min", title: "Peer Review Process: How to Respond to Reviewer Comments Professionally", excerpt: "A structured template for responding to major and minor revisions — how to address criticism, document changes, and increase your acceptance odds." },
  { category: "Academic Writing", icon: <BookOpen className="h-4 w-4" />, tag: "Research Papers", readTime: "9 min", title: "Writing for Q1 Journals: Format, Tone, and Structure That Gets Accepted", excerpt: "What separates accepted papers in Scopus Q1 and Web of Science journals from rejected ones — with analysis of common structural and language patterns." },

  // Market Research
  { category: "Market Research", icon: <Building2 className="h-4 w-4" />, tag: "Market Analysis", readTime: "11 min", title: "Competitive Landscape Analysis for D2C Brands Entering Tier-2 Indian Markets", excerpt: "Channel mapping, price benchmarking, consumer sentiment analysis, and distribution feasibility for brands expanding beyond metros." },
  { category: "Market Research", icon: <Building2 className="h-4 w-4" />, tag: "Market Analysis", readTime: "8 min", title: "How to Conduct Primary Market Research Without a Big Budget", excerpt: "Google Forms, WhatsApp interviews, Reddit scraping, and store visits — building statistically valid primary research on a startup-sized budget." },
  { category: "Market Research", icon: <Building2 className="h-4 w-4" />, tag: "Market Analysis", readTime: "7 min", title: "Voice of Customer Analysis: Frameworks for Understanding Buyer Psychology", excerpt: "Jobs-to-be-done, emotional vs functional drivers, switching costs — how to move beyond demographics and understand why customers actually buy." },
  { category: "Market Research", icon: <Building2 className="h-4 w-4" />, tag: "Market Analysis", readTime: "9 min", title: "Industry Report Writing: Structure and Sources That Build Credibility", excerpt: "Executive summary, market sizing, segment analysis, competitive landscape, and outlook — the structure used by Frost & Sullivan, KPMG, and IBEF reports." },
  { category: "Market Research", icon: <Building2 className="h-4 w-4" />, tag: "Market Analysis", readTime: "8 min", title: "Porter's Five Forces in 2025: Applying the Classic Framework to Digital Markets", excerpt: "How bargaining power, substitutes, and barriers to entry operate differently in SaaS, marketplace, and platform businesses vs traditional industries." },
  { category: "Market Research", icon: <Building2 className="h-4 w-4" />, tag: "Market Analysis", readTime: "7 min", title: "PESTLE Analysis for Market Entry: A Step-by-Step Guide", excerpt: "Political, economic, social, technological, legal, environmental — applying PESTLE to a real market entry decision with Indian and global examples." },
  { category: "Market Research", icon: <Building2 className="h-4 w-4" />, tag: "Market Analysis", readTime: "9 min", title: "Secondary Research Methodology: Extracting Actionable Insights from Public Data", excerpt: "Government databases, MCA filings, NPCI reports, Nielsen, Euromonitor — the free and paid data sources serious market researchers actually use." },
  { category: "Market Research", icon: <Building2 className="h-4 w-4" />, tag: "Market Analysis", readTime: "10 min", title: "Pricing Strategy Research: How to Set Prices Based on Market Data", excerpt: "Van Westendorp, Gabor-Granger, and conjoint analysis — the three quantitative pricing research methods and when to use each." },
  { category: "Market Research", icon: <Building2 className="h-4 w-4" />, tag: "Market Analysis", readTime: "8 min", title: "Segmentation, Targeting & Positioning (STP): A Practical Walkthrough", excerpt: "Beyond demographic segmentation — psychographic, behavioral, and needs-based approaches to finding and owning a defensible market position." },
  { category: "Market Research", icon: <Building2 className="h-4 w-4" />, tag: "Market Analysis", readTime: "11 min", title: "How to Build a Market Map for Any Industry in 7 Days", excerpt: "Player mapping, funding landscape, value chain positioning, and white space identification — the complete sprint for building an industry market map." },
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

const ALL_FILTERS = ["All", "Stock Markets", "Business Analysis", "Research Papers", "Market Analysis", "Business Diligence"];
const VISIBLE_DEFAULT = 9;

export default function Home() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState("All");
  const [showAll, setShowAll] = useState(false);

  // Contact form
  const [formData, setFormData] = useState({ name: "", email: "", service: "", message: "" });
  const [formState, setFormState] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [formError, setFormError] = useState("");

  useEffect(() => {
    document.documentElement.classList.add("dark");
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(id.replace("#", ""));
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    setFormState("sending");
    setFormError("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      if (res.ok) {
        setFormState("success");
        setFormData({ name: "", email: "", service: "", message: "" });
      } else {
        const data = await res.json();
        setFormError(data.error || "Something went wrong. Please email directly.");
        setFormState("error");
      }
    } catch {
      setFormError("Network error. Please email 1.ssoni1999@gmail.com directly.");
      setFormState("error");
    }
  };

  const filteredPosts = activeFilter === "All" ? BLOG_POSTS : BLOG_POSTS.filter((p) => p.tag === activeFilter);
  const visiblePosts = showAll ? filteredPosts : filteredPosts.slice(0, VISIBLE_DEFAULT);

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
              className="text-2xl font-serif text-left border-b border-border pb-4">{link.name}</button>
          ))}
          <a href="/stratiq" className="flex items-center gap-2 text-primary text-lg font-mono border-b border-border pb-4">
            <Sparkles className="h-4 w-4" /> StratIQ AI Engine
          </a>
          <Button onClick={() => scrollTo("#contact")} size="lg" className="rounded-none mt-4 w-full">Book a Consultation</Button>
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
              <div className="flex items-center gap-4 mb-6"><div className="h-px w-12 bg-primary" /><span className="text-primary font-mono text-sm uppercase tracking-widest">Shivam Soni</span></div>
            </motion.div>
            <motion.h1 className="text-5xl md:text-7xl lg:text-8xl font-serif font-medium leading-[1.05] mb-8"
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }}>
              Data-Precise<br /><span className="text-primary italic">Strategic</span> Analysis.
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
              <Button size="lg" className="rounded-none py-4 h-auto px-8 text-base font-semibold tracking-wide" onClick={() => scrollTo("#contact")}>
                Book Consultation <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
              <a href="/stratiq">
                <Button size="lg" variant="outline" className="rounded-none py-4 h-auto px-8 text-base font-semibold tracking-wide bg-transparent border-primary/40 hover:bg-primary/10 text-primary w-full sm:w-auto">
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

      {/* ── STATS ── */}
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

      {/* ── DISTINCTIONS (near top) ── */}
      <section className="py-16 border-b border-border bg-card/20">
        <div className="container mx-auto px-6">
          <div className="flex items-center gap-4 mb-8"><div className="h-px w-8 bg-primary" /><span className="text-primary font-mono text-xs uppercase tracking-widest">Recognition</span></div>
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
            <p className="text-muted-foreground text-lg">Rigorous analytical work with institutional precision — for founders, researchers, and enterprises that need clarity, not guesswork.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-border">
            {[
              { title: "Business Diligence", desc: "Comprehensive due diligence for businesses, startups, and acquisition targets. Risk identification, financial validation, and strategic assessment.", icon: <Briefcase className="h-7 w-7 text-primary mb-5" />, cta: "Explore Methodology", href: "/services/business-diligence", badge: "Custom Quote" },
              { title: "Equity Research", desc: "Institutional-grade equity research leveraging DCF, LBO, and comparable analysis with Bloomberg Terminal data. Valuations you can stand behind.", icon: <BarChart3 className="h-7 w-7 text-primary mb-5" />, cta: "Explore Methodology", href: "/services/equity-research", badge: "Custom Quote" },
              { title: "Market Analysis", desc: "In-depth market research for enterprises and startups — TAM/SAM/SOM sizing, competitive mapping, and go-to-market opportunity assessment.", icon: <TrendingUp className="h-7 w-7 text-primary mb-5" />, cta: "Explore Methodology", href: "/services/market-analysis", badge: "Custom Quote" },
              { title: "Research Paper Writing", desc: "Expert thesis structuring and drafting for BAMS, MBA, and PhD researchers. From literature review to methodology to citations — publication-ready.", icon: <GraduationCap className="h-7 w-7 text-primary mb-5" />, cta: "Explore Methodology", href: "/services/research-paper-writing", badge: "₹2,500 Fixed" },
            ].map((s, i) => (
              <motion.a key={i} href={s.href}
                className="bg-background p-10 hover:bg-card/40 transition-colors group cursor-pointer flex flex-col justify-between relative"
                initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.1 }}>
                <div>
                  <div className="flex items-start justify-between mb-2">
                    {s.icon}
                    <span className="text-xs font-mono text-primary border border-primary/30 bg-primary/5 px-2.5 py-1 uppercase tracking-wider">{s.badge}</span>
                  </div>
                  <h3 className="text-xl font-serif font-medium mb-3 group-hover:text-primary transition-colors">{s.title}</h3>
                  <p className="text-muted-foreground leading-relaxed text-sm">{s.desc}</p>
                </div>
                <div className="mt-6 flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-primary border-t border-border/50 pt-5 group-hover:gap-3 transition-all">
                  {s.cta} <ArrowRight className="h-3 w-3" />
                </div>
              </motion.a>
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
            <p className="text-muted-foreground">Fixed pricing where scope is clear. Custom quotes for complex projects — always discussed upfront, no surprises.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {PRICING.map((plan, i) => (
              <motion.div key={i} className={`border flex flex-col ${plan.fixed ? "border-primary/50 bg-primary/5 relative" : "border-border bg-background"}`}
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
                    <div className="text-3xl font-serif font-medium text-primary">{plan.price}</div>
                    <div className="text-xs text-muted-foreground font-mono mt-0.5 uppercase tracking-wider">{plan.unit}</div>
                  </div>
                  <ul className="space-y-2.5">
                    {plan.features.map((f) => (
                      <li key={f} className="flex items-start gap-2 text-sm text-muted-foreground">
                        <ChevronRight className="h-3.5 w-3.5 text-primary shrink-0 mt-0.5" />{f}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="p-7 pt-0">
                  <Button onClick={() => scrollTo("#contact")} className="w-full rounded-none h-11 text-xs font-mono uppercase tracking-widest"
                    variant={plan.fixed ? "default" : "outline"}>{plan.cta}</Button>
                </div>
              </motion.div>
            ))}
          </div>
          {/* StratIQ upsell */}
          <motion.div className="mt-12 border border-primary/30 bg-primary/5 p-8 flex flex-col md:flex-row items-center justify-between gap-6"
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <div className="flex items-center gap-5">
              <div className="h-12 w-12 border border-primary/30 bg-primary/10 flex items-center justify-center shrink-0">
                <Sparkles className="h-5 w-5 text-primary" />
              </div>
              <div>
                <div className="font-serif text-lg font-medium mb-1">StratIQ — AI Research Engine</div>
                <p className="text-sm text-muted-foreground">AI-powered research across all domains — instant, expert-level analysis at a fraction of consulting cost.</p>
              </div>
            </div>
            <div className="flex items-center gap-6 shrink-0">
              <div className="text-center">
                <div className="flex items-center gap-1 text-2xl font-serif text-primary font-medium"><IndianRupee className="h-5 w-5" />500</div>
                <div className="text-xs text-muted-foreground font-mono uppercase tracking-wider">one-time</div>
              </div>
              <a href="/stratiq"><Button className="rounded-none px-8 font-mono text-xs uppercase tracking-widest">Access StratIQ <ArrowRight className="ml-2 h-3 w-3" /></Button></a>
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

      {/* ── MARKET RESEARCH REPORTS ── */}
      <section id="reports" className="py-28 border-b border-border bg-card/30">
        <div className="container mx-auto px-6">
          <div className="mb-6 flex flex-col md:flex-row justify-between items-end gap-6">
            <div>
              <div className="flex items-center gap-4 mb-4"><div className="h-px w-8 bg-primary" /><span className="text-primary font-mono text-xs uppercase tracking-widest">Powered by Bussiness Insights</span></div>
              <h2 className="text-3xl md:text-5xl font-serif font-medium mb-3">Global Market Research Reports</h2>
              <p className="text-muted-foreground max-w-2xl leading-relaxed">Institutional-grade market intelligence across 17 industry verticals. Every report is 180+ pages of data-backed analysis — forecasts, competitive landscape, TAM sizing, and strategic insights through 2035.</p>
            </div>
            <div className="shrink-0 text-right">
              <div className="text-3xl font-serif text-primary font-medium">17</div>
              <div className="text-xs font-mono text-muted-foreground uppercase tracking-widest">Industry Verticals</div>
            </div>
          </div>

          {/* Value proposition strip */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-12 p-6 border border-border bg-background">
            {[
              { label: "Report Depth", value: "180+ pages" },
              { label: "Forecast Horizon", value: "Through 2035" },
              { label: "Base Year", value: "2024 Data" },
              { label: "Report Price", value: "$3,250" },
            ].map((s) => (
              <div key={s.label} className="text-center">
                <div className="text-xl font-serif text-primary font-medium">{s.value}</div>
                <div className="text-xs font-mono text-muted-foreground uppercase tracking-wider mt-0.5">{s.label}</div>
              </div>
            ))}
          </div>

          {/* Industry grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 mb-10">
            {INDUSTRIES.map((ind, i) => (
              <motion.a
                key={ind.id}
                href={`https://bussinessinsights.com/industries/${ind.slug}/${ind.id}`}
                target="_blank"
                rel="noreferrer"
                className="group block border border-border hover:border-primary/50 bg-background hover:bg-card/50 transition-all p-5"
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: (i % 8) * 0.05 }}
              >
                {/* Header */}
                <div className={`flex items-center gap-3 mb-4 pb-4 border-b border-border`}>
                  <div className={`h-9 w-9 shrink-0 flex items-center justify-center bg-gradient-to-br ${ind.color} to-transparent border border-border text-primary`}>
                    {ind.icon}
                  </div>
                  <div>
                    <div className="font-serif text-sm font-medium group-hover:text-primary transition-colors leading-tight">{ind.name}</div>
                    <div className="text-xs text-muted-foreground font-mono mt-0.5">Market Research</div>
                  </div>
                </div>
                {/* Sample reports */}
                <ul className="space-y-2 mb-4">
                  {ind.reports.map((r) => (
                    <li key={r} className="flex items-start gap-2 text-xs text-muted-foreground leading-snug">
                      <ChevronRight className="h-3 w-3 text-primary shrink-0 mt-0.5" />
                      <span>{r}</span>
                    </li>
                  ))}
                </ul>
                {/* CTA */}
                <div className="flex items-center gap-1.5 text-xs font-mono text-primary uppercase tracking-wider opacity-0 group-hover:opacity-100 transition-opacity mt-3 pt-3 border-t border-border/50">
                  View All Reports <ExternalLink className="h-3 w-3" />
                </div>
              </motion.a>
            ))}
          </div>

          {/* Bottom CTA bar */}
          <div className="border border-primary/30 bg-primary/5 p-8 flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <div className="text-xs font-mono text-primary uppercase tracking-widest mb-2">Access Institutional Market Intelligence</div>
              <h3 className="text-2xl font-serif font-medium mb-1">Need a specific industry report?</h3>
              <p className="text-sm text-muted-foreground">I can source, analyse, and deliver a customised market research brief for any sector — branded for your board, investor deck, or internal strategy.</p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 shrink-0">
              <a href="https://bussinessinsights.com/" target="_blank" rel="noreferrer">
                <Button variant="outline" className="rounded-none h-11 px-7 border-primary/40 text-primary hover:bg-primary hover:text-primary-foreground font-mono text-xs uppercase tracking-widest whitespace-nowrap">
                  Browse All Reports <ExternalLink className="ml-2 h-3.5 w-3.5" />
                </Button>
              </a>
              <Button className="rounded-none h-11 px-7 font-mono text-xs uppercase tracking-widest whitespace-nowrap" onClick={() => scrollTo("#contact")}>
                Request Custom Brief
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* ── BLOG / INSIGHTS ── */}
      <section id="blog" className="py-28 border-b border-border">
        <div className="container mx-auto px-6">
          <div className="mb-10 flex flex-col md:flex-row justify-between items-end gap-6">
            <div>
              <div className="flex items-center gap-4 mb-4"><div className="h-px w-8 bg-primary" /><span className="text-primary font-mono text-xs uppercase tracking-widest">Research Library</span></div>
              <h2 className="text-3xl md:text-5xl font-serif font-medium mb-3">Research & Analysis</h2>
              <p className="text-muted-foreground max-w-xl">60 deep-dive articles across all domains — the same frameworks applied in real engagements, shared freely.</p>
            </div>
            <div className="text-right shrink-0">
              <div className="text-3xl font-serif text-primary font-medium">60</div>
              <div className="text-xs font-mono text-muted-foreground uppercase tracking-widest">Published Articles</div>
            </div>
          </div>

          <div className="flex flex-wrap gap-2 mb-10">
            {ALL_FILTERS.map((f) => (
              <button key={f} onClick={() => { setActiveFilter(f); setShowAll(false); }}
                className={`px-4 py-1.5 text-xs font-mono uppercase tracking-wider border transition-colors ${activeFilter === f ? "bg-primary text-primary-foreground border-primary" : "border-border text-muted-foreground hover:border-primary/50 hover:text-foreground"}`}>
                {f} {f === "All" ? `(${BLOG_POSTS.length})` : `(${BLOG_POSTS.filter(p => p.tag === f).length})`}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {visiblePosts.map((post, i) => (
              <motion.div key={post.title} className="bg-background border border-border p-7 hover:border-primary/40 transition-all group cursor-pointer flex flex-col"
                initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: (i % 9) * 0.06 }}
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

          {filteredPosts.length > VISIBLE_DEFAULT && (
            <div className="mt-8 text-center">
              <button onClick={() => setShowAll(!showAll)}
                className="border border-border px-8 py-3 text-sm font-mono uppercase tracking-widest text-muted-foreground hover:border-primary hover:text-primary transition-colors">
                {showAll ? `Show Less` : `Show All ${filteredPosts.length} Articles`}
              </button>
            </div>
          )}

          <div className="mt-12 text-center border-t border-border pt-12">
            <p className="text-muted-foreground mb-6 text-sm">Need a custom analysis or research paper on a specific topic?</p>
            <Button variant="outline" size="lg" className="rounded-none h-12 px-10 border-primary/40 text-primary hover:bg-primary hover:text-primary-foreground transition-colors" onClick={() => scrollTo("#contact")}>
              Request a Custom Report
            </Button>
          </div>
        </div>
      </section>

      {/* ── EXPERIENCE ── */}
      <section id="experience" className="py-28 border-b border-border bg-card/10">
        <div className="container mx-auto px-6 max-w-5xl">
          <div className="mb-16 text-center">
            <div className="flex items-center justify-center gap-4 mb-4"><div className="h-px w-8 bg-primary" /><span className="text-primary font-mono text-xs uppercase tracking-widest">Background</span><div className="h-px w-8 bg-primary" /></div>
            <h2 className="text-3xl md:text-5xl font-serif font-medium">Professional Tenure</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {COMPANIES.map((c, i) => (
              <motion.div key={i} className={`${c.bg} border ${c.border} p-6 flex items-center gap-5 hover:scale-[1.02] transition-transform`}
                initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}>
                <div className={`h-14 w-14 shrink-0 border ${c.border} flex items-center justify-center font-mono font-bold text-sm leading-tight text-center whitespace-pre-line ${c.text} bg-black/20`}>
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
              <div className="flex items-center gap-3 mb-8"><GraduationCap className="text-primary h-5 w-5" /><h3 className="text-2xl font-serif font-medium">Academic Pedigree</h3></div>
              <div className="space-y-6">
                <div className="border-l-2 border-primary pl-5"><div className="text-lg font-medium">MBA Business Analytics</div><div className="text-primary font-mono text-sm mt-0.5">BITS Pilani — Pilani Campus</div></div>
                <div className="border-l-2 border-border pl-5"><div className="text-lg font-medium">M.Sc (Hons.) General Studies</div><div className="text-muted-foreground font-mono text-sm mt-0.5">BITS Pilani (2017–2021)</div></div>
                <div className="border-l-2 border-border pl-5"><div className="text-lg font-medium">XII & X Science</div><div className="text-muted-foreground font-mono text-sm mt-0.5">Birla High School</div></div>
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
              <div className="flex items-center gap-3 mb-8"><Award className="text-primary h-5 w-5" /><h3 className="text-2xl font-serif font-medium">Why Clients Trust Me</h3></div>
              <div className="space-y-4 text-sm text-muted-foreground leading-relaxed mb-8">
                <p>With an MBA from BITS Pilani and hands-on experience across ISRO, Futures First, and MetroRide, my analysis is forged in real capital allocation and high-stakes environments — not textbooks.</p>
                <p className="text-foreground font-medium">You don't get a template. You get thinking.</p>
              </div>
              <div className="p-6 border border-primary/20 bg-primary/5">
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
                <p className="text-muted-foreground mb-8 leading-relaxed">Whether you need a research paper, market study, equity deep-dive, or diligence on a deal — reach out. First response within 24 hours.</p>
                <div className="space-y-4 font-mono text-sm">
                  <a href="mailto:1.ssoni1999@gmail.com" className="flex items-center gap-4 hover:text-primary transition-colors group">
                    <div className="h-10 w-10 border border-border flex items-center justify-center group-hover:border-primary transition-colors shrink-0"><Mail className="h-4 w-4" /></div>
                    1.ssoni1999@gmail.com
                  </a>
                  <a href="tel:+917073630877" className="flex items-center gap-4 hover:text-primary transition-colors group">
                    <div className="h-10 w-10 border border-border flex items-center justify-center group-hover:border-primary transition-colors shrink-0"><Phone className="h-4 w-4" /></div>
                    +91 70736 30877
                  </a>
                </div>
              </div>

              <div>
                {formState === "success" ? (
                  <motion.div className="flex flex-col items-center justify-center h-full text-center py-12"
                    initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}>
                    <div className="h-16 w-16 bg-primary/10 border border-primary/30 flex items-center justify-center mb-6">
                      <CheckCircle className="h-8 w-8 text-primary" />
                    </div>
                    <h3 className="text-2xl font-serif font-medium mb-3">Message Received!</h3>
                    <p className="text-muted-foreground text-sm mb-6">Thanks for reaching out. I'll respond within 24 hours.</p>
                    <button onClick={() => setFormState("idle")} className="text-xs font-mono text-primary hover:underline">Send another message</button>
                  </motion.div>
                ) : (
                  <form className="space-y-5" onSubmit={handleFormSubmit}>
                    <div className="space-y-1.5">
                      <label className="text-xs font-mono uppercase tracking-widest text-muted-foreground">Full Name *</label>
                      <input type="text" required value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full bg-background border border-border px-4 py-3 focus:outline-none focus:border-primary transition-colors rounded-none text-sm"
                        placeholder="Your Name" />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-xs font-mono uppercase tracking-widest text-muted-foreground">Email Address *</label>
                      <input type="email" required value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full bg-background border border-border px-4 py-3 focus:outline-none focus:border-primary transition-colors rounded-none text-sm"
                        placeholder="you@company.com" />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-xs font-mono uppercase tracking-widest text-muted-foreground">Service Needed</label>
                      <select value={formData.service} onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                        className="w-full bg-background border border-border px-4 py-3 focus:outline-none focus:border-primary transition-colors rounded-none text-sm text-muted-foreground">
                        <option value="">Select a service...</option>
                        <option>Research Paper Writing — ₹2,500</option>
                        <option>Startup Consultation — Custom Quote</option>
                        <option>Due Diligence — Custom Quote</option>
                        <option>Equity Research — Custom Quote</option>
                        <option>StratIQ AI Access — ₹500</option>
                      </select>
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-xs font-mono uppercase tracking-widest text-muted-foreground">Message *</label>
                      <textarea rows={4} required value={formData.message} onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        className="w-full bg-background border border-border px-4 py-3 focus:outline-none focus:border-primary transition-colors resize-none rounded-none text-sm"
                        placeholder="Describe your requirement in a few lines..." />
                    </div>
                    {formError && <p className="text-xs text-red-400 font-mono">{formError}</p>}
                    <Button type="submit" disabled={formState === "sending"} className="w-full rounded-none font-bold tracking-wider uppercase text-sm py-4 h-auto">
                      {formState === "sending" ? (
                        <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Sending...</>
                      ) : (
                        <>Send Request <ArrowRight className="ml-2 h-4 w-4" /></>
                      )}
                    </Button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="py-8 border-t border-border bg-card/30">
        <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-mono text-muted-foreground">
          <div>&copy; {new Date().getFullYear()} Shivam Soni. All rights reserved.</div>
          <div className="flex gap-6">
            <a href="/stratiq" className="hover:text-primary transition-colors flex items-center gap-1"><Sparkles className="h-3 w-3" /> StratIQ AI</a>
            <span>MBA BITS Pilani</span>
            <span>Pilani, India</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

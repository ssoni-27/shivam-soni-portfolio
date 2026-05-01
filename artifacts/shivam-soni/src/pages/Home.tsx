import { useEffect, useState } from "react";
import { Menu, X, ArrowRight, BarChart3, Briefcase, Award, GraduationCap, ChevronRight, Mail, Phone, Linkedin, ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

const NAV_LINKS = [
  { name: "Expertise", href: "#services" },
  { name: "Experience", href: "#experience" },
  { name: "Credentials", href: "#credentials" },
  { name: "Contact", href: "#contact" },
];

export default function Home() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    // Force dark mode to ensure the deep navy aesthetic
    document.documentElement.classList.add("dark");
    
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id.replace('#', ''));
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden selection:bg-primary selection:text-primary-foreground">
      
      {/* Navigation */}
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b ${isScrolled ? 'bg-background/90 backdrop-blur-md border-border py-4' : 'bg-transparent border-transparent py-6'}`}>
        <div className="container mx-auto px-6 flex items-center justify-between">
          <div className="text-xl font-serif font-bold text-primary tracking-wider">SS.</div>
          
          <nav className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <button 
                key={link.name} 
                onClick={() => scrollTo(link.href)}
                className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors uppercase tracking-widest"
              >
                {link.name}
              </button>
            ))}
            <Button onClick={() => scrollTo('#contact')} className="rounded-none font-bold uppercase tracking-wider text-xs px-8">
              Consult
            </Button>
          </nav>

          <button 
            className="md:hidden text-foreground"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </header>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-background/95 backdrop-blur-lg pt-24 px-6 flex flex-col gap-6 md:hidden">
          {NAV_LINKS.map((link) => (
            <button 
              key={link.name} 
              onClick={() => scrollTo(link.href)}
              className="text-2xl font-serif text-left border-b border-border pb-4"
            >
              {link.name}
            </button>
          ))}
          <Button onClick={() => scrollTo('#contact')} size="lg" className="rounded-none mt-4 w-full">
            Book a Consultation
          </Button>
        </div>
      )}

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center pt-24 pb-12 overflow-hidden">
        {/* Subtle grid background */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff0a_1px,transparent_1px),linear-gradient(to_bottom,#ffffff0a_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none"></div>
        
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="h-px w-12 bg-primary"></div>
                <span className="text-primary font-mono text-sm uppercase tracking-widest">Shivam Soni</span>
              </div>
            </motion.div>
            
            <motion.h1 
              className="text-5xl md:text-7xl lg:text-8xl font-serif font-medium leading-[1.1] mb-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              Data-Precise <br className="hidden md:block"/>
              <span className="text-primary italic">Strategic</span> Analysis.
            </motion.h1>
            
            <motion.p 
              className="text-xl md:text-2xl text-muted-foreground font-light max-w-2xl mb-12 leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              Business Analyst & Portfolio Manager specializing in M&A diligence, financial modeling, and institutional-grade equity research.
            </motion.p>
            
            <motion.div 
              className="flex flex-col sm:flex-row gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <Button size="lg" className="rounded-none h-14 px-8 text-base font-semibold tracking-wide" onClick={() => scrollTo('#contact')}>
                Book Consultation <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
              <Button size="lg" variant="outline" className="rounded-none h-14 px-8 text-base font-semibold tracking-wide bg-transparent border-primary/30 hover:bg-primary/5 text-foreground hover:text-primary" onClick={() => scrollTo('#services')}>
                View Capabilities
              </Button>
            </motion.div>
          </div>
        </div>

        <div className="absolute bottom-10 left-6 md:left-auto md:right-10 flex gap-6 text-sm font-mono text-muted-foreground uppercase tracking-widest">
          <span>MBA BITS Pilani</span>
          <span className="hidden sm:inline">•</span>
          <span>Portfolio Manager</span>
        </div>
      </section>

      {/* Services / Expertise */}
      <section id="services" className="py-32 bg-card/30 border-y border-border relative">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
            <div>
              <h2 className="text-3xl md:text-5xl font-serif font-medium mb-4">Core Expertise</h2>
              <p className="text-muted-foreground max-w-xl text-lg">Rigorous analytical methodologies applied to complex business challenges, delivering clarity and actionable intelligence.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-border">
            {[
              {
                title: "Business Diligence",
                desc: "Comprehensive due diligence for businesses, startups, and acquisition targets. Identifying critical risks and validating strategic value.",
                icon: <Briefcase className="h-8 w-8 text-primary mb-6" />
              },
              {
                title: "Equity Research",
                desc: "Institutional-grade equity research and financial analysis reports leveraging advanced modeling and Bloomberg Terminal data.",
                icon: <BarChart3 className="h-8 w-8 text-primary mb-6" />
              },
              {
                title: "Market Analysis",
                desc: "In-depth market research for enterprises evaluating new opportunities, expansion strategies, and competitive landscapes.",
                icon: <Award className="h-8 w-8 text-primary mb-6" />
              },
              {
                title: "Research Paper Writing",
                desc: "Expert structuring and drafting assistance for researchers and PhD students developing thesis and academic papers.",
                icon: <GraduationCap className="h-8 w-8 text-primary mb-6" />
              }
            ].map((service, i) => (
              <motion.div 
                key={i}
                className="bg-background p-12 hover:bg-card/50 transition-colors group cursor-default"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                {service.icon}
                <h3 className="text-2xl font-serif font-medium mb-4 group-hover:text-primary transition-colors">{service.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{service.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience Timeline */}
      <section id="experience" className="py-32 relative">
        <div className="container mx-auto px-6 max-w-5xl">
          <h2 className="text-3xl md:text-5xl font-serif font-medium mb-16 text-center">Professional Tenure</h2>
          
          <div className="space-y-12">
            {[
              {
                role: "Portfolio Manager",
                company: "Digiﬁn Advisors",
                date: "Aug 2024 – Present",
                loc: "Ahmedabad",
                desc: "Directed financial due diligence for a $47M USD acquisition. Built complex DCF, LBO, and M&A financial models. Conducted rigorous analysis utilizing Bloomberg Terminal."
              },
              {
                role: "Program Manager / Founder's Office",
                company: "MetroRide",
                date: "May 2023 – Aug 2024",
                loc: "Hyderabad",
                desc: "Led M&A due diligence processes and successfully raised $800K USD while managing relationships with institutional investors."
              },
              {
                role: "Team Lead",
                company: "ISRO, Govt. of India",
                date: "Previous",
                loc: "Bangalore",
                desc: "Designed a Quantum CubeSat satellite prototype integrating AI neural networks. Successfully deployed Li-Fi communications between DRDO and ISRO Bangalore facilities."
              },
              {
                role: "Program Manager",
                company: "Classplus/Saarthi",
                date: "June 2021 – Oct 2022",
                loc: "Noida",
                desc: "Architected comprehensive financial dashboards and spearheaded investor reporting initiatives to provide transparent operational metrics."
              },
              {
                role: "Student Entrepreneur",
                company: "UrbanTrack India",
                date: "July 2018 – Jan 2021",
                loc: "BITS Pilani",
                desc: "Founded and built India's first shared mobility-as-a-service platform. Successfully raised $0.5M funding directly from BITS Pilani."
              }
            ].map((exp, i) => (
              <motion.div 
                key={i}
                className="relative pl-8 md:pl-0"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                <div className="md:grid md:grid-cols-[1fr_2px_1fr] gap-8 items-start">
                  <div className="hidden md:block text-right pt-1">
                    <div className="text-xl font-serif text-primary">{exp.role}</div>
                    <div className="font-mono text-sm text-muted-foreground mt-1">{exp.company}</div>
                  </div>
                  
                  <div className="absolute left-0 top-2 md:relative md:top-0 md:left-auto md:flex md:justify-center md:h-full">
                    <div className="h-2 w-2 rounded-full bg-primary relative z-10 md:mt-2"></div>
                    <div className="absolute left-[3px] top-2 bottom-[-48px] w-px bg-border md:left-1/2 md:-translate-x-1/2 last:bottom-0"></div>
                  </div>

                  <div className="pb-8 md:pb-0">
                    <div className="md:hidden mb-2">
                      <div className="text-xl font-serif text-primary">{exp.role}</div>
                      <div className="font-mono text-sm text-muted-foreground">{exp.company}</div>
                    </div>
                    <div className="inline-block px-3 py-1 bg-secondary text-secondary-foreground text-xs font-mono uppercase tracking-wider mb-4 border border-border">
                      {exp.date} | {exp.loc}
                    </div>
                    <p className="text-muted-foreground leading-relaxed">{exp.desc}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Credentials & Achievements */}
      <section id="credentials" className="py-32 bg-card border-y border-border">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            
            {/* Education */}
            <div>
              <div className="flex items-center gap-3 mb-10">
                <GraduationCap className="text-primary h-6 w-6" />
                <h2 className="text-3xl font-serif font-medium">Academic Pedigree</h2>
              </div>
              
              <div className="space-y-8">
                <div className="border-l-2 border-primary pl-6">
                  <h3 className="text-xl font-medium mb-1">MBA Business Analytics</h3>
                  <p className="text-primary font-mono text-sm mb-2">BITS Pilani (Pilani Campus)</p>
                </div>
                <div className="border-l-2 border-border pl-6">
                  <h3 className="text-xl font-medium mb-1">M.Sc (Hons.) General Studies</h3>
                  <p className="text-muted-foreground font-mono text-sm mb-2">BITS Pilani (2017–2021)</p>
                </div>
                <div className="border-l-2 border-border pl-6">
                  <h3 className="text-xl font-medium mb-1">XII & X Science</h3>
                  <p className="text-muted-foreground font-mono text-sm mb-2">Birla High School</p>
                </div>
              </div>

              <div className="mt-16">
                <h3 className="text-sm font-mono text-muted-foreground uppercase tracking-widest mb-6">Technical Arsenal</h3>
                <div className="flex flex-wrap gap-2">
                  {["Due Diligence", "AI-Powered Risk Assessment", "Advanced Excel (AI/Auto)", "Equity & Debt Analysis", "DCF/LBO/MA Modeling", "Bloomberg Terminal", "Balance Sheet & MIS"].map((skill) => (
                    <span key={skill} className="px-4 py-2 border border-border bg-background text-sm">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Achievements */}
            <div>
              <div className="flex items-center gap-3 mb-10">
                <Award className="text-primary h-6 w-6" />
                <h2 className="text-3xl font-serif font-medium">Notable Distinctions</h2>
              </div>
              
              <ul className="space-y-6">
                {[
                  "Top 5 Space Race Innovator — DRDO and ISRO (recognized by ISRO IAS Ramvataar Meena)",
                  "1st Runner-up — IIT Bombay Smart India Hackathon (Unified Multi-Model Mobility)",
                  "Top 5 Innovations — KPIT Sparkle (2297+ teams nationwide)",
                  "Youngest Student Entrepreneur — BITS Pilani Roll of Honor",
                  "1st Runner-up — Michelin Mobility Innovation Challenge (Top 2 of 2000+ teams)",
                  "Selected — Rajiv Gandhi Startup Conclave (Pitched to CM, Top 1000+ applications)"
                ].map((achievement, i) => (
                  <motion.li 
                    key={i}
                    className="flex gap-4"
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: i * 0.1 }}
                  >
                    <ChevronRight className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                    <span className="text-muted-foreground leading-relaxed">{achievement}</span>
                  </motion.li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-32 relative">
        <div className="container mx-auto px-6 max-w-5xl">
          <div className="bg-card border border-border p-8 md:p-16 relative overflow-hidden">
            {/* Decorative corner element */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-bl-full pointer-events-none"></div>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 relative z-10">
              <div>
                <h2 className="text-4xl font-serif font-medium mb-6">Initiate Dialogue.</h2>
                <p className="text-muted-foreground mb-12 text-lg">Available for consulting engagements, robust financial analysis, and strategic advisory roles.</p>
                
                <div className="space-y-6 font-mono text-sm">
                  <a href="mailto:1.ssoni1999@gmail.com" className="flex items-center gap-4 hover:text-primary transition-colors group">
                    <div className="h-10 w-10 border border-border flex items-center justify-center group-hover:border-primary transition-colors">
                      <Mail className="h-4 w-4" />
                    </div>
                    1.ssoni1999@gmail.com
                  </a>
                  <a href="tel:7073630877" className="flex items-center gap-4 hover:text-primary transition-colors group">
                    <div className="h-10 w-10 border border-border flex items-center justify-center group-hover:border-primary transition-colors">
                      <Phone className="h-4 w-4" />
                    </div>
                    +91 7073630877
                  </a>
                  <a href="https://www.linkedin.com/in/shivam-soni-659a95163/" target="_blank" rel="noreferrer" className="flex items-center gap-4 hover:text-primary transition-colors group">
                    <div className="h-10 w-10 border border-border flex items-center justify-center group-hover:border-primary transition-colors">
                      <Linkedin className="h-4 w-4" />
                    </div>
                    LinkedIn Profile <ArrowUpRight className="h-3 w-3 ml-1 opacity-50" />
                  </a>
                </div>
              </div>

              <div>
                <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                  <div className="space-y-2">
                    <label className="text-xs font-mono uppercase tracking-widest text-muted-foreground">Full Name</label>
                    <input type="text" className="w-full bg-background border border-border px-4 py-3 focus:outline-none focus:border-primary transition-colors rounded-none" placeholder="Jane Doe" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-mono uppercase tracking-widest text-muted-foreground">Corporate Email</label>
                    <input type="email" className="w-full bg-background border border-border px-4 py-3 focus:outline-none focus:border-primary transition-colors rounded-none" placeholder="jane@company.com" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-mono uppercase tracking-widest text-muted-foreground">Inquiry Details</label>
                    <textarea rows={4} className="w-full bg-background border border-border px-4 py-3 focus:outline-none focus:border-primary transition-colors resize-none rounded-none" placeholder="Brief context of the engagement..."></textarea>
                  </div>
                  <Button type="submit" className="w-full rounded-none h-14 font-bold tracking-wider uppercase text-sm">
                    Submit Request
                  </Button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 border-t border-border bg-card/30 text-center text-sm font-mono text-muted-foreground">
        <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <div>&copy; {new Date().getFullYear()} Shivam Soni. All rights reserved.</div>
          <div className="flex gap-4">
            <span>Pilani, India</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

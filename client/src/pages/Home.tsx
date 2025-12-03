import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight, CheckCircle2, Play, Zap, Layers, Cpu, TrendingUp } from "lucide-react";
import { Link } from "wouter";

export default function Home() {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative pt-12 pb-24 lg:pt-20 lg:pb-32 overflow-hidden">
        <div className="absolute inset-0 -z-10 grid-lines opacity-[0.03]" />
        <div className="container grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8 animate-in slide-in-from-left-10 duration-700 fade-in">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-primary/10 border border-primary/20 text-primary text-xs font-mono uppercase tracking-wider">
              <span className="w-2 h-2 bg-accent rounded-full animate-pulse" />
              Intelligent Automation Platform
            </div>
            <h1 className="text-5xl lg:text-7xl font-display font-bold leading-[0.9] tracking-tight text-foreground">
              From <span className="text-muted-foreground line-through decoration-accent decoration-4">Handmade</span><br />
              to <span className="text-primary">Automade.</span>
            </h1>
            <div className="border-l-4 border-primary pl-6 space-y-4">
              <div>
                <h3 className="text-sm font-mono uppercase tracking-wider text-primary font-bold mb-1">Vision</h3>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  To be the world's leading catalyst for automatic transformation, making human effort optional in every facet of business and daily life.
                </p>
              </div>
              <div>
                <h3 className="text-sm font-mono uppercase tracking-wider text-accent font-bold mb-1">Mission</h3>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Automade is dedicated to engineering and deploying seamless, intelligent automation solutions that simplify complexity, eliminate redundancy.
                </p>
              </div>
            </div>
            <div className="flex flex-wrap gap-4 pt-4">
              <Link href="/dashboard">
                <Button size="lg" className="bg-accent hover:bg-accent/90 text-white font-display font-bold text-lg px-8 h-14 rounded-none shadow-lg shadow-accent/20 transition-transform hover:-translate-y-1">
                  Book a Free Consultation
                </Button>
              </Link>
              <Button variant="outline" size="lg" className="font-display font-medium text-lg px-8 h-14 rounded-none border-2 hover:bg-secondary gap-2 group">
                <Play size={18} className="fill-current group-hover:text-accent transition-colors" />
                Watch How It Works
              </Button>
            </div>
          </div>
          <div className="relative animate-in slide-in-from-right-10 duration-700 fade-in delay-200">
            <div className="relative z-10 bg-white p-2 shadow-2xl border border-border/50">
              <img 
                src="/images/hero-dashboard-3d.png" 
                alt="Automade Dashboard Interface" 
                className="w-full h-auto object-cover border border-border/50"
              />
              {/* Floating UI Elements */}
              <div className="absolute -bottom-6 -left-6 bg-background border border-border p-4 shadow-xl max-w-[200px] hidden md:block">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-8 h-8 bg-green-100 text-green-600 flex items-center justify-center rounded-none">
                    <TrendingUp size={16} />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground font-mono uppercase">Efficiency</p>
                    <p className="text-lg font-bold font-display">+124%</p>
                  </div>
                </div>
                <div className="h-1 w-full bg-secondary overflow-hidden">
                  <div className="h-full bg-green-500 w-[85%]" />
                </div>
              </div>
            </div>
            {/* Decorative Elements */}
            <div className="absolute -top-10 -right-10 w-64 h-64 bg-primary/5 rounded-full blur-3xl -z-10" />
            <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-accent/5 rounded-full blur-3xl -z-10" />
          </div>
        </div>
      </section>

      {/* Key Benefits Section */}
      <section className="py-24 bg-white border-y border-border">
        <div className="container">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: Layers, title: "Simplify Complexity", desc: "Turn chaotic workflows into streamlined, linear processes." },
              { icon: Zap, title: "Eliminate Redundancy", desc: "Remove repetitive tasks so your team focuses on high-value work." },
              { icon: TrendingUp, title: "Scale Intelligently", desc: "Grow your operations without linearly increasing headcount." },
              { icon: Cpu, title: "Human Effort Optional", desc: "Let machines handle the execution while you handle the strategy." }
            ].map((benefit, i) => (
              <div key={i} className="group p-8 border border-border hover:border-primary transition-colors bg-background hover:shadow-lg hover:shadow-primary/5 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-16 h-16 bg-secondary -mr-8 -mt-8 rotate-45 group-hover:bg-primary/10 transition-colors" />
                <benefit.icon className="w-10 h-10 text-primary mb-6 group-hover:scale-110 transition-transform duration-300" />
                <h3 className="text-xl font-display font-bold mb-3">{benefit.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{benefit.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Solutions Section */}
      <section id="solutions" className="py-24 bg-secondary/30">
        <div className="container">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl font-display font-bold mb-4">Automate Every Facet</h2>
            <p className="text-xl text-muted-foreground">Comprehensive solutions tailored for every department in your organization.</p>
          </div>

          <div className="grid gap-24">
            {/* Solution 1 */}
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="order-2 lg:order-1">
                <img 
                  src="/images/feature-process-automation.png" 
                  alt="Process Automation" 
                  className="w-full shadow-xl border border-border"
                />
              </div>
              <div className="order-1 lg:order-2 space-y-6">
                <div className="w-12 h-12 bg-primary text-white flex items-center justify-center font-display font-bold text-xl">01</div>
                <h3 className="text-3xl font-display font-bold">Process Automation</h3>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  End-to-end workflow orchestration that connects your disparate tools and data sources into a single source of truth.
                </p>
                <ul className="space-y-3">
                  {['Cross-platform data sync', 'Automated approval workflows', 'Real-time error handling'].map((item) => (
                    <li key={item} className="flex items-center gap-3 font-medium">
                      <CheckCircle2 className="w-5 h-5 text-accent" />
                      {item}
                    </li>
                  ))}
                </ul>
                <Button variant="link" className="text-primary font-display font-bold p-0 h-auto hover:text-accent group">
                  Learn more <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </div>
            </div>

            {/* Solution 2 */}
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-6">
                <div className="w-12 h-12 bg-accent text-white flex items-center justify-center font-display font-bold text-xl">02</div>
                <h3 className="text-3xl font-display font-bold">Marketing Automation</h3>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Personalize customer journeys at scale. From lead capture to nurturing and conversion, let AI handle the engagement.
                </p>
                <ul className="space-y-3">
                  {['Dynamic content personalization', 'Multi-channel campaign management', 'AI-driven lead scoring'].map((item) => (
                    <li key={item} className="flex items-center gap-3 font-medium">
                      <CheckCircle2 className="w-5 h-5 text-primary" />
                      {item}
                    </li>
                  ))}
                </ul>
                <Button variant="link" className="text-primary font-display font-bold p-0 h-auto hover:text-accent group">
                  Learn more <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </div>
              <div>
                <img 
                  src="/images/feature-marketing-automation.png" 
                  alt="Marketing Automation" 
                  className="w-full shadow-xl border border-border"
                />
              </div>
            </div>

            {/* Solution 3 */}
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="order-2 lg:order-1">
                <img 
                  src="/images/feature-hr-automation.png" 
                  alt="HR Automation" 
                  className="w-full shadow-xl border border-border"
                />
              </div>
              <div className="order-1 lg:order-2 space-y-6">
                <div className="w-12 h-12 bg-foreground text-background flex items-center justify-center font-display font-bold text-xl">03</div>
                <h3 className="text-3xl font-display font-bold">HR & Operations</h3>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Streamline onboarding, payroll, and internal requests. Create a frictionless employee experience from day one.
                </p>
                <ul className="space-y-3">
                  {['Automated onboarding sequences', 'Smart resource allocation', 'Policy compliance checks'].map((item) => (
                    <li key={item} className="flex items-center gap-3 font-medium">
                      <CheckCircle2 className="w-5 h-5 text-accent" />
                      {item}
                    </li>
                  ))}
                </ul>
                <Button variant="link" className="text-primary font-display font-bold p-0 h-auto hover:text-accent group">
                  Learn more <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Industries Section */}
      <section id="industries" className="py-24 bg-foreground text-background">
        <div className="container">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div>
              <h2 className="text-4xl font-display font-bold mb-4">Industries We Serve</h2>
              <p className="text-background/70 text-lg max-w-xl">Tailored automation strategies for specific sector challenges.</p>
            </div>
            <Button variant="outline" className="border-background text-background hover:bg-background hover:text-foreground rounded-none font-display">
              View All Industries
            </Button>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { name: "Finance", desc: "Automate reconciliation, fraud detection, and reporting." },
              { name: "Healthcare", desc: "Streamline patient intake, scheduling, and records." },
              { name: "E-commerce", desc: "Optimize inventory, order fulfillment, and support." },
              { name: "Manufacturing", desc: "Connect supply chain data with production schedules." },
              { name: "Education", desc: "Simplify enrollment, grading, and student communication." },
              { name: "SMEs", desc: "Enterprise-grade automation scaled for growth businesses." }
            ].map((industry, i) => (
              <div key={i} className="group relative h-64 border border-background/20 p-8 flex flex-col justify-end hover:bg-background/5 transition-colors overflow-hidden">
                <div className="absolute top-0 right-0 p-4 opacity-20 group-hover:opacity-100 transition-opacity">
                  <ArrowRight className="w-6 h-6 -rotate-45 group-hover:rotate-0 transition-transform duration-300" />
                </div>
                <h3 className="text-2xl font-display font-bold mb-2">{industry.name}</h3>
                <p className="text-background/70">{industry.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-24 bg-background">
        <div className="container">
          <div className="text-center mb-20">
            <h2 className="text-4xl font-display font-bold mb-4">The Automade Methodology</h2>
            <p className="text-xl text-muted-foreground">A proven framework for digital transformation.</p>
          </div>

          <div className="relative">
            {/* Connecting Line */}
            <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-border -translate-y-1/2 hidden lg:block" />
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 relative">
              {[
                { step: "01", title: "Discover", desc: "We map your current workflows and identify bottlenecks." },
                { step: "02", title: "Analyze", desc: "AI analyzes data to find optimization opportunities." },
                { step: "03", title: "Design & Execute", desc: "We build and deploy custom automation pipelines." },
                { step: "04", title: "Train & Optimize", desc: "Continuous learning ensures the system improves over time." }
              ].map((item, i) => (
                <div key={i} className="bg-background relative z-10 flex flex-col items-center text-center group">
                  <div className="w-16 h-16 bg-white border-2 border-primary text-primary flex items-center justify-center font-display font-bold text-xl mb-6 group-hover:bg-primary group-hover:text-white transition-colors shadow-lg">
                    {item.step}
                  </div>
                  <h3 className="text-xl font-display font-bold mb-3">{item.title}</h3>
                  <p className="text-muted-foreground">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 bg-primary text-white relative overflow-hidden">
        <div className="absolute inset-0 grid-lines opacity-10" />
        <div className="container relative z-10 text-center">
          <h2 className="text-5xl md:text-6xl font-display font-bold mb-8 tracking-tight">
            Ready to move from<br />Handmade to Automade?
          </h2>
          <p className="text-xl text-blue-100 max-w-2xl mx-auto mb-12">
            Join forward-thinking companies that have already automated over 1 million hours of manual work.
          </p>
          <Link href="/dashboard">
            <Button size="lg" className="bg-accent hover:bg-accent/90 text-white font-display font-bold text-xl px-12 py-8 h-auto rounded-none shadow-xl hover:scale-105 transition-transform">
              Book Your Discovery Session
            </Button>
          </Link>
        </div>
      </section>
    </Layout>
  );
}

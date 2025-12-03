import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";

export default function Layout({ children }: { children: React.ReactNode }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [location] = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu when route changes
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location]);

  const navLinks = [
    { name: "Solutions", href: "/#solutions" },
    { name: "Industries", href: "/#industries" },
    { name: "Platform", href: "/#platform" },
    { name: "Pricing", href: "/pricing" },
    { name: "Resources", href: "/#resources" },
    { name: "About", href: "/#about" },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-background font-sans selection:bg-accent selection:text-accent-foreground">
      {/* Header */}
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b border-transparent",
          isScrolled ? "bg-background/95 backdrop-blur-sm border-border py-3" : "bg-transparent py-5"
        )}
      >
        <div className="container flex items-center justify-between">
          {/* Logo */}
          <Link href="/">
            <div className="flex items-center gap-2 group cursor-pointer">
              <div className="w-10 h-10 bg-primary flex items-center justify-center text-white font-display font-bold text-2xl rounded-none group-hover:bg-accent transition-colors">
                A
              </div>
              <span className="font-display font-bold text-xl tracking-tight text-foreground">
                Automade
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link key={link.name} href={link.href}>
                <div className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors font-display uppercase tracking-wide cursor-pointer">
                  {link.name}
                </div>
              </Link>
            ))}
          </nav>

          {/* CTA Buttons */}
          <div className="hidden lg:flex items-center gap-4">
            <Link href="/contact">
              <Button variant="ghost" className="font-display font-medium hover:text-primary hover:bg-primary/5 rounded-none">
                Contact Sales
              </Button>
            </Link>
            <Link href="/dashboard">
              <Button className="bg-accent hover:bg-accent/90 text-white font-display font-bold rounded-none shadow-sm">
                Book a Demo
              </Button>
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="lg:hidden p-2 text-foreground"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-background pt-24 px-6 lg:hidden flex flex-col gap-6 animate-in slide-in-from-top-10 duration-200">
          <nav className="flex flex-col gap-6">
            {navLinks.map((link) => (
              <Link key={link.name} href={link.href}>
                <div className="text-2xl font-display font-bold text-foreground hover:text-primary border-b border-border pb-2 cursor-pointer">
                  {link.name}
                </div>
              </Link>
            ))}
          </nav>
          <div className="flex flex-col gap-4 mt-4">
            <Link href="/contact">
              <Button variant="outline" className="w-full justify-center py-6 text-lg font-display rounded-none border-2">
                Contact Sales
              </Button>
            </Link>
            <Link href="/dashboard">
              <Button className="w-full justify-center py-6 text-lg font-display bg-accent hover:bg-accent/90 text-white rounded-none">
                Book a Demo
              </Button>
            </Link>
          </div>
        </div>
      )}

      {/* Main Content */}
      <main className="flex-grow pt-20">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-foreground text-background py-16 border-t border-border/10">
        <div className="container grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div className="flex flex-col gap-6">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-background flex items-center justify-center text-foreground font-display font-bold text-xl rounded-none">
                A
              </div>
              <span className="font-display font-bold text-xl tracking-tight text-background">
                Automade
              </span>
            </div>
            <p className="text-background/70 max-w-xs leading-relaxed">
              From Handmade to Automade. Intelligent automation that makes human effort optional in every facet of business.
            </p>
            <div className="flex gap-4 mt-2">
              {/* Social Icons Placeholder */}
              {['Twitter', 'LinkedIn', 'Facebook', 'YouTube'].map((social) => (
                <a key={social} href="#" className="w-10 h-10 border border-background/20 flex items-center justify-center hover:bg-background hover:text-foreground transition-colors rounded-none">
                  <span className="sr-only">{social}</span>
                  <div className="w-4 h-4 bg-current opacity-50" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-display font-bold text-lg mb-6 text-accent">Solutions</h4>
            <ul className="space-y-4">
              {['Process Automation', 'Marketing Automation', 'HR & Operations', 'Customer Support'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-background/70 hover:text-white transition-colors hover:underline decoration-accent underline-offset-4">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display font-bold text-lg mb-6 text-accent">Company</h4>
            <ul className="space-y-4">
              {['About Us', 'Careers', 'Blog', 'Press', 'Contact'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-background/70 hover:text-white transition-colors hover:underline decoration-accent underline-offset-4">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display font-bold text-lg mb-6 text-accent">Legal</h4>
            <ul className="space-y-4">
              {['Privacy Policy', 'Terms of Service', 'Cookie Policy', 'Security'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-background/70 hover:text-white transition-colors hover:underline decoration-accent underline-offset-4">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="container mt-16 pt-8 border-t border-background/10 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-background/50 font-mono">
          <p>&copy; {new Date().getFullYear()} Automade Inc. All rights reserved.</p>
          <p>Designed by Manus AI</p>
        </div>
      </footer>
    </div>
  );
}

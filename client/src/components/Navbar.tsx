import { useState, useEffect } from "react";
import { Link } from "wouter";
import { Menu, X, HardHat } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Services", href: "#services" },
    { name: "Projects", href: "#projects" },
    { name: "Why Us", href: "#why-us" },
    { name: "Contact", href: "#contact" },
  ];

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.querySelector(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setIsOpen(false);
    }
  };

  return (
    <nav
      className={cn(
        "fixed w-full z-50 transition-all duration-300",
        scrolled ? "bg-white/95 backdrop-blur-md shadow-md py-4" : "bg-transparent py-6"
      )}
    >
      <div className="container-padding flex justify-between items-center">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <div className="bg-accent p-2 rounded-lg group-hover:bg-accent/90 transition-colors">
            <HardHat className="h-6 w-6 text-primary" />
          </div>
          <span className={cn(
            "font-display font-bold text-2xl tracking-tighter uppercase",
            scrolled ? "text-primary" : "text-white shadow-sm"
          )}>
            Apex<span className="text-accent">Construct</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={(e) => scrollToSection(e, link.href)}
              className={cn(
                "font-medium text-sm uppercase tracking-wide transition-colors hover:text-accent",
                scrolled ? "text-primary" : "text-white/90"
              )}
            >
              {link.name}
            </a>
          ))}
          <Button 
            className="bg-accent text-primary hover:bg-accent/90 font-bold uppercase tracking-wide"
            onClick={() => document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })}
          >
            Get a Quote
          </Button>
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden text-primary"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? (
            <X className={cn("h-8 w-8", scrolled ? "text-primary" : "text-white")} />
          ) : (
            <Menu className={cn("h-8 w-8", scrolled ? "text-primary" : "text-white")} />
          )}
        </button>
      </div>

      {/* Mobile Nav Menu */}
      {isOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-white shadow-lg border-t animate-in slide-in-from-top-5 fade-in duration-200">
          <div className="flex flex-col p-6 gap-4">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => scrollToSection(e, link.href)}
                className="text-primary font-bold text-lg uppercase py-2 border-b border-gray-100 hover:text-accent transition-colors"
              >
                {link.name}
              </a>
            ))}
            <Button 
              className="w-full bg-accent text-primary hover:bg-accent/90 font-bold uppercase mt-4"
              onClick={() => {
                document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
                setIsOpen(false);
              }}
            >
              Get a Quote
            </Button>
          </div>
        </div>
      )}
    </nav>
  );
}

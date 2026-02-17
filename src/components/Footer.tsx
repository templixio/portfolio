import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Github, Linkedin, Mail, Heart } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const Footer = () => {
  const footerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(footerRef.current, {
        scrollTrigger: {
          trigger: footerRef.current,
          start: "top 90%",
          toggleActions: "play none none none",
        },
        y: 40,
        opacity: 0,
        filter: "blur(8px)",
        duration: 0.8,
        ease: "power2.out",
      });
    }, footerRef);

    return () => ctx.revert();
  }, []);

  return (
    <footer ref={footerRef} className="relative border-t border-border py-12 px-6 md:px-12">
      <div className="glow-orb w-[200px] h-[200px] bottom-0 left-1/2 -translate-x-1/2"
        style={{ background: "hsl(263 90% 65% / 0.05)" }} />

      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 relative z-10">
        <a href="#home" className="font-display font-bold text-lg neon-text">devNexus</a>

        <div className="flex gap-6">
          {["Home", "About", "Projects", "Contact"].map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              {item}
            </a>
          ))}
        </div>

        <div className="flex gap-3">
          {[Github, Linkedin, Mail].map((Icon, i) => (
            <a key={i} href="#" className="text-muted-foreground hover:text-primary transition-colors">
              <Icon size={18} />
            </a>
          ))}
        </div>
      </div>

      <p className="text-center text-xs text-muted-foreground mt-8 flex items-center justify-center gap-1">
        © 2026 devNexus. Built with <Heart size={12} className="text-primary" /> and code.
      </p>
    </footer>
  );
};

export default Footer;

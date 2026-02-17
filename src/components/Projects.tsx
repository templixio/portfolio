import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ExternalLink } from "lucide-react";

import project1 from "@/assets/project-1.jpg";
import project2 from "@/assets/project-2.jpg";
import project3 from "@/assets/project-3.jpg";
import project4 from "@/assets/project-4.jpg";
import project5 from "@/assets/project-5.jpg";

gsap.registerPlugin(ScrollTrigger);

const projects = [
  {
    title: "AI SaaS Dashboard",
    desc: "AI-powered analytics platform with real-time data visualization and intelligent insights.",
    tech: ["React", "GSAP", "Node.js"],
    img: project1,
    cta: "View Project",
  },
  {
    title: "Luxury E-Commerce Website",
    desc: "Modern e-commerce platform with immersive product interactions.",
    tech: ["Next.js", "Stripe", "Tailwind"],
    img: project2,
    cta: "Explore Store",
  },
  {
    title: "Crypto Landing Page",
    desc: "High-converting Web3 landing page with smooth scroll animations.",
    tech: ["Web3.js", "GSAP"],
    img: project3,
    cta: "Launch App",
  },
  {
    title: "3D Interactive Portfolio",
    desc: "Interactive 3D portfolio experience powered by WebGL.",
    tech: ["Three.js", "GSAP"],
    img: project4,
    cta: "View Live",
  },
  {
    title: "Branding Agency Website",
    desc: "Minimal premium agency website with smooth transitions.",
    tech: ["HTML", "CSS", "JavaScript"],
    img: project5,
    cta: "Preview",
  },
];

const Projects = () => {
  const sectionRef = useRef<HTMLElement>(null);

  // Debug: Log when component mounts
  useEffect(() => {
    console.log('Projects component mounted');
    console.log('Number of projects:', projects.length);
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Set initial state
      gsap.set(".project-card", {
        opacity: 1,
        y: 0,
        scale: 1,
        filter: "blur(0px)",
      });

      // Animate from initial state
      gsap.from(".project-card", {
        scrollTrigger: {
          trigger: ".projects-grid",
          start: "top 85%",
          toggleActions: "play none none reverse",
        },
        y: 80,
        opacity: 0,
        scale: 0.95,
        filter: "blur(8px)",
        stagger: 0.2,
        duration: 0.9,
        ease: "power3.out",
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="projects" ref={sectionRef} className="section-padding relative overflow-hidden">
      <div className="glow-orb w-[400px] h-[400px] top-1/2 left-0 -translate-y-1/2 -z-10"
        style={{ background: "hsl(263 90% 65% / 0.06)" }} />

      <div className="max-w-7xl mx-auto relative z-10">
        <h2 className="text-3xl md:text-5xl font-display font-bold text-center mb-4">
          Featured <span className="neon-text">Projects</span>
        </h2>
        <p className="text-muted-foreground text-center mb-16 max-w-lg mx-auto">
          A collection of projects that showcase my passion for building cutting-edge web experiences.
        </p>

        <div className="projects-grid grid md:grid-cols-2 lg:grid-cols-3 gap-8" style={{ minHeight: '400px' }}>
          {projects.map((project, i) => (
            <div
              key={i}
              className="project-card rounded-2xl overflow-hidden group cursor-pointer transition-all duration-500 hover:-translate-y-2 hover:scale-[1.02]"
              style={{ 
                opacity: 1, 
                visibility: 'visible',
                background: 'linear-gradient(135deg, hsl(230 25% 10% / 0.8), hsl(230 25% 7% / 0.6))',
                backdropFilter: 'blur(20px)',
                border: '1px solid hsl(230 20% 18% / 0.5)',
                boxShadow: '0 8px 32px hsl(0 0% 0% / 0.4)',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.boxShadow = '0 0 20px hsl(263 90% 65% / 0.3), 0 0 60px hsl(263 90% 65% / 0.1), 0 8px 32px hsl(0 0% 0% / 0.4)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.boxShadow = '0 8px 32px hsl(0 0% 0% / 0.4)';
              }}
            >
              <div className="relative h-52 overflow-hidden">
                <img
                  src={project.img}
                  alt={project.title}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent opacity-60" />
              </div>

              <div className="p-6">
                <h3 className="font-display font-semibold text-lg mb-2 text-foreground group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
                  {project.desc}
                </p>
                <div className="flex flex-wrap gap-2 mb-5">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="text-xs px-2.5 py-1 rounded-full"
                      style={{
                        background: "hsl(var(--neon-violet) / 0.1)",
                        color: "hsl(var(--neon-violet))",
                        border: "1px solid hsl(var(--neon-violet) / 0.2)",
                      }}
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <button className="btn-outline-neon !px-5 !py-2 text-xs flex items-center gap-2">
                  {project.cta} <ExternalLink size={12} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;

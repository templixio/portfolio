import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Code2, Palette, Cpu, Layers, Sparkles, GitBranch, Wind, Smartphone, Box } from "lucide-react";
import profileImg from "@/assets/profile.jpg";

gsap.registerPlugin(ScrollTrigger);

const skills = [
  { name: "HTML5", icon: Code2 },
  { name: "CSS3", icon: Palette },
  { name: "JavaScript", icon: Code2 },
  { name: "React", icon: Layers },
  { name: "GSAP", icon: Sparkles },
  { name: "Node.js", icon: Cpu },
  { name: "Three.js", icon: Box },
  { name: "Git", icon: GitBranch },
  { name: "Tailwind CSS", icon: Wind },
  { name: "Responsive Design", icon: Smartphone },
];

const About = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const skillsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(imageRef.current, {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
          toggleActions: "play none none none",
        },
        x: -80,
        opacity: 0,
        filter: "blur(10px)",
        duration: 1,
        ease: "power3.out",
      });

      gsap.from(contentRef.current, {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
          toggleActions: "play none none none",
        },
        y: 60,
        opacity: 0,
        filter: "blur(10px)",
        duration: 1,
        delay: 0.2,
        ease: "power3.out",
      });

      gsap.from(".skill-card", {
        scrollTrigger: {
          trigger: skillsRef.current,
          start: "top 85%",
          toggleActions: "play none none none",
        },
        y: 40,
        opacity: 0,
        scale: 0.95,
        stagger: 0.08,
        duration: 0.6,
        ease: "power2.out",
        clearProps: "all",
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="about" ref={sectionRef} className="section-padding relative overflow-hidden">
      <div className="glow-orb w-[300px] h-[300px] -top-20 right-0" style={{ background: "hsl(190 100% 50% / 0.06)" }} />

      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-5xl font-display font-bold text-center mb-16">
          About <span className="neon-text">Me</span>
        </h2>

        <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center mb-16">
          {/* Profile image */}
          <div ref={imageRef} className="flex justify-center">
            <div className="relative group">
              <div className="absolute -inset-1 rounded-full opacity-60 group-hover:opacity-100 transition-opacity duration-500"
                style={{ background: "var(--gradient-neon)", filter: "blur(15px)" }} />
              <img
                src={profileImg}
                alt="devNexus profile"
                className="relative w-56 h-56 md:w-72 md:h-72 rounded-full object-cover border-2 border-border transition-transform duration-500 group-hover:scale-105 group-hover:rotate-2"
              />
            </div>
          </div>

          {/* Bio */}
          <div ref={contentRef}>
            <p className="text-muted-foreground text-lg leading-relaxed mb-10">
              I'm a passionate full-stack developer specializing in building exceptional digital
              experiences. With expertise in modern web technologies, I create performant,
              accessible, and visually stunning applications that push the boundaries of what's
              possible on the web.
            </p>

            {/* Core Skills Section */}
            <div>
              <h3 className="text-xl md:text-2xl font-display font-semibold mb-6 text-foreground">
                Core <span className="neon-text">Skills</span>
              </h3>
              
              <div ref={skillsRef} className="skill-grid grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                {skills.map((skill) => (
                  <div
                    key={skill.name}
                    className="skill-card glass rounded-2xl p-5 flex flex-col items-center justify-center hover:neon-glow transition-all duration-300 group cursor-default hover:scale-105 min-h-[100px]"
                  >
                    <skill.icon className="w-8 h-8 mb-3 text-primary group-hover:text-accent transition-colors" strokeWidth={1.5} />
                    <span className="text-sm text-foreground group-hover:text-primary transition-colors font-medium text-center">
                      {skill.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;

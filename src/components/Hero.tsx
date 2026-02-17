import { useEffect, useRef } from "react";
import gsap from "gsap";

const Hero = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const tl = gsap.timeline({ delay: 3.2 });

    tl.from(headlineRef.current, {
      opacity: 0,
      y: 60,
      filter: "blur(15px)",
      duration: 1,
      ease: "power3.out",
    })
    .from(subtitleRef.current, {
      opacity: 0,
      y: 40,
      filter: "blur(10px)",
      duration: 0.8,
      ease: "power3.out",
    }, "-=0.5")
    .from(ctaRef.current, {
      opacity: 0,
      y: 30,
      duration: 0.6,
      ease: "power2.out",
    }, "-=0.3");

    // Floating orbs
    gsap.to(".hero-orb", {
      y: -20,
      duration: 3,
      repeat: -1,
      yoyo: true,
      ease: "power1.inOut",
      stagger: 0.5,
    });

    return () => { tl.kill(); };
  }, []);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative h-screen overflow-hidden"
    >
      {/* Spline 3D — full-screen background */}
      <div className="absolute inset-0 z-0">
        <spline-viewer
          url="https://prod.spline.design/WwcvSh8ZZkZ3O9WM/scene.splinecode"
          style={{ width: "100%", height: "100%" }}
        />
      </div>

      {/* Dark overlay for readability */}
      <div className="absolute inset-0 z-[1]" style={{
        background: "linear-gradient(180deg, hsl(230 25% 3% / 0.5) 0%, hsl(230 25% 3% / 0.7) 60%, hsl(230 25% 3% / 0.95) 100%)"
      }} />

      {/* Glow orbs */}
      <div className="hero-orb glow-orb w-[300px] h-[300px] top-[20%] left-[10%] z-[1]"
        style={{ background: "hsl(263 90% 65% / 0.1)" }} />
      <div className="hero-orb glow-orb w-[200px] h-[200px] bottom-[20%] right-[20%] z-[1]"
        style={{ background: "hsl(190 100% 50% / 0.08)" }} />
      <div className="hero-orb glow-orb w-[150px] h-[150px] top-[60%] left-[30%] z-[1]"
        style={{ background: "hsl(330 100% 65% / 0.06)" }} />

      {/* Hero content — on top */}
      <div className="relative z-[2] flex items-center h-full max-w-7xl mx-auto px-6 md:px-12">
        <div>
          <h1
            ref={headlineRef}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-display font-bold leading-[1.1] mb-6"
          >
            Hi, I'm{" "}
            <span className="neon-text">devNexus</span>
            <br />
            <span className="text-foreground">Web Developer</span>
          </h1>

          <p
            ref={subtitleRef}
            className="text-lg md:text-xl text-muted-foreground max-w-lg mb-10 leading-relaxed"
          >
            Crafting immersive digital experiences with modern web technologies.
          </p>

          <div ref={ctaRef} className="flex flex-wrap gap-4">
            <a href="#contact" className="btn-neon text-base">
              Hire Me
            </a>
            <a href="#projects" className="btn-outline-neon text-base">
              View Work
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

const Preloader = ({ onComplete }: { onComplete: () => void }) => {
  const preloaderRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLHeadingElement>(null);
  const subtextRef = useRef<HTMLParagraphElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const tl = gsap.timeline();

    // Animate text in
    tl.from(textRef.current, {
      opacity: 0,
      y: 30,
      filter: "blur(10px)",
      duration: 0.8,
      ease: "power3.out",
    })
    .from(subtextRef.current, {
      opacity: 0,
      y: 20,
      duration: 0.5,
      ease: "power2.out",
    }, "-=0.3");

    // Progress bar
    tl.to(progressRef.current, {
      width: "100%",
      duration: 2,
      ease: "power2.out",
      onUpdate: function() {
        setProgress(Math.round(this.progress() * 100));
      },
    }, "-=0.2");

    // Exit
    tl.to(subtextRef.current, { opacity: 0, duration: 0.3 }, "+=0.2")
      .to(progressRef.current?.parentElement!, { opacity: 0, y: -10, duration: 0.4 }, "-=0.2")
      .to(preloaderRef.current, {
        opacity: 0,
        scale: 0.95,
        filter: "blur(10px)",
        duration: 0.8,
        ease: "power3.inOut",
        onComplete: () => {
          if (preloaderRef.current) {
            preloaderRef.current.style.display = "none";
          }
          onComplete();
        },
      }, "-=0.2");

    return () => { tl.kill(); };
  }, [onComplete]);

  return (
    <div
      ref={preloaderRef}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center"
      style={{ background: "linear-gradient(180deg, hsl(230 25% 3%) 0%, hsl(230 30% 6%) 50%, hsl(263 30% 8%) 100%)" }}
    >
      {/* Ambient glow */}
      <div className="glow-orb w-[400px] h-[400px] top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 animate-pulse-glow"
        style={{ background: "hsl(263 90% 65% / 0.15)" }}
      />

      <h1
        ref={textRef}
        className="text-5xl md:text-7xl font-bold font-display tracking-tight neon-text mb-4 relative z-10"
      >
        devNexus
      </h1>

      <p ref={subtextRef} className="text-muted-foreground text-sm tracking-[0.3em] uppercase mb-12 relative z-10">
        Loading Experience
      </p>

      <div className="relative z-10 w-64 md:w-80">
        <div className="h-[2px] w-full rounded-full overflow-hidden" style={{ background: "hsl(230 20% 15%)" }}>
          <div
            ref={progressRef}
            className="h-full rounded-full"
            style={{
              width: "0%",
              background: "linear-gradient(90deg, hsl(263 90% 65%), hsl(190 100% 50%))",
              boxShadow: "0 0 10px hsl(263 90% 65% / 0.5)",
            }}
          />
        </div>
        <p className="text-center text-xs text-muted-foreground mt-3 tabular-nums">{progress}%</p>
      </div>
    </div>
  );
};

export default Preloader;

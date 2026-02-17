import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Github, Linkedin, Mail, Send } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const Contact = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".contact-field", {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
          toggleActions: "play none none none",
        },
        x: -40,
        opacity: 0,
        stagger: 0.15,
        duration: 0.7,
        ease: "power2.out",
      });

      gsap.from(".contact-info", {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
          toggleActions: "play none none none",
        },
        x: 40,
        opacity: 0,
        duration: 0.8,
        delay: 0.3,
        ease: "power2.out",
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Placeholder
    alert("Message sent! (Demo only)");
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <section id="contact" ref={sectionRef} className="section-padding relative overflow-hidden">
      <div className="glow-orb w-[300px] h-[300px] bottom-0 right-[10%]"
        style={{ background: "hsl(190 100% 50% / 0.06)" }} />

      <div className="max-w-5xl mx-auto">
        <h2 className="text-3xl md:text-5xl font-display font-bold text-center mb-4">
          Get In <span className="neon-text">Touch</span>
        </h2>
        <p className="text-muted-foreground text-center mb-16 max-w-md mx-auto">
          Have a project in mind? Let's work together to create something extraordinary.
        </p>

        <div className="grid md:grid-cols-5 gap-12">
          {/* Form */}
          <form onSubmit={handleSubmit} className="md:col-span-3 space-y-5">
            <div className="contact-field">
              <input
                type="text"
                placeholder="Your Name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="input-glass"
                required
                maxLength={100}
              />
            </div>
            <div className="contact-field">
              <input
                type="email"
                placeholder="Your Email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="input-glass"
                required
                maxLength={255}
              />
            </div>
            <div className="contact-field">
              <textarea
                placeholder="Your Message"
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                rows={5}
                className="input-glass resize-none"
                required
                maxLength={1000}
              />
            </div>
            <div className="contact-field">
              <button type="submit" className="btn-neon flex items-center gap-2">
                <Send size={16} /> Send Message
              </button>
            </div>
          </form>

          {/* Info */}
          <div className="contact-info md:col-span-2 flex flex-col justify-center gap-6">
            <div className="glass rounded-xl p-6">
              <h3 className="font-display font-semibold text-lg mb-4 text-foreground">Connect</h3>
              <div className="flex gap-4">
                {[
                  { icon: Github, href: "#", label: "GitHub" },
                  { icon: Linkedin, href: "#", label: "LinkedIn" },
                  { icon: Mail, href: "mailto:hello@devnexus.dev", label: "Email" },
                ].map(({ icon: Icon, href, label }) => (
                  <a
                    key={label}
                    href={href}
                    aria-label={label}
                    className="w-12 h-12 rounded-xl glass flex items-center justify-center text-muted-foreground hover:text-primary hover:neon-glow transition-all duration-300"
                  >
                    <Icon size={20} />
                  </a>
                ))}
              </div>
            </div>

            <div className="glass rounded-xl p-6">
              <h3 className="font-display font-semibold text-lg mb-2 text-foreground">Location</h3>
              <p className="text-muted-foreground text-sm">Available Worldwide · Remote</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;

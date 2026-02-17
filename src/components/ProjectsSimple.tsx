import { ExternalLink } from "lucide-react";

import project1 from "@/assets/project-1.jpg";
import project2 from "@/assets/project-2.jpg";
import project3 from "@/assets/project-3.jpg";
import project4 from "@/assets/project-4.jpg";
import project5 from "@/assets/project-5.jpg";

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

const ProjectsSimple = () => {
  return (
    <section 
      id="projects" 
      className="section-padding relative overflow-hidden"
      style={{ minHeight: '100vh' }}
    >
      <div className="max-w-7xl mx-auto relative z-10">
        <h2 className="text-3xl md:text-5xl font-display font-bold text-center mb-4">
          Featured <span className="neon-text">Projects</span>
        </h2>
        <p className="text-muted-foreground text-center mb-16 max-w-lg mx-auto">
          A collection of projects that showcase my passion for building cutting-edge web experiences.
        </p>

        <div className="projects-grid grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, i) => (
            <div
              key={i}
              className="project-card rounded-2xl overflow-hidden group cursor-pointer transition-all duration-500 hover:-translate-y-2 hover:scale-[1.02]"
              style={{ 
                background: 'linear-gradient(135deg, rgba(26, 26, 46, 0.9), rgba(20, 20, 36, 0.8))',
                backdropFilter: 'blur(20px)',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                boxShadow: '0 8px 32px rgba(0, 0, 0, 0.4)',
              }}
            >
              <div className="relative h-52 overflow-hidden bg-gray-800">
                <img
                  src={project.img}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  onError={(e) => {
                    console.error('Image failed to load:', project.img);
                    e.currentTarget.style.display = 'none';
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              </div>

              <div className="p-6">
                <h3 className="font-display font-semibold text-lg mb-2 text-white group-hover:text-purple-400 transition-colors">
                  {project.title}
                </h3>
                <p className="text-sm text-gray-400 mb-4 leading-relaxed">
                  {project.desc}
                </p>
                <div className="flex flex-wrap gap-2 mb-5">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="text-xs px-2.5 py-1 rounded-full"
                      style={{
                        background: "rgba(168, 85, 247, 0.1)",
                        color: "#a855f7",
                        border: "1px solid rgba(168, 85, 247, 0.2)",
                      }}
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <button className="px-5 py-2 text-xs flex items-center gap-2 rounded-xl transition-all duration-300"
                  style={{
                    color: "#a855f7",
                    border: "1px solid rgba(168, 85, 247, 0.5)",
                    boxShadow: "0 0 15px rgba(168, 85, 247, 0.2)",
                  }}
                >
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

export default ProjectsSimple;

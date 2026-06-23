import { motion, useInView, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useRef, useState } from "react";
import { Eye, Code, ExternalLink, X, User, TrendingUp, ArrowUpRight, Sparkles, Github, Brain, Target, Lightbulb, Rocket } from "lucide-react";
import { Button } from "@/components/ui/button";

const projects = [
  {
    title: "AgriForecast",
    subtitle: "Crop Yield AI",
    role: "Backend",
    impact: "92% Accuracy",
    problem: "Farmers in Odisha lack accurate crop yield predictions, leading to poor planning and financial losses.",
    solution: "Built an ML platform using soil & weather data to predict yields, helping farmers make data-driven decisions.",
    outcome: "Achieved 92% prediction accuracy, selected as SIH 2025 Grand Finalist among thousands of teams.",
    description: "Government of Odisha SIH Problem Statement. An AI platform predicting crop yields using soil & weather data to optimize farming strategies.",
    tech: ["Python", "Scikit-Learn", "Flask", "React"],
    preview: "ML-powered crop prediction platform",
    github: "https://github.com/Balamurugan1503/AGRI",
    live: "https://agri-m0lqeegc8-balamurugan-gs-projects.vercel.app/",
    featured: true,
    usesAI: true,
    aiDetails: "Scikit-Learn for regression models, feature engineering on agricultural data",
    color: "from-primary/20 to-primary/5"
  },
  {
    title: "Water Reuse",
    subtitle: "Digital Twin",
    role: "Frontend Lead",
    impact: "3D Simulation",
    problem: "Industries struggle to visualize complex wastewater treatment processes for reuse optimization.",
    solution: "Created an interactive 3D digital twin simulating all treatment stages with real-time data visualization.",
    outcome: "Enabled stakeholders to understand and optimize water reuse potential through immersive visualization.",
    description: "Interactive 3D simulation of primary, secondary, and tertiary wastewater treatment stages to visualize reuse potential for industries.",
    tech: ["Three.js", "WebGL", "Data Viz"],
    preview: "Interactive 3D water treatment simulation",
    github: "#",
    live: "#",
    featured: true,
    usesAI: false,
    color: "from-primary/15 to-accent/5"
  },
  {
    title: "Cinema Booking",
    subtitle: "Engine",
    role: "Full Stack",
    impact: "Real-time",
    problem: "Traditional booking systems face race conditions and slow response times during peak hours.",
    solution: "Engineered a high-concurrency system with real-time seat locking and optimized database queries.",
    outcome: "Achieved sub-200ms response times and zero booking conflicts through transaction management.",
    description: "High-concurrency booking system handling real-time seat locking and payments. Optimized SQL queries for sub-200ms response time.",
    tech: ["SQL", "Node.js", "REST API"],
    preview: "Real-time cinema booking system",
    github: "#",
    live: "#",
    featured: false,
    usesAI: false,
    color: "from-primary/10 to-muted/5"
  }, {
    title: "Fasal Sahayak",
    subtitle: "Crop Yield AI",
    role: "ML Engineer",
    impact: "92% Accuracy",
    problem: "Farmers in Odisha lack accurate crop yield predictions, leading to poor planning and financial losses.",
    solution: "Built an ML platform using soil & weather data to predict yields, helping farmers make data-driven decisions.",
    outcome: "Achieved 92% prediction accuracy, selected as SIH 2025 Grand Finalist among thousands of teams.",
    description: "Government of Odisha SIH Problem Statement. An AI platform predicting crop yields using soil & weather data to optimize farming strategies.",
    tech: ["Python", "Scikit-Learn", "Flask", "React"],
    preview: "ML-powered crop prediction platform",
    github: "#",
    live: "#",
    featured: true,
    usesAI: true,
    aiDetails: "Scikit-Learn for regression models, feature engineering on agricultural data",
    color: "from-primary/20 to-primary/5"
  }
];

const Projects = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [selectedProject, setSelectedProject] = useState<typeof projects[0] | null>(null);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  // Mouse tracking for 3D tilt effect
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    mouseX.set((e.clientX - centerX) / 20);
    mouseY.set((e.clientY - centerY) / 20);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
    setHoveredIndex(null);
  };

  return (
    <section id="projects" className="py-32 relative overflow-hidden" ref={ref}>
      {/* Animated background elements */}
      <motion.div
        className="absolute right-0 bottom-0 w-96 h-96 bg-primary/5 morph-shape animate-blob -z-10"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={isInView ? { opacity: 1, scale: 1 } : {}}
        transition={{ duration: 1 }}
      />
      <motion.div
        className="absolute left-10 top-20 w-32 h-32 border border-primary/10 rounded-full animate-spin-slower -z-10"
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : {}}
        transition={{ delay: 0.5 }}
      />

      <div className="container">
        <motion.div
          className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-20"
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <div>
            <motion.span
              className="text-primary text-sm font-medium tracking-widest uppercase mb-4 inline-flex items-center gap-2"
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ delay: 0.2 }}
            >
              <motion.span
                className="w-8 h-[2px] bg-primary origin-left"
                initial={{ scaleX: 0 }}
                animate={isInView ? { scaleX: 1 } : {}}
                transition={{ delay: 0.4, duration: 0.6 }}
              />
              Portfolio
            </motion.span>
            <div className="overflow-hidden">
              <motion.h2
                className="font-display text-4xl md:text-5xl lg:text-6xl font-bold"
                initial={{ y: "100%", rotateX: -80 }}
                animate={isInView ? { y: 0, rotateX: 0 } : {}}
                transition={{ delay: 0.3, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              >
                Featured Projects
              </motion.h2>
            </div>
          </div>
          <motion.p
            className="text-muted-foreground max-w-md"
            initial={{ opacity: 0, x: 30, filter: "blur(10px)" }}
            animate={isInView ? { opacity: 1, x: 0, filter: "blur(0px)" } : {}}
            transition={{ delay: 0.5, duration: 0.6 }}
          >
            Real-world solutions built for impact. Each project tackles a unique challenge.
          </motion.p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              className="group relative bg-card border border-border rounded-3xl overflow-hidden cursor-pointer"
              initial={{ opacity: 0, y: 60, rotateX: -10 }}
              animate={isInView ? { opacity: 1, y: 0, rotateX: 0 } : {}}
              transition={{ delay: 0.3 + index * 0.15, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              onMouseMove={handleMouseMove}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={handleMouseLeave}
              onClick={() => setSelectedProject(project)}
              whileHover={{ y: -10 }}
              style={{
                transformStyle: "preserve-3d",
                rotateX: hoveredIndex === index ? mouseY : 0,
                rotateY: hoveredIndex === index ? mouseX : 0,
              }}
            >
              {/* Animated gradient background */}
              <motion.div
                className={`absolute inset-0 bg-gradient-to-br ${project.color}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: hoveredIndex === index ? 1 : 0 }}
                transition={{ duration: 0.5 }}
              />

              {/* Spotlight effect following mouse */}
              {hoveredIndex === index && (
                <motion.div
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background: `radial-gradient(circle at ${mouseX.get() * 20 + 50}% ${mouseY.get() * 20 + 50}%, hsl(var(--primary) / 0.15), transparent 50%)`,
                  }}
                />
              )}

              {/* Project number with animation */}
              <motion.span
                className="absolute top-6 right-6 text-8xl font-display font-bold text-muted-foreground/5 group-hover:text-primary/10 transition-colors duration-500"
                animate={hoveredIndex === index ? { scale: 1.2, rotate: 5, y: -10 } : { scale: 1, rotate: 0, y: 0 }}
                transition={{ duration: 0.4 }}
              >
                0{index + 1}
              </motion.span>

              {/* Floating particles on hover */}
              {hoveredIndex === index && (
                <>
                  {[...Array(5)].map((_, i) => (
                    <motion.div
                      key={i}
                      className="absolute w-1 h-1 bg-primary rounded-full"
                      initial={{
                        x: Math.random() * 200,
                        y: Math.random() * 200,
                        opacity: 0
                      }}
                      animate={{
                        y: [null, -50],
                        opacity: [0, 1, 0],
                        scale: [0, 1, 0]
                      }}
                      transition={{
                        duration: 1.5,
                        repeat: Infinity,
                        delay: i * 0.2
                      }}
                    />
                  ))}
                </>
              )}

              {/* Content */}
              <div className="p-8 relative z-10" style={{ transform: "translateZ(20px)" }}>
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <motion.h3
                      className="font-display text-2xl font-bold group-hover:text-primary transition-colors duration-300"
                      animate={hoveredIndex === index ? { x: 10 } : { x: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      {project.title}
                    </motion.h3>
                    <motion.p
                      className="text-muted-foreground"
                      animate={hoveredIndex === index ? { x: 5 } : { x: 0 }}
                      transition={{ duration: 0.3, delay: 0.05 }}
                    >
                      {project.subtitle}
                    </motion.p>
                  </div>
                  <motion.div
                    className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300"
                    animate={hoveredIndex === index ? { rotate: 45, scale: 1.1 } : { rotate: 0, scale: 1 }}
                    whileHover={{ scale: 1.2 }}
                  >
                    <ArrowUpRight className="h-5 w-5" />
                  </motion.div>
                </div>

                {/* Meta badges with stagger */}
                <div className="flex flex-wrap items-center gap-2 mb-6">
                  <motion.span
                    className="flex items-center gap-1.5 text-sm font-medium text-primary"
                    initial={{ opacity: 0, x: -10 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: 0.5 + index * 0.1 }}
                    whileHover={{ scale: 1.05, x: 3 }}
                  >
                    <User className="h-4 w-4" />
                    {project.role}
                  </motion.span>
                  <motion.span
                    className="flex items-center gap-1.5 text-sm font-medium text-success bg-success-bg px-2 py-0.5 rounded"
                    initial={{ opacity: 0, x: -10 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: 0.6 + index * 0.1 }}
                    whileHover={{ scale: 1.05, x: 3 }}
                  >
                    <TrendingUp className="h-3 w-3" />
                    {project.impact}
                  </motion.span>
                  {project.usesAI && (
                    <motion.span
                      className="flex items-center gap-1.5 text-xs font-semibold bg-primary/10 text-primary px-2 py-0.5 rounded"
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={isInView ? { opacity: 1, scale: 1 } : {}}
                      transition={{ delay: 0.7 + index * 0.1 }}
                      whileHover={{ scale: 1.1 }}
                    >
                      <Brain className="h-3 w-3" />
                      AI Powered
                    </motion.span>
                  )}
                </div>

                <motion.p
                  className="text-muted-foreground mb-6 line-clamp-2 group-hover:text-foreground/80 transition-colors"
                  initial={{ opacity: 0, y: 10 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.4 + index * 0.1 }}
                >
                  {project.description}
                </motion.p>

                {/* Tech stack with enhanced animation */}
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((tech, techIndex) => (
                    <motion.span
                      key={tech}
                      className="px-3 py-1 text-xs font-semibold bg-primary/10 text-primary rounded-full"
                      initial={{ opacity: 0, scale: 0.8, y: 10 }}
                      animate={isInView ? { opacity: 1, scale: 1, y: 0 } : {}}
                      transition={{ delay: 0.6 + index * 0.1 + techIndex * 0.05, duration: 0.4 }}
                      whileHover={{
                        scale: 1.15,
                        backgroundColor: "hsl(var(--primary))",
                        color: "hsl(var(--primary-foreground))",
                        y: -3
                      }}
                    >
                      {tech}
                    </motion.span>
                  ))}
                </div>
              </div>

              {/* Animated bottom border */}
              <motion.div
                className="absolute bottom-0 left-0 h-1 bg-gradient-to-r from-primary via-primary to-transparent"
                initial={{ width: 0 }}
                animate={hoveredIndex === index ? { width: "100%" } : { width: 0 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              />

              {/* Corner glow effect */}
              <motion.div
                className="absolute -bottom-20 -right-20 w-40 h-40 bg-primary/10 rounded-full blur-3xl"
                animate={hoveredIndex === index ? { opacity: 1, scale: 1.2 } : { opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.4 }}
              />
            </motion.div>
          ))}
        </div>
      </div>

      {/* Enhanced Modal */}
      {selectedProject && (
        <motion.div
          className="fixed inset-0 bg-foreground/60 backdrop-blur-md z-50 flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setSelectedProject(null)}
        >
          <motion.div
            className="bg-card w-full max-w-2xl rounded-3xl shadow-2xl overflow-hidden border border-border relative"
            initial={{ opacity: 0, scale: 0.9, y: 40, rotateX: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0, rotateX: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal header with gradient */}
            <div className="relative">
              <motion.div
                className={`absolute inset-0 bg-gradient-to-br ${selectedProject.color}`}
              />
              <div className="relative flex justify-between items-center p-6 border-b border-border">
                <motion.div
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.2 }}
                >
                  <h3 className="font-display text-2xl font-bold">{selectedProject.title}</h3>
                  <p className="text-muted-foreground">{selectedProject.subtitle}</p>
                </motion.div>
                <motion.button
                  onClick={() => setSelectedProject(null)}
                  className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center hover:bg-muted transition-colors"
                  whileHover={{ scale: 1.1, rotate: 90 }}
                  whileTap={{ scale: 0.9 }}
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  transition={{ delay: 0.3 }}
                >
                  <X className="h-5 w-5" />
                </motion.button>
              </div>
            </div>

            <div className="p-6">
              <motion.div
                className={`w-full h-56 bg-gradient-to-br ${selectedProject.color} rounded-2xl mb-6 flex items-center justify-center relative overflow-hidden`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                {/* Animated grid pattern */}
                <div className="absolute inset-0 opacity-10">
                  <div className="absolute inset-0" style={{
                    backgroundImage: `linear-gradient(hsl(var(--foreground)) 1px, transparent 1px),
                                     linear-gradient(90deg, hsl(var(--foreground)) 1px, transparent 1px)`,
                    backgroundSize: '20px 20px'
                  }} />
                </div>

                <motion.span
                  className="text-muted-foreground font-medium relative z-10 flex items-center gap-2"
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: 0.4 }}
                >
                  <Sparkles className="h-5 w-5 text-primary" />
                  {selectedProject.preview}
                </motion.span>

                {/* Floating shapes */}
                <motion.div
                  className="absolute top-4 right-4 w-16 h-16 border border-primary/20 rounded-full"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                />
                <motion.div
                  className="absolute bottom-4 left-4 w-8 h-8 bg-primary/10 rounded-lg"
                  animate={{ rotate: -360 }}
                  transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                />
              </motion.div>

              <motion.div
                className="flex flex-wrap gap-2 mb-4"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
              >
                {selectedProject.tech.map((tech, i) => (
                  <motion.span
                    key={tech}
                    className="px-3 py-1 text-sm font-semibold bg-primary/10 text-primary rounded-full"
                    initial={{ opacity: 0, scale: 0.8, y: 10 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    transition={{ delay: 0.5 + i * 0.05 }}
                    whileHover={{ scale: 1.1 }}
                  >
                    {tech}
                  </motion.span>
                ))}
              </motion.div>

              <motion.p
                className="text-muted-foreground mb-6"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
              >
                {selectedProject.description}
              </motion.p>

              <motion.div
                className="flex gap-4"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
              >
                <Button className="flex-1 rounded-full group" asChild>
                  <motion.a
                    href={selectedProject.live}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <ExternalLink className="h-4 w-4 mr-2 group-hover:rotate-12 transition-transform" />
                    Open Live Project
                  </motion.a>
                </Button>
                <Button variant="outline" className="flex-1 rounded-full group" asChild>
                  <motion.a
                    href={selectedProject.github}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <Github className="h-4 w-4 mr-2 group-hover:rotate-12 transition-transform" />
                    View Repository
                  </motion.a>
                </Button>
              </motion.div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </section>
  );
};

export default Projects;
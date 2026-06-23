import { motion, useInView, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useRef, useState } from "react";
import { Code, Database, Wrench, Brain } from "lucide-react";

interface Skill {
  name: string;
  usedIn: number;
  status: "production" | "learning";
  proof?: string;
}

interface SkillCategory {
  icon: typeof Code;
  title: string;
  skills: Skill[];
  level: number;
  color: string;
}

const skillCategories: SkillCategory[] = [
  {
    icon: Code,
    title: "Programming",
    skills: [
      { name: "Python", usedIn: 4, status: "production", proof: "Fasal Sahayak, Internship projects" },
      { name: "Java", usedIn: 2, status: "production", proof: "Academic projects, DSA" },
      { name: "C / C++", usedIn: 2, status: "production", proof: "Competitive programming" },
      { name: "DSA (Data Structures & Algorithms)", usedIn: 5, status: "production", proof: "All major projects" }
    ],
    level: 90,
    color: "from-primary to-primary/60"
  },
  {
    icon: Database,
    title: "Backend & Web",
    skills: [
      { name: "Flask", usedIn: 3, status: "production", proof: "Fasal Sahayak, Internship" },
      { name: "FastAPI", usedIn: 1, status: "learning", proof: "Personal projects" },
      { name: "HTML / CSS", usedIn: 5, status: "production", proof: "All web projects" },
      { name: "JavaScript", usedIn: 4, status: "production", proof: "Frontend development" },
      { name: "REST APIs", usedIn: 3, status: "production", proof: "Multiple integrations" }
    ],
    level: 85,
    color: "from-primary/80 to-accent/60"
  },
  {
    icon: Brain,
    title: "Data & Database",
    skills: [
      { name: "MySQL", usedIn: 3, status: "production", proof: "Cinema Booking, Internship" },
      { name: "PostgreySQL", usedIn: 3, status: "production", proof: "Cinema Booking, Internship" },
      { name: "SQL Optimization", usedIn: 2, status: "production", proof: "Sub-200ms queries" },
      { name: "Power BI", usedIn: 1, status: "learning", proof: "Data visualization" },
      { name: "Pandas", usedIn: 4, status: "production", proof: "Data preprocessing" }
    ],
    level: 80,
    color: "from-accent to-primary/40"
  },
  {
    icon: Wrench,
    title: "Tools & AI",
    skills: [
      {
        name: "Machine Learning",
        usedIn: 2,
        status: "comfortable",
        proof: "Applied ML models in academic projects including Fasal Sahayak with ~92% prediction accuracy"
      },
      {
        name: "Docker",
        usedIn: 1,
        status: "learning",
        proof: "Basic containerization exposure during internship and project setups"
      },
      {
        name: "LLMs",
        usedIn: 1,
        status: "learning",
        proof: "Explored LLM-based features in internal projects at DataSwitch"
      },
      {
        name: "Git / GitHub",
        usedIn: 5,
        status: "production",
        proof: "Version control and collaboration across all academic and personal projects"
      },
      {
        name: "Postman",
        usedIn: 4,
        status: "comfortable",
        proof: "Used Postman for API testing, debugging, and validation of RESTful services"
      }

    ],
    level: 75,
    color: "from-primary/60 to-accent"
  }
];

const allSkillNames = skillCategories.flatMap(c => c.skills.map(s => s.name));

const Skills = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

  // 3D tilt effect
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useSpring(useTransform(y, [-100, 100], [10, -10]), { stiffness: 300, damping: 30 });
  const rotateY = useSpring(useTransform(x, [-100, 100], [-10, 10]), { stiffness: 300, damping: 30 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>, index: number) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    x.set(e.clientX - centerX);
    y.set(e.clientY - centerY);
    setHoveredCard(index);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
    setHoveredCard(null);
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.3
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 60 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut" as const
      }
    }
  };

  return (
    <section id="skills" className="py-16 relative overflow-hidden" ref={ref}>
      {/* Animated background elements */}
      <motion.div
        className="absolute left-0 top-1/2 -translate-y-1/2 w-80 h-80 bg-muted-foreground/5 morph-shape -z-10"
        initial={{ opacity: 0, x: -100 }}
        animate={isInView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 1 }}
      />
      <motion.div
        className="absolute right-0 bottom-0 w-64 h-64 bg-primary/5 morph-shape animate-blob -z-10"
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : {}}
        transition={{ duration: 1, delay: 0.3 }}
      />

      <div className="container">
        <motion.div
          className="text-center mb-10"
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <motion.span
            className="text-primary text-sm font-medium tracking-widest uppercase mb-4 inline-flex items-center gap-2"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: 0.2 }}
          >
            <motion.span
              className="w-8 h-[2px] bg-primary"
              initial={{ scaleX: 0 }}
              animate={isInView ? { scaleX: 1 } : {}}
              transition={{ delay: 0.4, duration: 0.6 }}
            />
            Technical Skills
            <motion.span
              className="w-8 h-[2px] bg-primary"
              initial={{ scaleX: 0 }}
              animate={isInView ? { scaleX: 1 } : {}}
              transition={{ delay: 0.4, duration: 0.6 }}
            />
          </motion.span>
          <div className="overflow-hidden">
            <motion.h2
              className="font-display text-4xl md:text-5xl lg:text-6xl font-bold"
              initial={{ y: "100%", rotateX: -80 }}
              animate={isInView ? { y: 0, rotateX: 0 } : {}}
              transition={{ delay: 0.3, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            >
              My Toolkit
            </motion.h2>
          </div>
          <motion.p
            className="text-muted-foreground mt-4 max-w-md mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.5 }}
          >
            Technologies I work with to bring ideas to life
          </motion.p>
        </motion.div>

        <motion.div
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 perspective-1000"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {skillCategories.map((category, index) => (
            <motion.div
              key={category.title}
              className="group bg-card border border-border rounded-2xl p-6 transition-all duration-500 relative overflow-hidden cursor-pointer"
              variants={cardVariants}
              style={{
                rotateX: hoveredCard === index ? rotateX : 0,
                rotateY: hoveredCard === index ? rotateY : 0,
                transformStyle: "preserve-3d"
              }}
              onMouseMove={(e) => handleMouseMove(e, index)}
              onMouseLeave={handleMouseLeave}
              whileHover={{
                y: -10,
                boxShadow: "0 25px 50px -12px hsl(var(--foreground) / 0.1)"
              }}
            >
              {/* Animated gradient background */}
              <motion.div
                className={`absolute inset-0 bg-gradient-to-br ${category.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500`}
              />

              {/* Spotlight effect */}
              <motion.div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{
                  background: hoveredCard === index
                    ? `radial-gradient(circle at ${x.get() + 150}px ${y.get() + 150}px, hsl(var(--primary) / 0.15), transparent 50%)`
                    : "none"
                }}
              />

              {/* Icon with enhanced animation */}
              <motion.div
                className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-5 relative"
                whileHover={{ scale: 1.1, rotate: 5 }}
                transition={{ duration: 0.3 }}
                style={{ transform: "translateZ(20px)" }}
              >
                <category.icon className="h-7 w-7 text-primary" />
                {/* Pulse rings */}
                <motion.div
                  className="absolute inset-0 rounded-xl border-2 border-primary/30"
                  animate={{ scale: [1, 1.3, 1], opacity: [0.5, 0, 0.5] }}
                  transition={{ duration: 2, repeat: Infinity, delay: index * 0.2 }}
                />
                <motion.div
                  className="absolute inset-0 rounded-xl border border-primary/20"
                  animate={{ scale: [1, 1.5, 1], opacity: [0.3, 0, 0.3] }}
                  transition={{ duration: 2, repeat: Infinity, delay: index * 0.2 + 0.5 }}
                />
              </motion.div>

              <h3
                className="font-display text-lg font-bold mb-3 relative"
                style={{ transform: "translateZ(15px)" }}
              >
                {category.title}
              </h3>

              {/* Animated skill bar */}
              <div className="mb-5 relative h-1 bg-secondary rounded-full overflow-hidden">
                <motion.div
                  className={`absolute inset-y-0 left-0 bg-gradient-to-r ${category.color} rounded-full`}
                  initial={{ width: 0 }}
                  animate={isInView ? { width: `${category.level}%` } : {}}
                  transition={{ delay: 0.8 + index * 0.15, duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                />
                <motion.div
                  className="absolute inset-y-0 left-0 bg-white/30"
                  initial={{ x: "-100%" }}
                  animate={isInView ? { x: "200%" } : {}}
                  transition={{ delay: 1.5 + index * 0.15, duration: 0.8 }}
                  style={{ width: "50%" }}
                />
              </div>

              <div className="flex flex-wrap gap-2 relative z-10" style={{ transform: "translateZ(10px)" }}>
                {category.skills.map((skill, skillIndex) => (
                  <motion.div
                    key={skill.name}
                    className="group/skill relative"
                    initial={{ opacity: 0, scale: 0.8, y: 10 }}
                    animate={isInView ? { opacity: 1, scale: 1, y: 0 } : {}}
                    transition={{ delay: 0.6 + index * 0.1 + skillIndex * 0.05, duration: 0.5 }}
                  >
                    <motion.span
                      className="px-3 py-1.5 text-sm bg-secondary rounded-full font-medium hover:bg-primary hover:text-primary-foreground transition-all duration-300 cursor-default flex items-center gap-1.5"
                      whileHover={{ scale: 1.05, y: -2 }}
                    >
                      {skill.name}
                      <span className={`text-[10px] px-1.5 py-0.5 rounded ${skill.status === "production"
                          ? "bg-success/20 text-success"
                          : "bg-primary/20 text-primary"
                        }`}>
                        {skill.status === "production" ? "✓" : "◐"}
                      </span>
                    </motion.span>

                    {/* Tooltip on hover */}
                    <motion.div
                      className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-3 py-2 bg-card border border-border rounded-lg text-xs opacity-0 group-hover/skill:opacity-100 pointer-events-none whitespace-nowrap z-20 shadow-lg"
                      initial={{ y: 5 }}
                      whileHover={{ y: 0 }}
                    >
                      <div className="font-semibold mb-1">{skill.name}</div>
                      <div className="text-muted-foreground">Used in {skill.usedIn} projects</div>
                      {skill.proof && (
                        <div className="text-primary mt-1 text-[10px]">{skill.proof}</div>
                      )}
                      <div className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-border" />
                    </motion.div>
                  </motion.div>
                ))}
              </div>

              {/* Corner accent */}
              <motion.div
                className="absolute -bottom-10 -right-10 w-20 h-20 bg-primary/5 rounded-full"
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 3, repeat: Infinity, delay: index * 0.3 }}
              />
            </motion.div>
          ))}
        </motion.div>

        {/* Infinite scrolling marquee with pause on hover */}
        <motion.div
          className="mt-12 overflow-hidden relative"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 1.2 }}
        >
          {/* Gradient masks */}
          <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-background to-transparent z-10" />
          <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-background to-transparent z-10" />

          <div className="flex gap-12 animate-marquee whitespace-nowrap hover:pause">
            {[...allSkillNames, ...allSkillNames, ...allSkillNames].map((skill, i) => (
              <motion.span
                key={i}
                className="text-5xl md:text-6xl font-display font-bold text-muted-foreground/10 hover:text-primary/20 transition-colors duration-300 cursor-default"
                whileHover={{ scale: 1.1, y: -5 }}
              >
                {skill}
              </motion.span>
            ))}
          </div>

          {/* Second row - reverse direction */}
          <div className="flex gap-12 animate-marquee-reverse whitespace-nowrap mt-4 hover:pause">
            {[...allSkillNames].reverse().concat([...allSkillNames, ...allSkillNames]).map((skill, i) => (
              <motion.span
                key={i}
                className="text-4xl md:text-5xl font-display font-bold text-muted-foreground/5 hover:text-primary/15 transition-colors duration-300 cursor-default"
                whileHover={{ scale: 1.1, y: -5 }}
              >
                {skill}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
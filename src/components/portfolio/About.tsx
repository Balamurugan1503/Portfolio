import { motion, useInView, useSpring, useMotionValue, useTransform } from "framer-motion";
import { useRef, useEffect, useState } from "react";

const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const stats = [
    { number: 2, suffix: "", label: "Internship" },
    { number: 2025, suffix: "", label: "SIH Finalist" },
    { number: 1, suffix: "", label: "Hackathon Winner" }
  ];

  // Animated counter component
  const AnimatedCounter = ({ value, suffix, delay }: { value: number; suffix: string; delay: number }) => {
    const [count, setCount] = useState(0);

    useEffect(() => {
      if (isInView) {
        const duration = 2000;
        const startTime = Date.now() + delay * 1000;

        const animate = () => {
          const now = Date.now();
          if (now < startTime) {
            requestAnimationFrame(animate);
            return;
          }

          const elapsed = now - startTime;
          const progress = Math.min(elapsed / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 4); // easeOutQuart
          setCount(Math.floor(eased * value));

          if (progress < 1) {
            requestAnimationFrame(animate);
          }
        };

        requestAnimationFrame(animate);
      }
    }, [isInView, value, delay]);

    return <>{count}{suffix}</>;
  };

  return (
    <section id="about" className="py-16 relative overflow-hidden" ref={ref}>
      {/* Animated decorative elements */}
      <motion.div
        className="absolute right-0 top-0 w-[500px] h-[500px] bg-primary/5 morph-shape -z-10"
        initial={{ opacity: 0, scale: 0.8, x: 100 }}
        animate={isInView ? { opacity: 1, scale: 1, x: 0 } : {}}
        transition={{ duration: 1.2 }}
      />
      <motion.div
        className="absolute left-10 bottom-20 w-32 h-32 border border-primary/10 rounded-full animate-spin-slower -z-10"
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : {}}
        transition={{ delay: 0.5 }}
      />

      <div className="container">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <motion.span
              className="text-primary text-sm font-medium tracking-widest uppercase mb-4 inline-flex items-center gap-2"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.2 }}
            >
              <motion.span
                className="w-8 h-[2px] bg-primary origin-left"
                initial={{ scaleX: 0 }}
                animate={isInView ? { scaleX: 1 } : {}}
                transition={{ delay: 0.4, duration: 0.6 }}
              />
              About Me
            </motion.span>

            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-8">
              <motion.span
                className="block overflow-hidden"
                initial={{ opacity: 0 }}
                animate={isInView ? { opacity: 1 } : {}}
              >
                <motion.span
                  className="block"
                  initial={{ y: "100%", rotateX: -80 }}
                  animate={isInView ? { y: 0, rotateX: 0 } : {}}
                  transition={{ delay: 0.3, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                >
                  From ideas to
                </motion.span>
              </motion.span>
              <motion.span
                className="block overflow-hidden"
              >
                <motion.span
                  className="block text-primary relative"
                  initial={{ y: "100%", rotateX: -80 }}
                  animate={isInView ? { y: 0, rotateX: 0 } : {}}
                  transition={{ delay: 0.4, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                >
                  execution
                  {/* Shimmer effect */}
                  <motion.span
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-primary/30 to-transparent"
                    animate={{ x: ["-100%", "100%"] }}
                    transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
                  />
                </motion.span>
              </motion.span>
            </h2>

            {/* Animated line with glow */}
            <motion.div
              className="w-20 h-1 bg-primary mb-8 origin-left relative"
              initial={{ scaleX: 0 }}
              animate={isInView ? { scaleX: 1 } : {}}
              transition={{ delay: 0.6, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            >
              <motion.div
                className="absolute inset-0 bg-primary blur-md"
                animate={{ opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
            </motion.div>
          </motion.div>

          <motion.div
            className="space-y-6 text-lg text-muted-foreground"
            initial={{ opacity: 0, x: 60 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.4, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <motion.p
              initial={{ opacity: 0, y: 20, filter: "blur(5px)" }}
              animate={isInView ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
              transition={{ delay: 0.5, duration: 0.6 }}
            >Final-year Computer Science Engineering student with industry experience as a Zoho Summer Intern and recognition as a Smart India Hackathon 2025 Finalist. Passionate about developing scalable software solutions, exploring AI/ML technologies, and solving real-world challenges through innovation.
              Experienced in developing backend applications, designing RESTful APIs, optimizing database operations, and building AI/ML-driven solutions. Strong foundation in software engineering, problem-solving, and transforming technical concepts into practical applications.
              <motion.strong
                className="text-foreground relative inline-block"
                whileHover={{ color: "hsl(var(--primary))" }}
              >
                Machine Learning
                <motion.span
                  className="absolute -bottom-1 left-0 w-full h-0.5 bg-primary origin-left"
                  initial={{ scaleX: 0 }}
                  whileHover={{ scaleX: 1 }}
                  transition={{ duration: 0.3 }}
                />
              </motion.strong>,{" "}
              <motion.strong
                className="text-foreground relative inline-block"
                whileHover={{ color: "hsl(var(--primary))" }}
              >
                Data Analysis
                <motion.span
                  className="absolute -bottom-1 left-0 w-full h-0.5 bg-primary origin-left"
                  initial={{ scaleX: 0 }}
                  whileHover={{ scaleX: 1 }}
                  transition={{ duration: 0.3 }}
                />
              </motion.strong>, and{" "}
              <motion.strong
                className="text-foreground relative inline-block"
                whileHover={{ color: "hsl(var(--primary))" }}
              >
                Full-stack development
                <motion.span
                  className="absolute -bottom-1 left-0 w-full h-0.5 bg-primary origin-left"
                  initial={{ scaleX: 0 }}
                  whileHover={{ scaleX: 1 }}
                  transition={{ duration: 0.3 }}
                />
              </motion.strong>.
            </motion.p>
            <motion.p
              initial={{ opacity: 0, y: 20, filter: "blur(5px)" }}
              animate={isInView ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
              transition={{ delay: 0.6, duration: 0.6 }}
            >
              Beyond academics, I have consistently engaged in competitive hackathons, including Smart India Hackathon 2025, where I worked on real-world problem statements and delivered scalable solutions under time constraints. My internship experience has strengthened my practical understanding of backend systems and database management. I thrive on solving challenging problems, adapting to new technologies, and collaborating within high-performing teams.
            </motion.p>
          </motion.div>
        </div>

        {/* Stats with animated counters */}
        <motion.div
          className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-12"
          initial={{ opacity: 0, y: 60 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.7, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              className="text-center md:text-left group cursor-pointer relative"
              initial={{ opacity: 0, y: 40, scale: 0.9 }}
              animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
              transition={{ delay: 0.8 + index * 0.1, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ scale: 1.05 }}
            >
              {/* Background glow on hover */}
              <motion.div
                className="absolute -inset-4 bg-primary/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              />

              <motion.div
                className="font-display text-5xl md:text-6xl font-bold text-primary relative"
                whileHover={{ y: -5 }}
                transition={{ duration: 0.3 }}
              >
                <AnimatedCounter value={stat.number} suffix={stat.suffix} delay={0.8 + index * 0.1} />

                {/* Sparkle effect */}
                <motion.div
                  className="absolute -top-2 -right-2 w-4 h-4 text-primary"
                  animate={{
                    scale: [0, 1, 0],
                    rotate: [0, 180, 360],
                    opacity: [0, 1, 0]
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    repeatDelay: 3,
                    delay: index * 0.5
                  }}
                >
                  ✦
                </motion.div>
              </motion.div>

              <motion.div
                className="text-sm text-muted-foreground mt-2 group-hover:text-foreground transition-colors relative"
                initial={{ opacity: 0 }}
                animate={isInView ? { opacity: 1 } : {}}
                transition={{ delay: 1 + index * 0.1 }}
              >
                {stat.label}
                <motion.div
                  className="absolute -bottom-1 left-0 h-0.5 bg-primary origin-left"
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  transition={{ delay: 1.2 + index * 0.1, duration: 0.6 }}
                />
              </motion.div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default About;
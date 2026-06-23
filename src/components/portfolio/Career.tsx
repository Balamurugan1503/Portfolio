import { motion, useInView, AnimatePresence } from "framer-motion";
import { useRef, useState } from "react";
import { Briefcase, GraduationCap, ChevronRight, Calendar, MapPin } from "lucide-react";
import { cn } from "@/lib/utils";

const experiences = [
  {
    type: "work",
    icon: Briefcase,
    title: "Intern",
    company: "Zoho Corporation",
    location: "Chennai, India",
    period: "April 2026 - May 2026",
    points: [
      "Utilized Detective, Zoho's internal API recording and replay tool, to capture, analyze, and replay API requests, enabling efficient debugging, testing, and validation of application workflows",
      "Worked on software development tasks involving Java, SQL, and backend technologies.",
      "Designed and optimized database queries to improve application performance and data retrieval.",
      "Collaborated with team members to analyze requirements and develop scalable solutions.",
      "Gained practical exposure to software engineering practices, debugging, testing, and code reviews."
    ]
  },
  {
    type: "work",
    icon: Briefcase,
    title: "Intern - Data Science & Backend",
    company: "DataSwitch Intelligence Solutions",
    location: "Chennai, India",
    period: "June 2025",
    points: [
      "Designed and managed MySQL databases ensuring data integrity and scalability.",
      "Wrote optimized SQL queries to handle complex data retrieval tasks efficiently.",
      "Integrated backend logic using Flask to connect database operations with the frontend.",
      "Gained hands-on exposure to Large Language Models (LLMs), Docker, and API development."
    ]
  },
  {
    type: "education",
    icon: GraduationCap,
    title: "B.E. Computer Science Engineering",
    company: "Sri Venkateswara College of Engineering",
    location: "Sriperumbudur, India",
    period: "Final Year",
    points: [
      "CGPA:7.560",
      "Focusing on Data Structures, Algorithms, DBMS, and Artificial Intelligence.",
      "Active member of the college coding club."
    ]
  },
  {
    type: "education",
    icon: GraduationCap,
    title: "Higher Secondary Education (11th & 12th)",
    company: "Swami Vivekananda Matric Higher Secondary School",
    location: "Kanchipuram, India",
    period: "Completed",
    points: [
      "12th Class: Scored 550/600",
      "11th Class: Scored 500/600"
    ]
  },
  {
    type: "education",
    icon: GraduationCap,
    title: "Secondary School Education (10th Standard)",
    company: "Swami Vivekananda Matric Higher Secondary School",
    location: "Kanchipuram, India",
    period: "Completed",
    points: [
      "MARKS:ALL PASS"
    ]
  }
];

const Career = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [activeTab, setActiveTab] = useState<"work" | "education">("work");
  const [hoveredPoint, setHoveredPoint] = useState<number | null>(null);

  const filteredExperiences = experiences.filter(e => e.type === activeTab);

  return (
    <section id="career" className="py-16 relative overflow-hidden" ref={ref}>
      {/* Animated background decorations */}
      <motion.div
        className="absolute left-0 top-1/4 w-72 h-72 bg-muted-foreground/5 morph-shape -z-10"
        initial={{ opacity: 0, x: -50 }}
        animate={isInView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 1 }}
      />
      <motion.div
        className="absolute right-10 bottom-20 w-24 h-24 border border-primary/10 rounded-full animate-spin-slower -z-10"
        initial={{ opacity: 0, scale: 0 }}
        animate={isInView ? { opacity: 1, scale: 1 } : {}}
        transition={{ delay: 0.5 }}
      />

      {/* Floating dots */}
      {[...Array(5)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-2 h-2 bg-primary/20 rounded-full -z-10"
          style={{
            left: `${20 + i * 15}%`,
            top: `${30 + (i % 3) * 20}%`,
          }}
          animate={{
            y: [0, -20, 0],
            opacity: [0.2, 0.5, 0.2],
          }}
          transition={{
            duration: 3 + i,
            repeat: Infinity,
            delay: i * 0.5,
          }}
        />
      ))}

      <div className="container">
        <motion.div
          className="text-center mb-10"
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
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
            Journey
            <motion.span
              className="w-8 h-[2px] bg-primary origin-right"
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
              Career & Education
            </motion.h2>
          </div>
        </motion.div>

        {/* Enhanced tabs with animated indicator */}
        <motion.div
          className="flex justify-center gap-2 mb-10 relative"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.4, duration: 0.6 }}
        >
          <div className="bg-secondary/50 p-1.5 rounded-full flex gap-1">
            {[
              { key: "work", label: "Experience", icon: Briefcase },
              { key: "education", label: "Education", icon: GraduationCap }
            ].map((tab) => (
              <motion.button
                key={tab.key}
                onClick={() => setActiveTab(tab.key as "work" | "education")}
                className={cn(
                  "px-6 py-3 rounded-full font-medium text-sm transition-all relative overflow-hidden flex items-center gap-2",
                  activeTab === tab.key
                    ? "text-primary-foreground"
                    : "text-muted-foreground hover:text-foreground"
                )}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                {activeTab === tab.key && (
                  <motion.div
                    className="absolute inset-0 bg-primary rounded-full"
                    layoutId="activeCareerTab"
                    transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  />
                )}
                <span className="relative z-10 flex items-center gap-2">
                  <tab.icon className="h-4 w-4" />
                  {tab.label}
                </span>
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* Timeline with enhanced animations */}
        <motion.div
          className="max-w-3xl mx-auto"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.5, duration: 0.8 }}
        >
          <AnimatePresence mode="popLayout">
            {filteredExperiences.map((item, index) => (
              <motion.div
                key={item.title}
                className="relative pl-12 pb-12 last:pb-0"
                initial={{ opacity: 0, x: -40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 40 }}
                transition={{ delay: 0.2 * index, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              >
                {/* Animated timeline line */}
                <motion.div
                  className="absolute left-[18px] top-10 bottom-0 w-0.5 bg-gradient-to-b from-primary via-primary/50 to-transparent"
                  initial={{ scaleY: 0 }}
                  animate={{ scaleY: 1 }}
                  transition={{ delay: 0.4 + 0.2 * index, duration: 0.8 }}
                  style={{ originY: 0 }}
                />

                {/* Enhanced timeline dot with pulse */}
                <motion.div
                  className="absolute left-0 top-0 w-10 h-10 rounded-full bg-primary flex items-center justify-center shadow-lg z-10"
                  initial={{ scale: 0, rotate: -180 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ delay: 0.5 + 0.2 * index, duration: 0.5, type: "spring" }}
                  whileHover={{ scale: 1.2 }}
                >
                  <item.icon className="h-5 w-5 text-primary-foreground" />

                  {/* Pulse rings */}
                  <motion.div
                    className="absolute inset-0 rounded-full border-2 border-primary"
                    animate={{ scale: [1, 1.5, 1.5], opacity: [0.5, 0, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  />
                </motion.div>

                {/* Card with enhanced hover effects */}
                <motion.div
                  className="bg-card border border-border rounded-2xl p-6 ml-4 hover:border-primary/50 transition-all duration-500 relative overflow-hidden group"
                  whileHover={{ x: 10, boxShadow: "0 20px 40px -15px hsl(var(--foreground) / 0.1)" }}
                >
                  {/* Gradient overlay on hover */}
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  />

                  <div className="flex flex-wrap items-center gap-3 mb-3 relative z-10">
                    <motion.h3
                      className="font-display text-xl font-bold"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.6 + 0.2 * index }}
                    >
                      {item.title}
                    </motion.h3>
                    <motion.span
                      className="text-xs font-medium text-primary bg-primary/10 px-3 py-1 rounded-full flex items-center gap-1"
                      whileHover={{ scale: 1.05 }}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.7 + 0.2 * index }}
                    >
                      <Calendar className="h-3 w-3" />
                      {item.period}
                    </motion.span>
                  </div>

                  <motion.p
                    className="text-primary font-medium mb-2 flex items-center gap-2 relative z-10"
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.7 + 0.2 * index }}
                  >
                    {item.company}
                  </motion.p>

                  <motion.p
                    className="text-muted-foreground text-sm mb-4 flex items-center gap-1 relative z-10"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.75 + 0.2 * index }}
                  >
                    <MapPin className="h-3 w-3" />
                    {item.location}
                  </motion.p>

                  <ul className="space-y-3 relative z-10">
                    {item.points.map((point, i) => (
                      <motion.li
                        key={i}
                        className="text-muted-foreground text-sm flex gap-3 group/point cursor-default"
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.8 + i * 0.1 }}
                        onMouseEnter={() => setHoveredPoint(i)}
                        onMouseLeave={() => setHoveredPoint(null)}
                      >
                        <motion.span
                          className="text-primary mt-1 flex-shrink-0"
                          animate={hoveredPoint === i ? { scale: 1.5, x: 3 } : { scale: 1, x: 0 }}
                          transition={{ duration: 0.2 }}
                        >
                          <ChevronRight className="h-4 w-4" />
                        </motion.span>
                        <span className="group-hover/point:text-foreground transition-colors">
                          {point}
                        </span>
                      </motion.li>
                    ))}
                  </ul>

                  {/* Decorative corner */}
                  <motion.div
                    className="absolute -bottom-8 -right-8 w-16 h-16 bg-primary/5 rounded-full"
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 3, repeat: Infinity }}
                  />
                </motion.div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};

export default Career;
import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Trophy, Award, Star, ExternalLink, Sparkles, Zap, Medal } from "lucide-react";

const achievements = [
  {
    icon: Trophy,
    badge: "Winner",
    title: "Ease the Error Hackathon",
    subtitle: "1st Place",
    description: "Won the Ease the Error Hackathon by developing an innovative solution within a limited timeframe, showcasing teamwork, problem-solving, and technical skills.",
    link: "#",
    linkText: "View Certificate",
    color: "from-primary/20 to-primary/5",
    iconColor: "text-primary"
  },
  {
    icon: Trophy,
    badge: "National Level",
    title: "Smart India Hackathon 2025",
    subtitle: "Grand Finalist",
    description: "Selected for the grand finale among thousands of teams nationwide for our solution \"Fasal Sahayak\".",
    link: "#sih-journey",
    linkText: "View Journey",
    color: "from-primary/20 to-primary/5",
    iconColor: "text-primary"
  },
  {
    icon: Star,
    badge: "College Level",
    title: "Internal Hackathon",
    subtitle: "Top Performing Team",
    description: "Selected as a Top Performing Team in internal hackathon and represented the college on Grand Finale of SIH 2025.",
    color: "from-primary/10 to-muted/5",
    iconColor: "text-primary"
  },
  {
    icon: Award,
    badge: "Hackathon",
    title: "SSN HackInfinity",
    subtitle: "Special Mention for Innovation",
    description: "Received a Special Mention for Innovation for presenting a creative and impactful solution with strong technical feasibility.",
    color: "from-primary/15 to-accent/5",
    iconColor: "text-primary"
  }
];

const Achievements = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

  return (
    <section id="achievements" className="py-32 relative overflow-hidden" ref={ref}>
      {/* Animated background elements */}
      <motion.div
        className="absolute right-0 top-0 w-80 h-80 bg-primary/5 morph-shape animate-float -z-10"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={isInView ? { opacity: 1, scale: 1 } : {}}
        transition={{ duration: 1 }}
      />
      <motion.div
        className="absolute left-20 bottom-20 w-40 h-40 border border-primary/10 rounded-full animate-spin-slower -z-10"
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : {}}
        transition={{ delay: 0.3 }}
      />

      {/* Floating achievement icons */}
      <motion.div
        className="absolute top-1/4 left-[10%] text-primary/10 -z-10"
        animate={{ y: [0, -20, 0], rotate: [0, 10, 0] }}
        transition={{ duration: 5, repeat: Infinity }}
      >
        <Medal className="w-12 h-12" />
      </motion.div>
      <motion.div
        className="absolute bottom-1/3 right-[15%] text-primary/10 -z-10"
        animate={{ y: [0, -15, 0], rotate: [0, -15, 0] }}
        transition={{ duration: 6, repeat: Infinity, delay: 1 }}
      >
        <Zap className="w-8 h-8" />
      </motion.div>

      <div className="container">
        <motion.div
          className="text-center mb-16"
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
            Recognition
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
              Achievements
            </motion.h2>
          </div>
          <motion.p
            className="text-muted-foreground mt-4 max-w-md mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.5 }}
          >
            Milestones that mark my journey in tech
          </motion.p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {achievements.map((achievement, index) => (
            <motion.div
              key={achievement.title}
              className="group bg-card border border-border rounded-3xl p-8 transition-all duration-500 relative overflow-hidden cursor-pointer"
              initial={{ opacity: 0, y: 50, rotateX: -10 }}
              animate={isInView ? { opacity: 1, y: 0, rotateX: 0 } : {}}
              transition={{ delay: 0.2 + index * 0.15, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              onMouseEnter={() => setHoveredCard(index)}
              onMouseLeave={() => setHoveredCard(null)}
              whileHover={{
                y: -15,
                boxShadow: "0 30px 60px -15px hsl(var(--foreground) / 0.15)"
              }}
            >
              {/* Animated gradient background */}
              <motion.div
                className={`absolute inset-0 bg-gradient-to-br ${achievement.color}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: hoveredCard === index ? 1 : 0 }}
                transition={{ duration: 0.5 }}
              />

              {/* Spotlight effect */}
              <motion.div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{
                  background: "radial-gradient(circle at 50% 0%, hsl(var(--primary) / 0.2), transparent 50%)"
                }}
              />

              {/* Floating sparkles on hover */}
              {hoveredCard === index && (
                <>
                  {[...Array(6)].map((_, i) => (
                    <motion.div
                      key={i}
                      className="absolute text-primary/40"
                      style={{
                        left: `${20 + Math.random() * 60}%`,
                        top: `${20 + Math.random() * 60}%`,
                      }}
                      initial={{ opacity: 0, scale: 0 }}
                      animate={{
                        opacity: [0, 1, 0],
                        scale: [0, 1, 0],
                        y: [0, -30],
                      }}
                      transition={{
                        duration: 1.5,
                        repeat: Infinity,
                        delay: i * 0.2
                      }}
                    >
                      <Sparkles className="w-3 h-3" />
                    </motion.div>
                  ))}
                </>
              )}

              {/* Icon with enhanced animation */}
              <motion.div
                className={`w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mb-6 relative`}
                whileHover={{ scale: 1.1, rotate: 5 }}
                transition={{ duration: 0.3 }}
              >
                <motion.div
                  animate={hoveredCard === index ? { rotate: [0, -10, 10, 0] } : {}}
                  transition={{ duration: 0.5 }}
                >
                  <achievement.icon className={`h-8 w-8 ${achievement.iconColor}`} />
                </motion.div>

                {/* Multiple pulse rings */}
                <motion.div
                  className="absolute inset-0 rounded-2xl border-2 border-primary/30"
                  animate={{ scale: [1, 1.3, 1], opacity: [0.5, 0, 0.5] }}
                  transition={{ duration: 2, repeat: Infinity, delay: index * 0.3 }}
                />
                <motion.div
                  className="absolute inset-0 rounded-2xl border border-primary/20"
                  animate={{ scale: [1, 1.5, 1], opacity: [0.3, 0, 0.3] }}
                  transition={{ duration: 2, repeat: Infinity, delay: index * 0.3 + 0.5 }}
                />

                {/* Glow effect on hover */}
                <motion.div
                  className="absolute inset-0 rounded-2xl bg-primary/20 blur-xl"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: hoveredCard === index ? 0.5 : 0 }}
                  transition={{ duration: 0.3 }}
                />
              </motion.div>

              <motion.span
                className="text-xs font-bold uppercase tracking-widest text-primary mb-3 block relative z-10"
                initial={{ opacity: 0, x: -10 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.4 + index * 0.1 }}
              >
                {achievement.badge}
              </motion.span>

              <motion.h3
                className="font-display text-xl font-bold mb-2 relative z-10 group-hover:text-primary transition-colors"
                initial={{ opacity: 0 }}
                animate={isInView ? { opacity: 1 } : {}}
                transition={{ delay: 0.5 + index * 0.1 }}
              >
                {achievement.title}
              </motion.h3>

              <motion.p
                className="text-primary font-semibold text-sm mb-4 relative z-10"
                initial={{ opacity: 0 }}
                animate={isInView ? { opacity: 1 } : {}}
                transition={{ delay: 0.55 + index * 0.1 }}
              >
                {achievement.subtitle}
              </motion.p>

              <motion.p
                className="text-muted-foreground text-sm mb-6 relative z-10 group-hover:text-foreground/80 transition-colors"
                initial={{ opacity: 0, y: 10 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.6 + index * 0.1 }}
              >
                {achievement.description}
              </motion.p>

              {achievement.link && (
                <motion.a
                  href={achievement.link}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-primary relative z-10 group/link"
                  whileHover={{ x: 5 }}
                  initial={{ opacity: 0 }}
                  animate={isInView ? { opacity: 1 } : {}}
                  transition={{ delay: 0.7 + index * 0.1 }}
                >
                  {achievement.linkText}
                  <motion.span
                    animate={{ x: [0, 4, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  >
                    <ExternalLink className="h-4 w-4" />
                  </motion.span>

                  {/* Underline animation */}
                  <motion.span
                    className="absolute bottom-0 left-0 h-0.5 bg-primary origin-left"
                    initial={{ scaleX: 0 }}
                    whileHover={{ scaleX: 1 }}
                    transition={{ duration: 0.3 }}
                  />
                </motion.a>
              )}

              {/* Corner decoration */}
              <motion.div
                className="absolute -bottom-10 -right-10 w-20 h-20 bg-primary/5 rounded-full"
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 3, repeat: Infinity, delay: index * 0.3 }}
              />

              {/* Number indicator */}
              <motion.span
                className="absolute top-4 right-4 text-6xl font-display font-bold text-muted-foreground/5 group-hover:text-primary/10 transition-colors"
                animate={hoveredCard === index ? { scale: 1.1, rotate: 5 } : { scale: 1, rotate: 0 }}
              >
                0{index + 1}
              </motion.span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Achievements;
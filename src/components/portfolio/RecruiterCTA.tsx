import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { FileText, Github, Mail, Briefcase, Clock, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

const RecruiterCTA = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const ctaItems = [
    {
      icon: FileText,
      label: "View Resume",
      href: "#",
      primary: true,
      description: "Detailed experience & skills"
    },
    {
      icon: Github,
      label: "GitHub Profile",
      href: "https://github.com/Balamurugan1503",
      primary: false,
      description: "Open source contributions"
    },
    {
      icon: Mail,
      label: "Get In Touch",
      href: "#contact",
      primary: false,
      description: "Let's discuss opportunities"
    }
  ];

  return (
    <section className="py-20 relative overflow-hidden" ref={ref}>
      {/* Background gradient */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent -z-10"
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : {}}
        transition={{ duration: 1 }}
      />

      <div className="container">
        <motion.div
          className="max-w-4xl mx-auto"
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="bg-card border border-border rounded-3xl p-8 md:p-12 relative overflow-hidden">
            {/* Decorative elements */}
            <motion.div
              className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -z-10"
              animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
              transition={{ duration: 5, repeat: Infinity }}
            />
            <motion.div
              className="absolute bottom-0 left-0 w-48 h-48 bg-primary/5 rounded-full blur-2xl -z-10"
              animate={{ scale: [1.2, 1, 1.2], opacity: [0.3, 0.5, 0.3] }}
              transition={{ duration: 5, repeat: Infinity, delay: 1 }}
            />

            {/* Availability badge */}
            <motion.div
              className="inline-flex items-center gap-2 px-4 py-2 bg-success-bg rounded-full mb-6"
              initial={{ opacity: 0, y: -20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.2 }}
            >
              <motion.span
                className="w-2.5 h-2.5 bg-success rounded-full"
                animate={{ scale: [1, 1.3, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
              <span className="text-sm font-semibold text-success flex items-center gap-2">
                <CheckCircle className="h-4 w-4" />
                Open for Opportunities
              </span>
            </motion.div>

            {/* Title */}
            <motion.h2
              className="font-display text-3xl md:text-4xl font-bold mb-3"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.3 }}
            >
              Looking for a{" "}
              <span className="text-primary">passionate intern</span>?
            </motion.h2>

            <motion.p
              className="text-muted-foreground text-lg mb-8 max-w-xl"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.4 }}
            >
              I'm actively seeking internship opportunities in software development, 
              machine learning, and data science.
            </motion.p>

            {/* Availability tags */}
            <motion.div
              className="flex flex-wrap gap-3 mb-10"
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ delay: 0.5 }}
            >
              {[
                { icon: Briefcase, label: "Internship" },
                { icon: Clock, label: "Full-time" },
                { icon: CheckCircle, label: "Freelance" }
              ].map((tag, i) => (
                <motion.span
                  key={tag.label}
                  className="inline-flex items-center gap-2 px-4 py-2 bg-secondary rounded-full text-sm font-medium"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ delay: 0.5 + i * 0.1 }}
                  whileHover={{ scale: 1.05, backgroundColor: "hsl(var(--primary) / 0.1)" }}
                >
                  <tag.icon className="h-4 w-4 text-primary" />
                  {tag.label}
                </motion.span>
              ))}
            </motion.div>

            {/* CTA buttons */}
            <motion.div
              className="grid sm:grid-cols-3 gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.6 }}
            >
              {ctaItems.map((item, i) => (
                <motion.a
                  key={item.label}
                  href={item.href}
                  className={`group relative flex flex-col items-center text-center p-6 rounded-2xl border transition-all duration-300 ${
                    item.primary 
                      ? "bg-primary text-primary-foreground border-primary hover:shadow-lg hover:shadow-primary/20" 
                      : "bg-card border-border hover:border-primary/50 hover:bg-primary/5"
                  }`}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.7 + i * 0.1 }}
                  whileHover={{ y: -5 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <motion.div
                    className={`w-12 h-12 rounded-xl flex items-center justify-center mb-3 ${
                      item.primary ? "bg-primary-foreground/10" : "bg-primary/10"
                    }`}
                    whileHover={{ scale: 1.1, rotate: 5 }}
                  >
                    <item.icon className={`h-6 w-6 ${item.primary ? "text-primary-foreground" : "text-primary"}`} />
                  </motion.div>
                  <span className="font-semibold mb-1">{item.label}</span>
                  <span className={`text-xs ${item.primary ? "text-primary-foreground/70" : "text-muted-foreground"}`}>
                    {item.description}
                  </span>
                </motion.a>
              ))}
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default RecruiterCTA;

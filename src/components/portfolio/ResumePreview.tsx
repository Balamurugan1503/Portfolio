import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { FileText, Download, ExternalLink, Briefcase, GraduationCap, Code, Award } from "lucide-react";

const ResumePreview = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const resumeUrl = "/resume/BALAMURUGAN_G_RESUME.pdf";

  const highlights = [
    { icon: Briefcase, label: "Experience", value: "Summer Intern at Zoho,\nIntern at Dataswitch" },
    { icon: GraduationCap, label: "Education", value: "B.E. Computer Science" },
    { icon: Code, label: "Skills", value: "Python, React, ML, SQL" },
    { icon: Award, label: "Achievement", value: "SIH 2025 Grand Finalist" },
  ];

  return (
    <section id="resume" className="py-16 relative overflow-hidden" ref={ref}>
      {/* Background decorations */}
      <motion.div
        className="absolute left-0 bottom-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl -z-10"
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 0.5 } : {}}
        transition={{ duration: 1.5 }}
      />
      <motion.div
        className="absolute right-10 top-20 w-24 h-24 border border-primary/10 rounded-full animate-spin-slower -z-10"
        initial={{ opacity: 0, scale: 0 }}
        animate={isInView ? { opacity: 1, scale: 1 } : {}}
        transition={{ delay: 0.5 }}
      />

      <div className="container">
        <motion.div
          className="text-center mb-12"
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
            My Resume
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
              View Resume
            </motion.h2>
          </div>

          <motion.p
            className="text-muted-foreground mt-4 max-w-xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.5 }}
          >
            Get a detailed overview of my experience, skills, and qualifications
          </motion.p>
        </motion.div>

        {/* Resume Card */}
        <motion.div
          className="max-w-3xl mx-auto"
          initial={{ opacity: 0, y: 40, scale: 0.95 }}
          animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
          transition={{ delay: 0.6, duration: 0.8 }}
        >
          <div className="relative bg-card border border-border rounded-2xl overflow-hidden shadow-2xl">
            {/* Header */}
            <div className="bg-gradient-to-r from-primary/10 via-primary/5 to-transparent p-8 border-b border-border">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-4">
                  <motion.div
                    className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center"
                    whileHover={{ scale: 1.1, rotate: 5 }}
                  >
                    <FileText className="w-8 h-8 text-primary" />
                  </motion.div>
                  <div>
                    <h3 className="font-display text-2xl font-bold">Balamurugan G</h3>
                    <p className="text-muted-foreground">Software Engineer & Innovator</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Highlights Grid */}
            <div className="p-8">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                {highlights.map((item, index) => (
                  <motion.div
                    key={item.label}
                    className="flex items-center gap-3 p-4 rounded-xl bg-secondary/30 border border-border/50"
                    initial={{ opacity: 0, x: -20 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: 0.7 + index * 0.1 }}
                    whileHover={{ scale: 1.02, backgroundColor: "hsl(var(--secondary))" }}
                  >
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <item.icon className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground uppercase tracking-wide">{item.label}</p>
                      <p className="font-medium text-sm">{item.value}</p>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap justify-center gap-4">
                <motion.a
                  href={resumeUrl}
                  download
                  className="inline-flex items-center gap-2 px-8 py-4 bg-primary text-primary-foreground rounded-full font-medium hover:opacity-90 transition-opacity"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Download className="h-5 w-5" />
                  Download Resume
                </motion.a>

                <motion.a
                  href={resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-8 py-4 border border-border rounded-full font-medium hover:bg-secondary transition-colors"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <ExternalLink className="h-5 w-5" />
                  Open PDF
                </motion.a>
              </div>
            </div>

            {/* Decorative elements */}
            <motion.div
              className="absolute -bottom-10 -right-10 w-32 h-32 bg-primary/5 rounded-full"
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 4, repeat: Infinity }}
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ResumePreview;
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Mail, MapPin, Github, Linkedin, Phone } from "lucide-react";

const socialLinks = [
  { icon: Github, href: "https://github.com/Balamurugan1503", label: "GitHub", color: "hover:bg-foreground hover:text-background" },
  { icon: Linkedin, href: "https://www.linkedin.com/in/balamurugan-gnanasekaran", label: "LinkedIn", color: "hover:bg-primary hover:text-primary-foreground" }
];

const Contact = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="contact" className="py-16 relative overflow-hidden" ref={ref}>
      {/* Animated background elements */}
      <motion.div
        className="absolute left-1/2 bottom-0 -translate-x-1/2 w-[700px] h-[500px] bg-primary/5 morph-shape -z-10"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={isInView ? { opacity: 1, scale: 1 } : {}}
        transition={{ duration: 1.2 }}
      />
      <motion.div
        className="absolute right-10 top-20 w-32 h-32 border border-primary/10 rounded-full animate-spin-slower -z-10"
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : {}}
        transition={{ delay: 0.5 }}
      />

      {/* Floating decorative elements */}
      {[...Array(5)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-2 h-2 bg-primary/20 rounded-full -z-10"
          style={{
            left: `${10 + i * 20}%`,
            top: `${20 + (i % 3) * 25}%`,
          }}
          animate={{
            y: [0, -30, 0],
            opacity: [0.2, 0.6, 0.2],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 4 + i,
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
            Let's Connect
            <motion.span
              className="w-8 h-[2px] bg-primary origin-right"
              initial={{ scaleX: 0 }}
              animate={isInView ? { scaleX: 1 } : {}}
              transition={{ delay: 0.4, duration: 0.6 }}
            />
          </motion.span>
          <div className="overflow-hidden">
            <motion.h2
              className="font-display text-4xl md:text-5xl lg:text-6xl font-bold mb-4"
              initial={{ y: "100%", rotateX: -80 }}
              animate={isInView ? { y: 0, rotateX: 0 } : {}}
              transition={{ delay: 0.3, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            >
              Get In Touch
            </motion.h2>
          </div>
          <motion.p
            className="text-lg text-muted-foreground max-w-xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.5 }}
          >
            Open to internships, collaborations, and exciting opportunities.
          </motion.p>
        </motion.div>

        <motion.div
          className="max-w-2xl mx-auto"
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.4, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="bg-[#080c14] text-white p-10 lg:p-12 relative rounded-3xl shadow-2xl overflow-hidden border border-white/5">
            {/* Background wrapper to clip background decors */}
            <div className="absolute inset-0 rounded-3xl overflow-hidden pointer-events-none">
              {/* Animated gradient overlay */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-primary/5"
                animate={{
                  opacity: [0.2, 0.4, 0.2],
                  backgroundPosition: ["0% 0%", "100% 100%", "0% 0%"]
                }}
                transition={{ duration: 10, repeat: Infinity }}
              />

              {/* Animated grid pattern */}
              <div className="absolute inset-0 opacity-10 animated-grid pointer-events-none" />

              {/* Decorative rotating element */}
              <motion.div
                className="absolute bottom-10 right-10 w-20 h-20 border border-white/10 rounded-full"
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              />
            </div>

            <div className="relative z-10 flex flex-col justify-between h-full min-h-[320px]">
              <div>
                <motion.h3
                  className="font-display text-3xl font-bold tracking-tight text-white mb-2"
                  initial={{ opacity: 0, x: -30 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.6 }}
                >
                  Contact Info
                </motion.h3>
                <p className="text-sm text-slate-400">Let's build something amazing together.</p>
              </div>

              <div className="space-y-6 my-10">
                {[
                  { icon: Mail, label: "Email", value: "balamurugangvb@gmail.com" },
                  { icon: MapPin, label: "Location", value: "Chennai, Tamil Nadu, India" },
                  { icon: Phone, label: "mobile", value: "8489533066" },
                ].map((item, i) => (
                  <motion.div
                    key={item.label}
                    className="flex items-center gap-4 group cursor-pointer"
                    initial={{ opacity: 0, x: -30 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: 0.7 + i * 0.1 }}
                    whileHover={{ x: 8 }}
                  >
                    <motion.div
                      className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-[#A3E635] group-hover:text-black group-hover:scale-110 transition-all duration-300 border border-white/10"
                      whileHover={{ rotate: 10 }}
                    >
                      <item.icon className="h-5 w-5" />
                    </motion.div>
                    <div>
                      <span className="text-xs uppercase tracking-wider text-slate-400 block">{item.label}</span>
                      <p className="font-medium text-white group-hover:text-[#A3E635] transition-colors">{item.value}</p>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Social links with enhanced hover effects */}
              <motion.div
                className="flex gap-3"
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.9 }}
              >
                {socialLinks.map((link, i) => (
                  <motion.a
                    key={link.label}
                    href={link.href}
                    className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white hover:bg-[#A3E635] hover:text-black hover:border-transparent transition-all duration-300"
                    aria-label={link.label}
                    whileHover={{ scale: 1.15, y: -4, rotate: 5 }}
                    whileTap={{ scale: 0.95 }}
                    initial={{ opacity: 0, scale: 0.5, rotate: -180 }}
                    animate={isInView ? { opacity: 1, scale: 1, rotate: 0 } : {}}
                    transition={{ delay: 1 + i * 0.1, type: "spring" }}
                  >
                    <link.icon className="h-5 w-5" />
                  </motion.a>
                ))}
              </motion.div>
            </div>

            {/* Decorative corner with clipping wrapper */}
            <div className="absolute inset-0 rounded-3xl overflow-hidden pointer-events-none">
              <motion.div
                className="absolute -bottom-10 -right-10 w-20 h-20 bg-primary/5 rounded-full"
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 4, repeat: Infinity }}
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
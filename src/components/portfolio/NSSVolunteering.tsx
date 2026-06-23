import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Quote, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const NSSVolunteering = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="nss" className="py-32 relative overflow-hidden" ref={ref}>
      {/* Subtle background elements */}
      <motion.div 
        className="absolute right-0 top-1/4 w-64 h-64 bg-primary/5 rounded-full blur-3xl -z-10"
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 0.5 } : {}}
        transition={{ duration: 1.5 }}
      />
      
      <div className="container">
        <motion.div
          className="max-w-4xl mx-auto"
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* Section header */}
          <div className="text-center mb-16">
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
              Service & Values
              <motion.span
                className="w-8 h-[2px] bg-primary origin-right"
                initial={{ scaleX: 0 }}
                animate={isInView ? { scaleX: 1 } : {}}
                transition={{ delay: 0.4, duration: 0.6 }}
              />
            </motion.span>
            
            <div className="overflow-hidden">
              <motion.h2 
                className="font-display text-4xl md:text-5xl font-bold mb-4"
                initial={{ y: "100%", rotateX: -80 }}
                animate={isInView ? { y: 0, rotateX: 0 } : {}}
                transition={{ delay: 0.3, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              >
                NSS Volunteering
              </motion.h2>
            </div>
            
            <motion.p
              className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.5 }}
            >
              Beyond technology, I actively contribute to society through the National Service Scheme, 
              where service, discipline, and collective responsibility shape my perspective as an engineer 
              and as a human being.
            </motion.p>
          </div>

          {/* Quote highlight */}
          <motion.div
            className="relative bg-card border border-border rounded-2xl p-8 mb-12"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.6 }}
          >
            <Quote className="absolute top-6 left-6 h-8 w-8 text-primary/20" />
            <blockquote className="text-center px-8">
              <p className="text-xl md:text-2xl font-display font-medium text-foreground/90 italic leading-relaxed">
                "Not Me But You"
              </p>
              <footer className="mt-4 text-sm text-muted-foreground">
                — NSS Motto
              </footer>
            </blockquote>
          </motion.div>

          {/* Link to quotes page */}
          <motion.div
            className="text-center"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.8 }}
          >
            <Link to="/nss-quotes">
              <motion.div
                className="inline-flex items-center gap-3 px-6 py-3 rounded-full border border-border bg-card hover:border-primary/50 hover:bg-primary/5 transition-all duration-300 group"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <Quote className="h-4 w-4 text-primary" />
                <span className="font-medium text-sm">Explore Voices of Service</span>
                <ArrowRight className="h-4 w-4 text-primary group-hover:translate-x-1 transition-transform" />
              </motion.div>
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default NSSVolunteering;

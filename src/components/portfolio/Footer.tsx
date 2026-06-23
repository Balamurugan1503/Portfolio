import { motion } from "framer-motion";

const Footer = () => {
  return (
    <footer className="py-16 border-t border-border relative overflow-hidden">
      {/* Background pulse */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-t from-primary/5 to-transparent -z-10"
        animate={{ opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 4, repeat: Infinity }}
      />

      <div className="container">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <motion.span 
              className="font-display text-2xl font-bold block"
              whileHover={{ scale: 1.02 }}
            >
              BALAMURUGAN <span className="text-primary">G.</span>
            </motion.span>
          </motion.div>

          <motion.p
            className="text-muted-foreground text-sm text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            Building the future with code & data.
          </motion.p>

          <motion.p
            className="text-muted-foreground text-sm flex items-center gap-2"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.6 }}
          >
            <motion.span
              className="w-2 h-2 rounded-full bg-primary"
              animate={{ scale: [1, 1.2, 1], opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
            © {new Date().getFullYear()} All rights reserved.
          </motion.p>
        </div>

        {/* Large background text */}
        <motion.div
          className="mt-16 overflow-hidden"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
        >
          <motion.p 
            className="text-[8rem] md:text-[12rem] lg:text-[16rem] font-display font-bold text-muted-foreground/5 leading-none text-center whitespace-nowrap"
            animate={{ x: [0, -100, 0] }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          >
            BALAMURUGAN • ENGINEER • INNOVATOR •
          </motion.p>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;

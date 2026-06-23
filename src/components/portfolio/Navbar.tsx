import { useState, useEffect } from "react";
import { Menu, X, Sparkles, Sun, Moon, FileDown } from "lucide-react";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import { useTheme } from "next-themes";
import { cn } from "@/lib/utils";

const navLinks = [
  { label: "About", href: "/#about" },
  { label: "Skills", href: "/#skills" },
  { label: "Projects", href: "/#projects" },
  { label: "Career", href: "/#career" },
  { label: "NSS", href: "/#nss" },
  { label: "Contact", href: "/#contact" }
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const { theme, setTheme, resolvedTheme } = useTheme();
  const { scrollY } = useScroll();
  const navOpacity = useTransform(scrollY, [0, 100], [0, 1]);

  useEffect(() => {
    setMounted(true);
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleTheme = () => {
    setTheme(resolvedTheme === "dark" ? "light" : "dark");
  };

  const isDark = resolvedTheme === "dark";

  return (
    <>
      <motion.nav
        className={cn(
          "fixed top-0 left-0 right-0 z-50 px-6 py-4 transition-colors duration-500",
          scrolled && "bg-background/90 backdrop-blur-xl border-b border-border/50"
        )}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          {/* Logo */}
          <motion.a
            href="#"
            className="font-display text-xl font-bold tracking-tight group"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <span className="block leading-none transition-colors group-hover:text-primary">BALAMURUGAN</span>
            <span className="block leading-none text-primary">G.</span>
          </motion.a>

          {/* Center - Live status */}
          <motion.div
            className="hidden lg:flex items-center gap-2 px-4 py-2 rounded-full border border-border bg-card/50"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5 }}
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary" />
            </span>
            <span className="text-xs font-medium text-muted-foreground">Available for opportunities</span>
          </motion.div>

          {/* Right side */}
          <motion.div
            className="flex items-center gap-3"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
          >
            {/* Dark Mode Toggle */}
            {mounted && (
              <motion.button
                onClick={toggleTheme}
                className="w-12 h-12 rounded-xl border border-border flex items-center justify-center hover:bg-secondary transition-colors relative overflow-hidden group"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
                initial={{ opacity: 0, rotate: -180 }}
                animate={{ opacity: 1, rotate: 0 }}
                transition={{ delay: 0.4, duration: 0.5 }}
              >
                {/* Animated background glow */}
                <motion.div
                  className="absolute inset-0 rounded-xl"
                  animate={{
                    background: isDark 
                      ? "radial-gradient(circle at center, hsl(var(--primary) / 0.1), transparent)"
                      : "radial-gradient(circle at center, hsl(45 100% 50% / 0.1), transparent)"
                  }}
                  transition={{ duration: 0.5 }}
                />

                <AnimatePresence mode="wait">
                  {isDark ? (
                    <motion.div
                      key="sun"
                      initial={{ rotate: -90, scale: 0, opacity: 0 }}
                      animate={{ rotate: 0, scale: 1, opacity: 1 }}
                      exit={{ rotate: 90, scale: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeOut" }}
                      className="relative"
                    >
                      <Sun className="h-5 w-5 text-yellow-500" />
                      {/* Sun rays animation */}
                      <motion.div
                        className="absolute inset-0 flex items-center justify-center"
                        animate={{ rotate: 360 }}
                        transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                      >
                        {[...Array(8)].map((_, i) => (
                          <motion.div
                            key={i}
                            className="absolute w-0.5 h-1 bg-yellow-400/50 rounded-full"
                            style={{
                              transform: `rotate(${i * 45}deg) translateY(-12px)`,
                            }}
                            animate={{ 
                              opacity: [0.3, 1, 0.3],
                              scale: [0.8, 1.2, 0.8]
                            }}
                            transition={{ 
                              duration: 2, 
                              repeat: Infinity, 
                              delay: i * 0.1 
                            }}
                          />
                        ))}
                      </motion.div>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="moon"
                      initial={{ rotate: 90, scale: 0, opacity: 0 }}
                      animate={{ rotate: 0, scale: 1, opacity: 1 }}
                      exit={{ rotate: -90, scale: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeOut" }}
                      className="relative"
                    >
                      <Moon className="h-5 w-5 text-slate-700" />
                      {/* Stars animation */}
                      <motion.div
                        className="absolute -top-1 -right-1 w-1 h-1 bg-slate-400 rounded-full"
                        animate={{ 
                          opacity: [0, 1, 0],
                          scale: [0.5, 1, 0.5]
                        }}
                        transition={{ duration: 2, repeat: Infinity }}
                      />
                      <motion.div
                        className="absolute -bottom-0.5 -left-1 w-0.5 h-0.5 bg-slate-400 rounded-full"
                        animate={{ 
                          opacity: [0, 1, 0],
                          scale: [0.5, 1, 0.5]
                        }}
                        transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
                      />
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Ripple effect on click */}
                <motion.div
                  className="absolute inset-0 rounded-xl bg-primary/20"
                  initial={{ scale: 0, opacity: 1 }}
                  whileTap={{ scale: 2, opacity: 0 }}
                  transition={{ duration: 0.4 }}
                />
              </motion.button>
            )}

            <motion.a
              href="/resume/BALAMURUGAN_G_RESUME.pdf"
              target="_blank"
              rel="noopener noreferrer"
              download
              className="hidden md:flex items-center gap-2 border border-border px-4 py-2.5 rounded-full font-medium text-sm hover:bg-secondary transition-colors"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <FileDown className="h-4 w-4" />
              Resume
            </motion.a>

            <motion.a
              href="/#contact"
              className="hidden md:flex items-center gap-2 bg-primary text-primary-foreground px-5 py-2.5 rounded-full font-medium text-sm overflow-hidden relative group"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <span className="relative z-10 flex items-center gap-2">
                <Sparkles className="h-4 w-4" />
                HIRE ME
              </span>
              <motion.div
                className="absolute inset-0 bg-foreground"
                initial={{ x: "-100%" }}
                whileHover={{ x: 0 }}
                transition={{ duration: 0.3 }}
              />
            </motion.a>
            
            <motion.button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="w-12 h-12 rounded-xl border border-border flex items-center justify-center hover:bg-secondary transition-colors relative overflow-hidden group"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              aria-label="Menu"
            >
              <AnimatePresence mode="wait">
                {mobileOpen ? (
                  <motion.div
                    key="close"
                    initial={{ rotate: -90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: 90, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <X className="h-5 w-5" />
                  </motion.div>
                ) : (
                  <motion.div
                    key="menu"
                    initial={{ rotate: 90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: -90, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Menu className="h-5 w-5" />
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.button>
          </motion.div>
        </div>
      </motion.nav>

      {/* Full screen menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="fixed inset-0 bg-background z-40 pt-24"
            initial={{ clipPath: "circle(0% at calc(100% - 40px) 40px)" }}
            animate={{ clipPath: "circle(150% at calc(100% - 40px) 40px)" }}
            exit={{ clipPath: "circle(0% at calc(100% - 40px) 40px)" }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="container h-full flex flex-col">
              <div className="flex-1 flex flex-col justify-center gap-4 pb-20">
                {navLinks.map((link, i) => (
                  <motion.div
                    key={link.label}
                    className="overflow-hidden"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.1 + i * 0.08 }}
                  >
                    <motion.a
                      href={link.href}
                      className="text-5xl md:text-7xl lg:text-8xl font-display font-bold block relative group"
                      onClick={() => setMobileOpen(false)}
                      initial={{ y: "100%" }}
                      animate={{ y: 0 }}
                      transition={{ delay: 0.1 + i * 0.08, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                      whileHover={{ x: 20 }}
                    >
                      <span className="relative z-10 transition-colors duration-300 group-hover:text-primary">
                        {link.label}
                      </span>
                      <motion.span
                        className="absolute left-0 top-1/2 -translate-y-1/2 text-primary/10 text-[12rem] font-bold pointer-events-none"
                        initial={{ opacity: 0, x: -50 }}
                        whileHover={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        0{i + 1}
                      </motion.span>
                    </motion.a>
                  </motion.div>
                ))}
              </div>

              {/* Footer in menu with theme toggle */}
              <motion.div
                className="py-8 border-t border-border flex justify-between items-center text-sm text-muted-foreground"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
              >
                <span>Chennai, India</span>
                
                {/* Mobile theme toggle */}
                {mounted && (
                  <motion.button
                    onClick={toggleTheme}
                    className="flex items-center gap-2 px-4 py-2 rounded-full border border-border hover:bg-secondary transition-colors"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <AnimatePresence mode="wait">
                      {isDark ? (
                        <motion.div
                          key="sun-mobile"
                          initial={{ rotate: -90, opacity: 0 }}
                          animate={{ rotate: 0, opacity: 1 }}
                          exit={{ rotate: 90, opacity: 0 }}
                          className="flex items-center gap-2"
                        >
                          <Sun className="h-4 w-4 text-yellow-500" />
                          <span>Light</span>
                        </motion.div>
                      ) : (
                        <motion.div
                          key="moon-mobile"
                          initial={{ rotate: 90, opacity: 0 }}
                          animate={{ rotate: 0, opacity: 1 }}
                          exit={{ rotate: -90, opacity: 0 }}
                          className="flex items-center gap-2"
                        >
                          <Moon className="h-4 w-4 text-slate-700" />
                          <span>Dark</span>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.button>
                )}

                <span>© {new Date().getFullYear()}</span>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
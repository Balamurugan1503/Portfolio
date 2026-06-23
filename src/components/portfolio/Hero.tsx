import { motion, useScroll, useTransform, useMotionValue, useSpring, AnimatePresence } from "framer-motion";
import { GraduationCap, MapPin, Trophy, ArrowDown, MousePointer, Sparkles, Code, Zap } from "lucide-react";
import { useRef, useEffect, useState } from "react";
import profileImg from "@/assets/profile.jpg";

const Hero = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [0, 150]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, -100]);
  const y3 = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 0.9]);

  // Mouse tracking for spotlight effect
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 50, damping: 20 });
  const springY = useSpring(mouseY, { stiffness: 50, damping: 20 });

  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const words = ["ASPIRING.", "SOFTWARE.", "DEVELOPER."];
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentWordIndex((prev) => (prev + 1) % words.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  // Floating particles
  const particles = Array.from({ length: 20 }, (_, i) => ({
    id: i,
    size: Math.random() * 4 + 2,
    x: Math.random() * 100,
    delay: Math.random() * 5,
    duration: Math.random() * 10 + 10,
  }));

  return (
    <section ref={containerRef} className="min-h-screen relative overflow-hidden flex items-center gradient-mesh">
      {/* Animated spotlight following cursor */}
      <motion.div
        className="pointer-events-none fixed inset-0 z-0 opacity-30"
        style={{
          background: `radial-gradient(600px circle at ${springX}px ${springY}px, hsl(var(--primary) / 0.15), transparent 40%)`,
        }}
      />

      {/* Animated grid background */}
      <div className="absolute inset-0 animated-grid opacity-50" />

      {/* Floating particles */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {particles.map((particle) => (
          <motion.div
            key={particle.id}
            className="absolute rounded-full bg-primary/30"
            style={{
              width: particle.size,
              height: particle.size,
              left: `${particle.x}%`,
              bottom: "-20px",
            }}
            animate={{
              y: [0, -window.innerHeight - 100],
              x: [0, Math.sin(particle.id) * 100],
              opacity: [0, 1, 1, 0],
            }}
            transition={{
              duration: particle.duration,
              repeat: Infinity,
              delay: particle.delay,
              ease: "linear",
            }}
          />
        ))}
      </div>

      {/* Animated background blobs with parallax */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <motion.div
          className="absolute top-20 left-[5%] w-72 h-72 bg-muted-foreground/5 morph-shape"
          style={{ y: y1 }}
          initial={{ opacity: 0, scale: 0.5, rotate: -10 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
        />
        <motion.div
          className="absolute top-32 right-[10%] w-[500px] h-[500px] bg-primary/5 morph-shape animate-blob"
          style={{ y: y2 }}
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, delay: 0.2, ease: "easeOut" }}
        />
        <motion.div
          className="absolute bottom-10 left-[25%] w-96 h-96 bg-muted-foreground/3 morph-shape animate-float-slow"
          style={{ y: y3 }}
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, delay: 0.4, ease: "easeOut" }}
        />

        {/* Decorative rings */}
        <motion.div
          className="absolute top-1/4 right-[15%] w-64 h-64 border border-primary/10 rounded-full animate-spin-slower"
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1, duration: 1 }}
        />
        <motion.div
          className="absolute bottom-1/3 left-[10%] w-48 h-48 border border-muted-foreground/10 rounded-full animate-spin-slow"
          style={{ animationDirection: "reverse" }}
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.2, duration: 1 }}
        />

        {/* Floating icons */}
        <motion.div
          className="absolute top-1/3 right-[20%] text-primary/20"
          animate={{
            y: [0, -15, 0],
            rotate: [0, 10, 0],
            scale: [1, 1.1, 1]
          }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        >
          <Code className="w-8 h-8" />
        </motion.div>
        <motion.div
          className="absolute bottom-1/3 left-[12%] text-primary/15"
          animate={{
            y: [0, -20, 0],
            rotate: [0, -15, 0]
          }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        >
          <Zap className="w-6 h-6" />
        </motion.div>
        <motion.div
          className="absolute top-1/2 right-[8%] text-primary/10"
          animate={{
            y: [0, -25, 0],
            x: [0, 10, 0]
          }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        >
          <Sparkles className="w-10 h-10" />
        </motion.div>
      </div>

      {/* Profile Picture */}
      <motion.div
        className="absolute right-[5%] xl:right-[10%] top-[30%] -translate-y-1/2 hidden lg:block z-20"
        initial={{ opacity: 0, scale: 0.8, x: 50 }}
        animate={{ opacity: 1, scale: 1, x: 0 }}
        transition={{ delay: 0.8, duration: 1, ease: [0.16, 1, 0.3, 1] }}
      >
        <motion.div
          className="relative group cursor-pointer"
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
        >
          {/* Glow effect behind image - enhances on hover */}
          <motion.div
            className="absolute inset-0 bg-primary/20 rounded-full blur-3xl transition-all duration-500 group-hover:bg-primary/40 group-hover:blur-[60px]"
            animate={{ scale: [1, 1.1, 1], opacity: [0.3, 0.5, 0.3] }}
            transition={{ duration: 4, repeat: Infinity }}
          />
          {/* Decorative ring - speeds up on hover */}
          <motion.div
            className="absolute -inset-3 border-2 border-primary/20 rounded-full transition-all duration-300 group-hover:border-primary/50 group-hover:-inset-4"
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          />
          <motion.div
            className="absolute -inset-6 border border-primary/10 rounded-full transition-all duration-300 group-hover:border-primary/30 group-hover:-inset-8"
            animate={{ rotate: -360 }}
            transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
          />
          {/* Profile image container */}
          <div className="relative w-72 h-72 lg:w-80 lg:h-80 xl:w-96 xl:h-96 rounded-full overflow-hidden border-4 border-background shadow-2xl transition-all duration-300 group-hover:border-primary/30 group-hover:shadow-primary/20 group-hover:shadow-[0_0_40px_10px]">
            <img
              src={profileImg}
              alt="Balamurugan G"
              className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-110"
            />
            {/* Overlay on hover */}
            <div className="absolute inset-0 bg-gradient-to-t from-primary/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </div>
        </motion.div>
      </motion.div>

      {/* Main content */}
      <motion.div
        className="container relative z-10 pt-32 pb-20"
        style={{ opacity, scale }}
      >
        <div className="max-w-5xl">
          {/* Animated subtitle with typewriter effect */}
          <div className="overflow-hidden mb-4">
            <motion.p
              className="text-sm font-medium tracking-widest uppercase text-muted-foreground flex items-center gap-2"
              initial={{ y: "100%", opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <motion.span
                className="w-8 h-[2px] bg-primary"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ delay: 0.5, duration: 0.6 }}
              />
              SOFTWARE ENGINEER ASPIRANT • EX-ZOHO INTERN • SIH 2025 FINALIST
            </motion.p>
          </div>

          {/* Animated main headline with word cycling */}
          <h1 className="font-display text-6xl sm:text-7xl lg:text-8xl xl:text-[9rem] font-bold leading-[0.85] tracking-tight mb-10">
            {words.map((word, i) => (
              <div key={word} className="overflow-hidden relative">
                <motion.span
                  className={`block ${i === 1 ? "text-primary" : i === 2 ? "text-muted-foreground/20" : ""}`}
                  initial={{ y: "100%", rotateX: -80 }}
                  animate={{ y: 0, rotateX: 0 }}
                  transition={{
                    duration: 0.8,
                    delay: (i + 1) * 0.15,
                    ease: [0.16, 1, 0.3, 1]
                  }}
                >
                  {word}
                </motion.span>
                {/* Shimmer effect on text */}
                {i === 1 && (
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-primary/20 to-transparent"
                    animate={{ x: ["-100%", "100%"] }}
                    transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
                  />
                )}
              </div>
            ))}
          </h1>

          <motion.p
            className="text-lg md:text-xl text-muted-foreground max-w-xl mb-10"
            initial={{ opacity: 0, y: 30, filter: "blur(10px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ delay: 0.8, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            Final Year Computer Science Engineering student with hands-on industry experience as a Zoho Summer Intern, driven by curiosity, innovation, and a passion for building impactful technology
          </motion.p>

          <motion.div
            className="flex flex-wrap items-center gap-6 text-sm text-muted-foreground"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 0.8 }}
          >
            <motion.span
              className="flex items-center gap-2 group cursor-pointer"
              whileHover={{ x: 5, color: "hsl(var(--foreground))" }}
              transition={{ duration: 0.3 }}
            >
              <motion.div
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.5 }}
              >
                <GraduationCap className="h-4 w-4 text-primary" />
              </motion.div>
              Sri Venkateswara College of Engineering
            </motion.span>
            <motion.span
              className="w-1.5 h-1.5 rounded-full bg-primary"
              animate={{ scale: [1, 1.5, 1], opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
            <motion.span
              className="flex items-center gap-2 group cursor-pointer"
              whileHover={{ x: 5, color: "hsl(var(--foreground))" }}
              transition={{ duration: 0.3 }}
            >
              <motion.div
                animate={{ y: [0, -3, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <MapPin className="h-4 w-4 text-primary" />
              </motion.div>
              Chennai, India
            </motion.span>
          </motion.div>
        </div>

        {/* Scroll indicator with enhanced animation */}
        <motion.div
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5, duration: 0.8 }}
        >
          <motion.div
            className="flex flex-col items-center gap-3 text-muted-foreground cursor-pointer group"
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            whileHover={{ scale: 1.1 }}
          >
            <motion.span
              className="text-xs tracking-widest uppercase group-hover:text-primary transition-colors"
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              Scroll
            </motion.span>
            <motion.div
              className="w-6 h-10 rounded-full border-2 border-current flex justify-center pt-2 group-hover:border-primary transition-colors relative overflow-hidden"
            >
              <motion.div
                className="w-1 h-2 rounded-full bg-current group-hover:bg-primary transition-colors"
                animate={{ y: [0, 12, 0], opacity: [1, 0.3, 1] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
              />
              {/* Glow effect on hover */}
              <motion.div
                className="absolute inset-0 bg-primary/20 rounded-full opacity-0 group-hover:opacity-100"
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 1, repeat: Infinity }}
              />
            </motion.div>
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Corner decoration with rotating ring */}
      <motion.div
        className="absolute top-20 right-10 hidden xl:block"
        initial={{ opacity: 0, rotate: -45, scale: 0 }}
        animate={{ opacity: 1, rotate: 0, scale: 1 }}
        transition={{ delay: 1.3, duration: 1, ease: "easeOut" }}
      >
        <div className="relative">
          <div className="w-24 h-24 border border-border/50 rounded-full animate-spin-slow" />
          <div className="absolute inset-2 border border-primary/30 rounded-full animate-spin-slow" style={{ animationDirection: "reverse", animationDuration: "15s" }} />
          <motion.div
            className="absolute inset-0 flex items-center justify-center"
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <div className="w-2 h-2 bg-primary rounded-full" />
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
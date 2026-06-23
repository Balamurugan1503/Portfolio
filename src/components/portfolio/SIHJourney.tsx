import { motion, useInView, AnimatePresence } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { 
  Trophy, 
  Rocket, 
  Users, 
  Target, 
  Clock, 
  Sparkles,
  ChevronRight,
  Zap,
  Award,
  Check,
  X,
  ChevronLeft
} from "lucide-react";
import { cn } from "@/lib/utils";

// Import Sih Images
import sihImg1 from "@/assets/sih/sih-img-1.jpg";
import sihImg2 from "@/assets/sih/sih-img-2.jpg";
import sihImg3 from "@/assets/sih/sih-img-3.jpg";
import sihImg4 from "@/assets/sih/sih-img-4.jpg";
import sihImg5 from "@/assets/sih/sih-img-5.jpg";
import sihImg6 from "@/assets/sih/sih-img-6.jpg";

const timelineEvents = [
  {
    title: "Team Formation",
    description: "Formed a team of 6 members with expertise in AI/ML, Backend, and Frontend.",
    icon: Users,
    tag: "Phase 1"
  },
  {
    title: "Internal Hackathon",
    description: "Selected as a Top Performing Team and represented our college at the next stage.",
    icon: Target,
    tag: "Phase 2"
  },
  {
    title: "Grand Finale Qualification",
    description: "Qualified for the SIH 2025 Grand Finale among 65,000+ teams across India.",
    icon: Rocket,
    tag: "Phase 3"
  },
  {
    title: "SIH 2025 Grand Finale",
    description: "National-level finalist competing with the best teams in India.",
    icon: Trophy,
    tag: "Finals"
  }
];

const highlights = [
  { value: "Grand Finalist", label: "🏆 Status", icon: Trophy, desc: "National Finalist" },
  { value: "Team of 6", label: "👥 Collaboration", icon: Users, desc: "Dev & ML Experts" },
  { value: "36 Hours", label: "⏱ Duration", icon: Clock, desc: "Continuous Coding" },
  { value: "65,000+ Teams", label: "🚀 Competition", icon: Rocket, desc: "Nationwide Selection" }
];

const galleryImages = [
  { 
    src: sihImg6, 
    title: "Team Formation", 
    desc: "Assembled our team at SVCE, organizing roles and technical expertise in AI/ML, Backend, and Frontend." 
  },
  { 
    src: sihImg3, 
    title: "Internal Hackathon", 
    desc: "Competing in the college selection rounds, refining our project statements and system designs." 
  },
  { 
    src: sihImg2, 
    title: "PPT Presentation", 
    desc: "Demonstrating crop recommendation solutions and agricultural database parameters to evaluators." 
  },
  { 
    src: sihImg4, 
    title: "Top 500 Selection", 
    desc: "Selected nationwide in the Top 500 to qualify for the Grand Finale among thousands of entrants." 
  },
  { 
    src: sihImg1, 
    title: "SIH Grand Finale", 
    desc: "Deploying our crop advisory platform 'Fasal Sahayak' during the continuous 36-hour hackathon in Pune." 
  },
  { 
    src: sihImg5, 
    title: "Team Moments", 
    desc: "Reviewing our Table 4 workspace materials, official swags, and student ID allocations." 
  }
];

const slideVariants = {
  enter: (direction: number) => ({
    x: direction > 0 ? "100%" : "-100%",
    opacity: 0
  }),
  center: {
    x: 0,
    opacity: 1
  },
  exit: (direction: number) => ({
    x: direction < 0 ? "100%" : "-100%",
    opacity: 0
  })
};

const SIHJourney = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [hoveredStep, setHoveredStep] = useState<number | null>(null);
  const [hoveredHighlight, setHoveredHighlight] = useState<number | null>(null);
  
  // Carousel States
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [direction, setDirection] = useState<number>(0);

  // Auto-slide effect every 4 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      handleNext();
    }, 4000);
    return () => clearInterval(timer);
  }, [currentIndex]);

  const handleNext = () => {
    setDirection(1);
    setCurrentIndex((prev) => (prev + 1) % galleryImages.length);
  };

  const handlePrev = () => {
    setDirection(-1);
    setCurrentIndex((prev) => (prev - 1 + galleryImages.length) % galleryImages.length);
  };

  return (
    <section id="sih-journey" className="py-20 relative overflow-hidden" ref={ref}>
      {/* Animated background highlights */}
      <motion.div
        className="absolute inset-0 -z-10"
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : {}}
        transition={{ duration: 1 }}
      >
        <div className="absolute top-10 left-1/4 w-72 h-72 bg-[#A3E635]/5 rounded-full blur-3xl" />
        <div className="absolute bottom-10 right-1/4 w-80 h-80 bg-[#A3E635]/3 rounded-full blur-3xl" />
      </motion.div>

      <div className="container px-4 md:px-8 max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <motion.span
            className="text-[#A3E635] text-xs font-semibold tracking-widest uppercase mb-3 inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#A3E635]/10 border border-[#A3E635]/20"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: 0.1 }}
          >
            National Achievement
          </motion.span>
          <div className="overflow-hidden mt-2">
            <motion.h2
              className="font-display text-4xl md:text-5xl font-extrabold tracking-tight text-foreground"
              initial={{ y: "100%" }}
              animate={isInView ? { y: 0 } : {}}
              transition={{ delay: 0.2, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            >
              Smart India Hackathon 2025
            </motion.h2>
          </div>
          <motion.p
            className="text-muted-foreground mt-3 text-sm md:text-base font-medium max-w-xl mx-auto"
            initial={{ opacity: 0, y: 10 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.3 }}
          >
            National Finalist | Innovation • Collaboration • Impact
          </motion.p>
        </motion.div>

        {/* Stats Row */}
        <motion.div
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.4, duration: 0.5 }}
        >
          {highlights.map((stat, i) => {
            const IconComponent = stat.icon;
            return (
              <motion.div
                key={stat.label}
                className={cn(
                  "bg-card/25 backdrop-blur-md border border-border/40 rounded-2xl p-4 text-center transition-all duration-300 relative overflow-hidden group hover:border-[#A3E635]/40",
                  hoveredHighlight === i && "shadow-[0_0_20px_rgba(163,230,53,0.15)] -translate-y-1"
                )}
                onMouseEnter={() => setHoveredHighlight(i)}
                onMouseLeave={() => setHoveredHighlight(null)}
                initial={{ opacity: 0, y: 15 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.4 + i * 0.1 }}
              >
                {/* Micro-glow background on hover */}
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10"
                  style={{
                    background: "radial-gradient(circle at 50% 50%, rgba(163, 230, 83, 0.08), transparent 70%)"
                  }}
                />
                
                <IconComponent className="h-6 w-6 text-[#A3E635] mx-auto mb-2.5 group-hover:scale-110 transition-transform duration-300" />
                <div className="font-display text-lg md:text-xl font-bold text-foreground tracking-tight">
                  {stat.value}
                </div>
                <div className="text-xs text-muted-foreground font-medium mt-0.5">
                  {stat.desc}
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Main Content Layout */}
        <div className="grid lg:grid-cols-5 gap-8 items-stretch mb-16">
          
          {/* Hero Card */}
          <motion.div
            className="lg:col-span-2 bg-card/20 backdrop-blur-xl border border-border/30 rounded-3xl p-6 md:p-8 flex flex-col justify-between relative overflow-hidden group hover:border-[#A3E635]/30 hover:shadow-[0_0_30px_rgba(163,230,53,0.1)] transition-all duration-500"
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.6, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* Spotlight decoration */}
            <div
              className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
              style={{
                background: "radial-gradient(circle at 10% 10%, rgba(163, 230, 83, 0.12), transparent 50%)"
              }}
            />

            <div>
              {/* Badge */}
              <div className="flex items-center justify-between mb-6">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-[#A3E635]/15 text-[#A3E635] border border-[#A3E635]/30">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#A3E635] opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-[#A3E635]"></span>
                  </span>
                  SIH 2025 Grand Finalist
                </span>
                
                <Trophy className="h-5 w-5 text-[#A3E635] animate-pulse" />
              </div>

              {/* Title & description */}
              <h3 className="font-display text-2xl md:text-3xl font-bold tracking-tight text-foreground mb-4">
                Fasal Sahayak
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed mb-6 font-medium">
                Developing an innovative smart agriculture platform designed to support farmers nationwide.
                Recognized for technical excellence and impact among thousands of ideas.
              </p>
            </div>

            {/* Quick Stats list */}
            <div className="space-y-3 pt-4 border-t border-border/25">
              {[
                { label: "Selected among 65,000+ teams nationwide", icon: Rocket },
                { label: "36-hour National Hackathon", icon: Clock },
                { label: "Team of 6 members", icon: Users }
              ].map((item, index) => {
                const ItemIcon = item.icon;
                return (
                  <div key={index} className="flex items-center gap-3 text-xs text-foreground/80 font-semibold group/item">
                    <div className="w-7 h-7 rounded-lg bg-[#A3E635]/10 flex items-center justify-center text-[#A3E635] group-hover/item:bg-[#A3E635] group-hover/item:text-black transition-colors duration-300">
                      <ItemIcon className="h-3.5 w-3.5" />
                    </div>
                    <span>{item.label}</span>
                  </div>
                );
              })}
            </div>

            {/* Corner spark icon */}
            <div className="absolute -bottom-6 -right-6 w-16 h-16 bg-[#A3E635]/5 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
              <Sparkles className="w-5 h-5 text-[#A3E635]/30" />
            </div>
          </motion.div>

          {/* Stepper Timeline */}
          <motion.div
            className="lg:col-span-3 bg-card/20 backdrop-blur-xl border border-border/30 rounded-3xl p-6 md:p-8 relative flex flex-col justify-center"
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.7, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* Timeline connection line */}
            <div className="absolute left-[34px] md:left-[42px] top-10 bottom-10 w-[2px] bg-border/40 overflow-hidden">
              <motion.div
                className="w-full h-full bg-gradient-to-b from-[#A3E635] to-[#A3E635]/20 origin-top"
                initial={{ scaleY: 0 }}
                animate={isInView ? { scaleY: 1 } : {}}
                transition={{ delay: 1, duration: 1.2, ease: "easeOut" }}
              />
            </div>

            <div className="space-y-6 relative">
              {timelineEvents.map((event, index) => {
                const StepIcon = event.icon;
                return (
                  <motion.div
                    key={event.title}
                    className="relative flex gap-4 md:gap-6 items-start group"
                    onMouseEnter={() => setHoveredStep(index)}
                    onMouseLeave={() => setHoveredStep(null)}
                    initial={{ opacity: 0, y: 15 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: 0.8 + index * 0.15, duration: 0.5 }}
                  >
                    {/* Node indicator */}
                    <div
                      className={cn(
                        "z-10 w-10 h-10 md:w-12 md:h-12 rounded-xl flex items-center justify-center bg-card border border-border/80 text-muted-foreground transition-all duration-300 flex-shrink-0",
                        hoveredStep === index
                          ? "border-[#A3E635] text-[#A3E635] shadow-[0_0_15px_rgba(163,230,53,0.3)] bg-black/5 dark:bg-white/5"
                          : "group-hover:border-[#A3E635]/60 group-hover:text-[#A3E635]/80"
                      )}
                    >
                      <StepIcon className="h-4 w-4 md:h-5 md:w-5 transition-transform duration-300 group-hover:scale-110" />
                    </div>

                    {/* Step Content */}
                    <div className="flex-1 pt-1 md:pt-1.5">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-[10px] font-bold tracking-widest text-[#A3E635] uppercase bg-[#A3E635]/10 px-2 py-0.5 rounded-md border border-[#A3E635]/15">
                          {event.tag}
                        </span>
                        <h4 className="font-display text-sm md:text-base font-bold text-foreground transition-colors duration-300 group-hover:text-[#A3E635]">
                          {event.title}
                        </h4>
                      </div>
                      <p className="text-xs md:text-sm text-muted-foreground font-medium leading-relaxed group-hover:text-foreground/90 transition-colors duration-300">
                        {event.description}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

        </div>

        {/* Separator */}
        <div className="w-full h-px bg-border/20 mb-16" />

        {/* Fullscreen Modern Image Carousel Gallery */}
        <div className="relative w-full max-w-4xl mx-auto flex flex-col items-center">
          
          {/* Carousel Frame Wrapper */}
          <div className="relative w-full aspect-[16/10] md:aspect-[16/9] rounded-[24px] overflow-hidden border border-border/30 shadow-[0_0_40px_rgba(163,230,53,0.04)] group select-none">
            
            {/* Sliding animation container */}
            <div className="absolute inset-0 w-full h-full bg-black/20">
              <AnimatePresence initial={false} custom={direction}>
                <motion.div
                  key={currentIndex}
                  custom={direction}
                  variants={slideVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{
                    x: { type: "spring", stiffness: 300, damping: 30 },
                    opacity: { duration: 0.25 }
                  }}
                  className="absolute inset-0 w-full h-full cursor-grab active:cursor-grabbing"
                  drag="x"
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.8}
                  onDragEnd={(e, info) => {
                    const swipeThreshold = 55;
                    if (info.offset.x < -swipeThreshold) {
                      handleNext();
                    } else if (info.offset.x > swipeThreshold) {
                      handlePrev();
                    }
                  }}
                >
                  <img
                    src={galleryImages[currentIndex].src}
                    alt={galleryImages[currentIndex].title}
                    className="w-full h-full object-cover transition-transform ease-out scale-100 group-hover:scale-105 pointer-events-none select-none"
                    style={{ transitionDuration: "1200ms" }}
                  />
                  
                  {/* Dark overlay gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-black/30 pointer-events-none" />
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Top Left Badge */}
            <div className="absolute top-6 left-6 z-20 flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold bg-[#A3E635]/15 text-[#A3E635] border border-[#A3E635]/35 backdrop-blur-md shadow-[0_0_15px_rgba(163,230,53,0.1)]">
              <Trophy className="w-3.5 h-3.5 text-[#A3E635]" />
              🏆 SIH 2025 Grand Finalist
            </div>

            {/* Top Right Counter */}
            <div className="absolute top-6 right-6 z-20 px-3.5 py-1.5 rounded-full text-xs font-bold bg-black/40 text-white/80 border border-white/10 backdrop-blur-md tracking-wider">
              {currentIndex + 1} / {galleryImages.length}
            </div>

            {/* Nav Arrows */}
            <button
              onClick={(e) => { e.stopPropagation(); handlePrev(); }}
              className="absolute left-4 top-1/2 -translate-y-1/2 z-30 w-10 h-10 rounded-full bg-black/30 border border-white/10 flex items-center justify-center text-white hover:bg-[#A3E635] hover:text-black transition-colors duration-300 shadow-md backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            
            <button
              onClick={(e) => { e.stopPropagation(); handleNext(); }}
              className="absolute right-4 top-1/2 -translate-y-1/2 z-30 w-10 h-10 rounded-full bg-black/30 border border-white/10 flex items-center justify-center text-white hover:bg-[#A3E635] hover:text-black transition-colors duration-300 shadow-md backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            >
              <ChevronRight className="w-5 h-5" />
            </button>

          </div>

          {/* Glassmorphism Caption Panel BELOW the image */}
          <div className="w-full max-w-4xl mt-6 rounded-2xl bg-card/20 backdrop-blur-xl border border-border/30 p-5 flex flex-col text-center hover:shadow-[0_0_15px_rgba(163,230,53,0.08)] transition-all duration-300">
            <span className="text-[10px] font-bold tracking-widest text-[#A3E635] uppercase mb-1 block">
              SIH 2025 Journey Milestone
            </span>
            <h4 className="font-display text-lg md:text-xl font-bold text-foreground mb-1 tracking-tight">
              {galleryImages[currentIndex].title}
            </h4>
            <p className="text-xs md:text-sm text-muted-foreground font-medium leading-relaxed max-w-2xl mx-auto">
              {galleryImages[currentIndex].desc}
            </p>
          </div>

          {/* Dot Indicators */}
          <div className="flex justify-center gap-2.5 mt-6">
            {galleryImages.map((_, index) => (
              <button
                key={index}
                onClick={() => {
                  setDirection(index > currentIndex ? 1 : -1);
                  setCurrentIndex(index);
                }}
                className={cn(
                  "w-2 h-2 rounded-full transition-all duration-350",
                  index === currentIndex 
                    ? "bg-[#A3E635] w-6" 
                    : "bg-muted-foreground/30 hover:bg-[#A3E635]/50"
                )}
              />
            ))}
          </div>

          {/* SVCE Bottom Quote */}
          <motion.div
            className="max-w-2xl mx-auto text-center mt-12 mb-6 px-4"
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-sm md:text-base italic font-semibold text-muted-foreground/80 leading-relaxed relative py-4">
              <span className="text-4xl text-[#A3E635]/25 font-serif absolute -top-1 left-4 md:left-24">“</span>
              From an idea at SVCE to the SIH 2025 Grand Finale — a journey powered by innovation, teamwork, and perseverance.
              <span className="text-4xl text-[#A3E635]/25 font-serif absolute -bottom-4 right-4 md:right-24">”</span>
            </p>
          </motion.div>

        </div>

      </div>
    </section>
  );
};

export default SIHJourney;

import { useRef } from "react";
import { motion, useScroll, useTransform, useInView } from "framer-motion";
import { Quote, ArrowLeft, Heart } from "lucide-react";
import { Link } from "react-router-dom";

import communityImg from "@/assets/nss/community-interaction.jpg";
import cleanlinessImg from "@/assets/nss/cleanliness-drive.jpg";
import schoolImg from "@/assets/nss/school-students.jpg";
import awarenessImg from "@/assets/nss/awareness-poster.jpg";
import certificateImg from "@/assets/nss/certificate.png";
import wasteCollectionImg from "@/assets/nss/waste-collection.jpg";
import teamPhotoImg from "@/assets/nss/team-photo.jpg";

const galleryImages = [
  { src: teamPhotoImg, alt: "NSS Team Photo", caption: "Our dedicated team of volunteers" },
  { src: wasteCollectionImg, alt: "Waste Collection Drive", caption: "Community waste collection initiative" },
  { src: communityImg, alt: "Community Interaction", caption: "Engaging with villagers" },
  { src: cleanlinessImg, alt: "Cleanliness Drive", caption: "Keeping our surroundings clean" },
  { src: schoolImg, alt: "School Students", caption: "Educating the next generation" },
  { src: awarenessImg, alt: "Awareness Campaign", caption: "Spreading health awareness" },
];

const quotes = [
  {
    text: "Not Me But You",
    author: "NSS Motto",
  },
  {
    text: "The best way to find yourself is to lose yourself in the service of others.",
    author: "Mahatma Gandhi",
  },
  {
    text: "Be the change that you wish to see in the world.",
    author: "Mahatma Gandhi",
  },
];

const FadeInSection = ({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 60 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, delay, ease: [0.25, 0.46, 0.45, 0.94] }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

const ParallaxImage = ({ 
  src, 
  alt, 
  children, 
  overlayDirection = "left",
  objectPosition = "center"
}: { 
  src: string; 
  alt: string; 
  children: React.ReactNode;
  overlayDirection?: "left" | "right" | "bottom";
  objectPosition?: string;
}) => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });
  
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [1.1, 1, 1.05]);
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0.3, 1, 1, 0.3]);
  
  const overlayClass = {
    left: "bg-gradient-to-r from-background/95 via-background/60 to-transparent",
    right: "bg-gradient-to-l from-background/95 via-background/60 to-transparent",
    bottom: "bg-gradient-to-t from-background via-background/60 to-background/30"
  };
  
  return (
    <section ref={ref} className="relative h-[90vh] overflow-hidden">
      <motion.div 
        className="absolute inset-0 bg-cover"
        style={{ 
          backgroundImage: `url(${src})`,
          backgroundPosition: objectPosition,
          y,
          scale,
        }}
      />
      <motion.div 
        className={`absolute inset-0 ${overlayClass[overlayDirection]}`}
        style={{ opacity }}
      />
      {children}
    </section>
  );
};

const NSSQuotes = () => {
  const heroRef = useRef(null);
  const { scrollYProgress: heroProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"]
  });
  
  const heroY = useTransform(heroProgress, [0, 1], ["0%", "50%"]);
  const heroOpacity = useTransform(heroProgress, [0, 0.5], [1, 0]);
  const heroScale = useTransform(heroProgress, [0, 0.5], [1, 0.9]);

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <motion.header
        className="fixed top-0 left-0 right-0 z-50 px-6 py-4 bg-background/60 backdrop-blur-xl"
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <Link to="/#nss">
            <motion.div
              className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
              whileHover={{ x: -5 }}
              transition={{ type: "spring", stiffness: 400 }}
            >
              <ArrowLeft className="h-4 w-4" />
              <span className="text-sm font-medium">Back</span>
            </motion.div>
          </Link>
          
          <motion.div
            className="flex items-center gap-2"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 }}
          >
            <Heart className="h-4 w-4 text-primary" />
            <span className="text-sm font-medium text-muted-foreground">NSS</span>
          </motion.div>
        </div>
      </motion.header>

      {/* Hero Section with Parallax */}
      <section ref={heroRef} className="relative h-screen flex items-center justify-center overflow-hidden">
        <motion.div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ 
            backgroundImage: `url(${schoolImg})`,
            y: heroY,
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/70 via-background/40 to-background" />
        
        <motion.div
          className="relative z-10 text-center px-6 max-w-4xl"
          style={{ opacity: heroOpacity, scale: heroScale }}
        >
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mb-6"
          >
            <span className="text-primary text-sm font-medium tracking-widest uppercase">
              National Service Scheme
            </span>
          </motion.div>
          
          <motion.h1 
            className="font-display text-5xl md:text-7xl lg:text-8xl font-bold mb-6 text-foreground"
            initial={{ opacity: 0, y: 40, filter: "blur(10px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 1, delay: 0.5 }}
          >
            Voices of Service
          </motion.h1>
          
          <motion.p
            className="text-xl md:text-2xl text-foreground/80 font-medium"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
          >
            Thandalam Village Camp 2025
          </motion.p>
          
          <motion.div
            className="mt-16"
            initial={{ opacity: 0, scaleY: 0 }}
            animate={{ opacity: 1, scaleY: 1 }}
            transition={{ delay: 1.2, duration: 0.8 }}
            style={{ originY: 0 }}
          >
            <div className="w-px h-24 bg-gradient-to-b from-primary via-primary/50 to-transparent mx-auto" />
          </motion.div>
        </motion.div>
        
        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
        >
          <motion.div
            className="w-6 h-10 border-2 border-foreground/30 rounded-full flex justify-center pt-2"
            animate={{ y: [0, 5, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            <motion.div className="w-1 h-2 bg-primary rounded-full" />
          </motion.div>
        </motion.div>
      </section>

      {/* Story Section */}
      <section className="relative py-32 px-6">
        <div className="max-w-3xl mx-auto">
          <FadeInSection className="text-center">
            <Quote className="h-10 w-10 text-primary/30 mx-auto mb-8" />
          </FadeInSection>
          
          <FadeInSection delay={0.1}>
            <p className="text-xl md:text-2xl leading-relaxed text-muted-foreground mb-8 text-center">
              Our NSS team spent a meaningful week in <span className="text-foreground font-semibold">Thandalam Village</span>, contributing to community development and cleanliness.
            </p>
          </FadeInSection>
          
          <FadeInSection delay={0.2}>
            <p className="text-lg leading-relaxed text-muted-foreground mb-8 text-center">
              We worked hands-on by cleaning village roads, temple surroundings, and public areas, and led awareness campaigns on hygiene, waste management, and sustainable living.
            </p>
          </FadeInSection>
          
          <FadeInSection delay={0.3}>
            <p className="text-lg leading-relaxed text-muted-foreground text-center">
              One of the most enriching parts was spending time with village school students—conducting interactive sessions, motivating them about education, and engaging in fun learning activities. Their energy, curiosity, and smiles reminded us why community service truly matters.
            </p>
          </FadeInSection>
        </div>
      </section>

      {/* First Parallax Image */}
      <ParallaxImage src={communityImg} alt="Community interaction" overlayDirection="left">
        <motion.div
          className="relative z-10 h-full flex items-center px-6 md:px-16"
          initial={{ opacity: 0, x: -80 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          <div className="max-w-lg">
            <motion.div
              className="w-12 h-1 bg-primary mb-6"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              style={{ originX: 0 }}
            />
            <p className="text-3xl md:text-4xl font-display font-bold text-foreground leading-tight">
              Connecting with the community
            </p>
            <p className="mt-4 text-muted-foreground text-lg">
              Engaging with villagers to understand their needs and spread awareness.
            </p>
          </div>
        </motion.div>
      </ParallaxImage>

      {/* Quote Section */}
      <section className="py-40 px-6 bg-card relative overflow-hidden">
        <motion.div
          className="absolute inset-0 opacity-5"
          initial={{ backgroundPosition: "0% 0%" }}
          animate={{ backgroundPosition: "100% 100%" }}
          transition={{ duration: 20, repeat: Infinity, repeatType: "reverse" }}
          style={{
            backgroundImage: "radial-gradient(circle, hsl(var(--primary)) 1px, transparent 1px)",
            backgroundSize: "40px 40px"
          }}
        />
        
        <FadeInSection className="max-w-4xl mx-auto text-center relative z-10">
          <motion.p 
            className="text-4xl md:text-6xl lg:text-7xl font-display font-bold text-primary italic leading-tight"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            "{quotes[0].text}"
          </motion.p>
          <motion.p 
            className="mt-8 text-lg text-muted-foreground"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            — {quotes[0].author}
          </motion.p>
        </FadeInSection>
      </section>

      {/* Second Parallax Image */}
      <ParallaxImage src={awarenessImg} alt="Spreading awareness" overlayDirection="right" objectPosition="center 30%">
        <motion.div
          className="relative z-10 h-full flex items-center justify-end px-6 md:px-16"
          initial={{ opacity: 0, x: 80 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          <div className="max-w-lg text-right">
            <motion.div
              className="w-12 h-1 bg-primary mb-6 ml-auto"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              style={{ originX: 1 }}
            />
            <p className="text-3xl md:text-4xl font-display font-bold text-foreground leading-tight">
              Spreading awareness
            </p>
            <p className="mt-4 text-muted-foreground text-lg">
              Health education and sustainable living campaigns for a better tomorrow.
            </p>
          </div>
        </motion.div>
      </ParallaxImage>

      {/* More Quotes */}
      <section className="py-32 px-6">
        <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-8">
          {quotes.slice(1).map((quote, index) => (
            <motion.div
              key={index}
              className="bg-card border border-border rounded-2xl p-8 relative overflow-hidden group"
              initial={{ opacity: 0, y: 50, rotateX: -10 }}
              whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: index * 0.15 }}
              whileHover={{ y: -5, borderColor: "hsl(var(--primary) / 0.5)" }}
            >
              <motion.div
                className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"
              />
              <Quote className="h-6 w-6 text-primary/30 mb-4 relative z-10" />
              <p className="text-lg font-display font-medium text-foreground/90 italic leading-relaxed mb-4 relative z-10">
                "{quote.text}"
              </p>
              <p className="text-sm text-primary font-semibold relative z-10">— {quote.author}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Third Parallax Image */}
      <ParallaxImage src={cleanlinessImg} alt="Cleanliness drive" overlayDirection="bottom">
        <motion.div
          className="relative z-10 h-full flex items-end justify-center pb-20 px-6"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          <div className="text-center max-w-lg">
            <motion.div
              className="w-12 h-1 bg-primary mb-6 mx-auto"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
            />
            <p className="text-3xl md:text-4xl font-display font-bold text-foreground leading-tight">
              Hands-on service
            </p>
            <p className="mt-4 text-muted-foreground text-lg">
              Cleaning and maintaining public spaces for community well-being.
            </p>
          </div>
        </motion.div>
      </ParallaxImage>

      {/* Photo Gallery Section */}
      <section className="py-32 px-6 bg-card">
        <div className="max-w-6xl mx-auto">
          <FadeInSection className="text-center mb-16">
            <span className="text-primary text-sm font-medium tracking-widest uppercase">
              Memories
            </span>
            <h2 className="text-4xl md:text-5xl font-display font-bold text-foreground mt-4">
              Camp Gallery
            </h2>
          </FadeInSection>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {galleryImages.map((image, index) => (
              <motion.div
                key={index}
                className="group relative aspect-[4/3] rounded-2xl overflow-hidden cursor-pointer"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ scale: 1.02 }}
              >
                <img
                  src={image.src}
                  alt={image.alt}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <motion.div 
                  className="absolute bottom-0 left-0 right-0 p-6 translate-y-full group-hover:translate-y-0 transition-transform duration-300"
                >
                  <p className="text-foreground font-display font-semibold text-lg">
                    {image.caption}
                  </p>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Certificate Section */}
      <section className="py-32 px-6">
        <FadeInSection className="max-w-2xl mx-auto">
          <motion.p 
            className="text-center text-sm uppercase tracking-widest text-primary mb-8"
            initial={{ opacity: 0, letterSpacing: "0.1em" }}
            whileInView={{ opacity: 1, letterSpacing: "0.2em" }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            Certificate of Participation
          </motion.p>
          <motion.div 
            className="rounded-2xl overflow-hidden border border-border shadow-2xl shadow-primary/10"
            initial={{ opacity: 0, scale: 0.9, rotateX: -5 }}
            whileInView={{ opacity: 1, scale: 1, rotateX: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            whileHover={{ scale: 1.02 }}
          >
            <img
              src={certificateImg}
              alt="NSS Annual Special Camp Certificate 2024-25"
              className="w-full h-auto"
            />
          </motion.div>
        </FadeInSection>
      </section>

      {/* Closing Section */}
      <section className="py-40 px-6 bg-card relative overflow-hidden">
        <motion.div
          className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-32 bg-gradient-to-b from-transparent via-primary/50 to-primary"
          initial={{ scaleY: 0 }}
          whileInView={{ scaleY: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          style={{ originY: 0 }}
        />
        
        <FadeInSection className="max-w-3xl mx-auto text-center pt-16">
          <p className="text-2xl md:text-3xl font-display font-medium text-foreground leading-relaxed mb-8">
            Grateful to my fellow volunteers and the people of Thandalam for their support and warmth 🙏
          </p>
          
          <motion.p 
            className="text-xl text-primary font-bold"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            Small acts of service can spark big changes ✨
          </motion.p>
        </FadeInSection>
      </section>

      {/* Footer */}
      <footer className="py-8 px-6 border-t border-border">
        <motion.div 
          className="max-w-6xl mx-auto flex items-center justify-between"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-sm text-muted-foreground">NSS Volunteer</p>
          <Link to="/#nss">
            <motion.span 
              className="text-sm text-primary hover:underline"
              whileHover={{ x: 5 }}
              transition={{ type: "spring", stiffness: 400 }}
            >
              Back to Portfolio →
            </motion.span>
          </Link>
        </motion.div>
      </footer>
    </div>
  );
};

export default NSSQuotes;

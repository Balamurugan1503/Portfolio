import { motion, useInView, useMotionValue, useSpring } from "framer-motion";
import { useRef, useState } from "react";
import { Mail, MapPin, Github, Linkedin, Twitter, Send, ArrowUpRight, Sparkles, CheckCircle2, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import contactProfileImg from "@/assets/contact-profile.jpg";

const socialLinks = [
  { icon: Github, href: "#", label: "GitHub", color: "hover:bg-foreground hover:text-background" },
  { icon: Linkedin, href: "#", label: "LinkedIn", color: "hover:bg-primary hover:text-primary-foreground" },
  { icon: Twitter, href: "#", label: "Twitter", color: "hover:bg-primary hover:text-primary-foreground" }
];

const Contact = () => {
  const ref = useRef(null);
  const formRef = useRef<HTMLFormElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [focusedField, setFocusedField] = useState<string | null>(null);

  // Mouse tracking for magnetic effect
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 150, damping: 15 });
  const springY = useSpring(mouseY, { stiffness: 150, damping: 15 });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    await new Promise(r => setTimeout(r, 1500));
    setIsSubmitting(false);
    setIsSuccess(true);
    toast.success("Message sent! I'll get back to you soon.");
    setTimeout(() => {
      setFormData({ name: "", email: "", message: "" });
      setIsSuccess(false);
    }, 2000);
  };

  return (
    <section id="contact" className="py-32 relative overflow-hidden" ref={ref}>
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
          className="max-w-4xl mx-auto"
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.4, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="bg-card border border-border rounded-3xl shadow-2xl">
            <div className="grid lg:grid-cols-2">
              {/* Left - Info with enhanced animations */}
              <div className="bg-[#080c14] text-white p-10 lg:p-12 relative rounded-t-3xl lg:rounded-tr-none lg:rounded-l-3xl overflow-hidden border-r border-white/5">
                
                {/* Background wrapper to clip background decors */}
                <div className="absolute inset-0 rounded-t-3xl lg:rounded-tr-none lg:rounded-l-3xl overflow-hidden pointer-events-none">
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

                <div className="relative z-10 flex flex-col justify-between h-full min-h-[380px]">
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
                      { icon: Mail, label: "Email", value: "balamurugan.g@example.com" },
                      { icon: MapPin, label: "Location", value: "Chennai, Tamil Nadu, India" }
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
              </div>

              {/* Right - Form with enhanced animations */}
              <div className="p-10 lg:p-12 relative rounded-b-3xl lg:rounded-bl-none lg:rounded-r-3xl bg-card">
                <form ref={formRef} onSubmit={handleSubmit} className="space-y-6">
                  {/* Name field */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: 0.6 }}
                    className="relative"
                  >
                    <motion.label 
                      htmlFor="name" 
                      className="block text-sm font-semibold mb-2"
                      animate={{ 
                        color: focusedField === "name" ? "hsl(var(--primary))" : "hsl(var(--foreground))" 
                      }}
                    >
                      Name
                    </motion.label>
                    <motion.input
                      type="text"
                      id="name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      onFocus={() => setFocusedField("name")}
                      onBlur={() => setFocusedField(null)}
                      className="w-full px-4 py-3 rounded-xl border-2 border-border bg-background focus:outline-none focus:border-primary transition-all duration-300"
                      required
                      whileFocus={{ scale: 1.01 }}
                    />
                    <motion.div
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary origin-left"
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: focusedField === "name" ? 1 : 0 }}
                      transition={{ duration: 0.3 }}
                    />
                  </motion.div>

                  {/* Email field */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: 0.65 }}
                    className="relative"
                  >
                    <motion.label 
                      htmlFor="email" 
                      className="block text-sm font-semibold mb-2"
                      animate={{ 
                        color: focusedField === "email" ? "hsl(var(--primary))" : "hsl(var(--foreground))" 
                      }}
                    >
                      Email
                    </motion.label>
                    <motion.input
                      type="email"
                      id="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      onFocus={() => setFocusedField("email")}
                      onBlur={() => setFocusedField(null)}
                      className="w-full px-4 py-3 rounded-xl border-2 border-border bg-background focus:outline-none focus:border-primary transition-all duration-300"
                      required
                      whileFocus={{ scale: 1.01 }}
                    />
                    <motion.div
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary origin-left"
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: focusedField === "email" ? 1 : 0 }}
                      transition={{ duration: 0.3 }}
                    />
                  </motion.div>

                  {/* Message field */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: 0.7 }}
                    className="relative"
                  >
                    <motion.label 
                      htmlFor="message" 
                      className="block text-sm font-semibold mb-2"
                      animate={{ 
                        color: focusedField === "message" ? "hsl(var(--primary))" : "hsl(var(--foreground))" 
                      }}
                    >
                      Message
                    </motion.label>
                    <motion.textarea
                      id="message"
                      rows={4}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      onFocus={() => setFocusedField("message")}
                      onBlur={() => setFocusedField(null)}
                      className="w-full px-4 py-3 rounded-xl border-2 border-border bg-background focus:outline-none focus:border-primary transition-all duration-300 resize-none"
                      required
                      whileFocus={{ scale: 1.01 }}
                    />
                    <motion.div
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary origin-left"
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: focusedField === "message" ? 1 : 0 }}
                      transition={{ duration: 0.3 }}
                    />
                  </motion.div>

                  {/* Submit button with states */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: 0.8 }}
                  >
                    <Button 
                      type="submit" 
                      size="lg" 
                      className="w-full rounded-full font-semibold relative overflow-hidden group h-14"
                      disabled={isSubmitting || isSuccess}
                    >
                      {/* Background animation */}
                      <motion.div
                        className="absolute inset-0 bg-gradient-to-r from-primary via-primary to-primary"
                        animate={isSubmitting ? { 
                          backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] 
                        } : {}}
                        transition={{ duration: 1.5, repeat: Infinity }}
                        style={{ backgroundSize: "200% 200%" }}
                      />

                      {/* Button content */}
                      <motion.span 
                        className="relative z-10 flex items-center justify-center gap-2"
                        animate={{ 
                          opacity: isSubmitting || isSuccess ? 0 : 1,
                          y: isSubmitting || isSuccess ? 10 : 0
                        }}
                      >
                        <Send className="h-4 w-4 group-hover:rotate-12 transition-transform" />
                        Send Message
                        <ArrowUpRight className="h-4 w-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                      </motion.span>

                      {/* Loading state */}
                      {isSubmitting && (
                        <motion.div
                          className="absolute inset-0 flex items-center justify-center"
                          initial={{ opacity: 0, scale: 0.5 }}
                          animate={{ opacity: 1, scale: 1 }}
                        >
                          <Loader2 className="h-6 w-6 animate-spin text-primary-foreground" />
                        </motion.div>
                      )}

                      {/* Success state */}
                      {isSuccess && (
                        <motion.div
                          className="absolute inset-0 flex items-center justify-center gap-2"
                          initial={{ opacity: 0, scale: 0.5 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ type: "spring" }}
                        >
                          <CheckCircle2 className="h-6 w-6 text-primary-foreground" />
                          <span className="text-primary-foreground font-semibold">Sent!</span>
                        </motion.div>
                      )}

                      {/* Ripple effect on click */}
                      <motion.div
                        className="absolute inset-0 bg-white/20"
                        initial={{ scale: 0, opacity: 1 }}
                        whileTap={{ scale: 2, opacity: 0 }}
                        transition={{ duration: 0.5 }}
                      />
                    </Button>
                  </motion.div>
                </form>

                {/* Decorative corner with clipping wrapper */}
                <div className="absolute inset-0 rounded-b-3xl lg:rounded-bl-none lg:rounded-r-3xl overflow-hidden pointer-events-none">
                  <motion.div
                    className="absolute -bottom-10 -right-10 w-20 h-20 bg-primary/5 rounded-full"
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 4, repeat: Infinity }}
                  />
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Navbar from "@/components/portfolio/Navbar";
import Hero from "@/components/portfolio/Hero";
import About from "@/components/portfolio/About";
import Skills from "@/components/portfolio/Skills";
import Projects from "@/components/portfolio/Projects";
import Career from "@/components/portfolio/Career";
import Achievements from "@/components/portfolio/Achievements";
import SIHJourney from "@/components/portfolio/SIHJourney";
import NSSVolunteering from "@/components/portfolio/NSSVolunteering";
import ResumePreview from "@/components/portfolio/ResumePreview";
import RecruiterCTA from "@/components/portfolio/RecruiterCTA";
import Contact from "@/components/portfolio/Contact";
import Footer from "@/components/portfolio/Footer";
import LoadingScreen from "@/components/portfolio/LoadingScreen";
import AIAssistant from "@/components/portfolio/AIAssistant";

const Index = () => {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <>
      <AnimatePresence mode="wait">
        {isLoading && (
          <LoadingScreen onLoadingComplete={() => setIsLoading(false)} />
        )}
      </AnimatePresence>

      <motion.main 
        className="min-h-screen bg-background overflow-x-hidden"
        initial={{ opacity: 0 }}
        animate={{ opacity: isLoading ? 0 : 1 }}
        transition={{ duration: 0.5, delay: 0.3 }}
      >
        <Navbar />
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Career />
        <Achievements />
        <SIHJourney />
        <NSSVolunteering />
        <ResumePreview />
        <RecruiterCTA />
        <Contact />
        <Footer />
        <AIAssistant />
      </motion.main>
    </>
  );
};

export default Index;
import { motion, AnimatePresence } from "framer-motion";
import { useState, useRef, useEffect } from "react";
import { MessageCircle, X, Send, Sparkles, Bot, User, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";

interface Message {
  role: "user" | "assistant";
  content: string;
}

const predefinedResponses: Record<string, string> = {
  "best project": "I'd recommend checking out **Fasal Sahayak** - it's my most impactful project! It uses ML to predict crop yields with 92% accuracy and was selected as a Grand Finalist in SIH 2025. It demonstrates my skills in Python, Scikit-Learn, Flask, and React.",
  "ml skills": "My ML skills include:\n• **Scikit-Learn** - Used in Fasal Sahayak for crop yield prediction\n• **Pandas** - Data preprocessing and analysis\n• **LLMs** - Exposure during internship at DataSwitch\n\nI'm actively learning and applying ML in real projects!",
  "flask": "I've used Flask extensively:\n• Built the backend for Fasal Sahayak\n• Created REST APIs during my internship\n• Integrated with MySQL databases\n\nIt's one of my go-to frameworks for Python backends!",
  "internship": "I completed an internship at **DataSwitch Intelligence Solutions** in Chennai where I:\n• Designed and managed MySQL databases\n• Wrote optimized SQL queries\n• Integrated Flask backends\n• Gained hands-on experience with Docker and LLMs",
  "contact": "You can reach me at:\n• **Email**: balamurugan.g@example.com\n• **Location**: Chennai, India\n• **LinkedIn/GitHub**: Links in the contact section below!\n\nI'm open to internships and collaborations!",
  "education": "I'm a **Pre-Final Year CSE student** at Sri Venkateswara College of Engineering, Sriperumbudur. Focusing on Data Structures, Algorithms, DBMS, and AI. Also an active member of the college coding club!",
  "hackathons": "I've participated in several hackathons:\n• **SIH 2025** - Grand Finalist 🏆\n• **SSN HackInfinity** - Special Mention\n• Multiple internal hackathon wins\n\nHackathons are where I thrive under pressure!",
  "default": "I'm Bala's AI assistant! Ask me about:\n• Best projects to review\n• Skills in ML, Flask, Python\n• Internship experience\n• Hackathon achievements\n• How to contact Bala"
};

const AIAssistant = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { role: "assistant", content: "Hey! 👋 I'm Bala's AI assistant. Ask me anything about his projects, skills, or experience!" }
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const getResponse = (query: string): string => {
    const lowerQuery = query.toLowerCase();
    
    if (lowerQuery.includes("best project") || lowerQuery.includes("recommend") || lowerQuery.includes("top project")) {
      return predefinedResponses["best project"];
    }
    if (lowerQuery.includes("ml") || lowerQuery.includes("machine learning") || lowerQuery.includes("scikit")) {
      return predefinedResponses["ml skills"];
    }
    if (lowerQuery.includes("flask") || lowerQuery.includes("python") || lowerQuery.includes("backend")) {
      return predefinedResponses["flask"];
    }
    if (lowerQuery.includes("internship") || lowerQuery.includes("work") || lowerQuery.includes("experience")) {
      return predefinedResponses["internship"];
    }
    if (lowerQuery.includes("contact") || lowerQuery.includes("reach") || lowerQuery.includes("email") || lowerQuery.includes("hire")) {
      return predefinedResponses["contact"];
    }
    if (lowerQuery.includes("education") || lowerQuery.includes("college") || lowerQuery.includes("study")) {
      return predefinedResponses["education"];
    }
    if (lowerQuery.includes("hackathon") || lowerQuery.includes("sih") || lowerQuery.includes("competition")) {
      return predefinedResponses["hackathons"];
    }
    
    return predefinedResponses["default"];
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMessage = input.trim();
    setInput("");
    setMessages(prev => [...prev, { role: "user", content: userMessage }]);
    setIsTyping(true);

    // Simulate typing delay
    await new Promise(r => setTimeout(r, 800 + Math.random() * 700));

    const response = getResponse(userMessage);
    setIsTyping(false);
    setMessages(prev => [...prev, { role: "assistant", content: response }]);
  };

  const quickQuestions = [
    "Best project?",
    "ML skills",
    "Contact info"
  ];

  return (
    <>
      {/* Floating button */}
      <motion.button
        className="fixed bottom-6 right-6 w-14 h-14 bg-primary rounded-full shadow-lg flex items-center justify-center z-50 group"
        onClick={() => setIsOpen(true)}
        initial={{ scale: 0, rotate: -180 }}
        animate={{ scale: isOpen ? 0 : 1, rotate: 0 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        transition={{ type: "spring", stiffness: 260, damping: 20 }}
      >
        <MessageCircle className="h-6 w-6 text-primary-foreground" />
        
        {/* Pulse ring */}
        <motion.div
          className="absolute inset-0 rounded-full border-2 border-primary"
          animate={{ scale: [1, 1.5, 1.5], opacity: [0.5, 0, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        />
        
        {/* Tooltip */}
        <motion.span
          className="absolute right-full mr-3 px-3 py-1.5 bg-card border border-border rounded-lg text-sm font-medium whitespace-nowrap opacity-0 group-hover:opacity-100 pointer-events-none"
          initial={{ x: 10 }}
          whileHover={{ x: 0 }}
        >
          Ask me anything!
        </motion.span>
      </motion.button>

      {/* Chat window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="fixed bottom-6 right-6 w-[380px] max-w-[calc(100vw-3rem)] h-[500px] max-h-[calc(100vh-6rem)] bg-card border border-border rounded-3xl shadow-2xl z-50 flex flex-col overflow-hidden"
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
          >
            {/* Header */}
            <div className="p-4 border-b border-border bg-gradient-to-r from-primary/10 to-transparent flex items-center justify-between">
              <div className="flex items-center gap-3">
                <motion.div 
                  className="w-10 h-10 rounded-full bg-primary flex items-center justify-center"
                  animate={{ rotate: [0, 5, -5, 0] }}
                  transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
                >
                  <Bot className="h-5 w-5 text-primary-foreground" />
                </motion.div>
                <div>
                  <h3 className="font-display font-bold text-sm">Portfolio Assistant</h3>
                  <span className="text-xs text-muted-foreground flex items-center gap-1">
                    <span className="w-2 h-2 bg-success rounded-full animate-pulse" />
                    Always online
                  </span>
                </div>
              </div>
              <motion.button
                onClick={() => setIsOpen(false)}
                className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center hover:bg-muted transition-colors"
                whileHover={{ scale: 1.1, rotate: 90 }}
                whileTap={{ scale: 0.9 }}
              >
                <X className="h-4 w-4" />
              </motion.button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {messages.map((message, index) => (
                <motion.div
                  key={index}
                  className={`flex gap-2 ${message.role === "user" ? "flex-row-reverse" : ""}`}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <div className={`w-7 h-7 rounded-full flex-shrink-0 flex items-center justify-center ${
                    message.role === "user" ? "bg-primary" : "bg-secondary"
                  }`}>
                    {message.role === "user" ? (
                      <User className="h-4 w-4 text-primary-foreground" />
                    ) : (
                      <Sparkles className="h-4 w-4 text-primary" />
                    )}
                  </div>
                  <div className={`max-w-[80%] px-4 py-2.5 rounded-2xl text-sm ${
                    message.role === "user" 
                      ? "bg-primary text-primary-foreground rounded-br-md" 
                      : "bg-secondary rounded-bl-md"
                  }`}>
                    <div className="whitespace-pre-wrap" dangerouslySetInnerHTML={{ 
                      __html: message.content
                        .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
                        .replace(/\n/g, '<br/>')
                    }} />
                  </div>
                </motion.div>
              ))}

              {isTyping && (
                <motion.div
                  className="flex gap-2"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                >
                  <div className="w-7 h-7 rounded-full bg-secondary flex items-center justify-center">
                    <Sparkles className="h-4 w-4 text-primary" />
                  </div>
                  <div className="bg-secondary px-4 py-3 rounded-2xl rounded-bl-md">
                    <div className="flex gap-1">
                      {[0, 1, 2].map(i => (
                        <motion.span
                          key={i}
                          className="w-2 h-2 bg-muted-foreground/40 rounded-full"
                          animate={{ y: [0, -5, 0] }}
                          transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.15 }}
                        />
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Quick questions */}
            <div className="px-4 pb-2 flex gap-2 overflow-x-auto">
              {quickQuestions.map((q, i) => (
                <motion.button
                  key={q}
                  className="px-3 py-1.5 text-xs font-medium bg-secondary hover:bg-primary hover:text-primary-foreground rounded-full whitespace-nowrap transition-colors"
                  onClick={() => {
                    setInput(q);
                  }}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + i * 0.05 }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {q}
                </motion.button>
              ))}
            </div>

            {/* Input */}
            <form onSubmit={handleSubmit} className="p-4 border-t border-border">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask about skills, projects..."
                  className="flex-1 px-4 py-2.5 rounded-full border border-border bg-background text-sm focus:outline-none focus:border-primary transition-colors"
                />
                <motion.button
                  type="submit"
                  className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-primary-foreground disabled:opacity-50"
                  disabled={!input.trim() || isTyping}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Send className="h-4 w-4" />
                </motion.button>
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default AIAssistant;

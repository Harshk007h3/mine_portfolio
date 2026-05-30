import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, MessageSquare, Terminal } from 'lucide-react';

const ROLES = ["Full-Stack Developer", "AI Enthusiast", "Problem Solver"];

export default function Hero() {
  const [currentRoleIndex, setCurrentRoleIndex] = useState(0);
  const [currentText, setCurrentText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(100);

  useEffect(() => {
    let timer;
    const handleType = () => {
      const fullText = ROLES[currentRoleIndex];
      
      if (!isDeleting) {
        // Typing
        setCurrentText(fullText.substring(0, currentText.length + 1));
        setTypingSpeed(80); // Speed of typing

        if (currentText === fullText) {
          setIsDeleting(true);
          setTypingSpeed(1800); // Wait time when full word is typed
        }
      } else {
        // Deleting
        setCurrentText(fullText.substring(0, currentText.length - 1));
        setTypingSpeed(45); // Speed of deleting

        if (currentText === "") {
          setIsDeleting(false);
          setCurrentRoleIndex((prev) => (prev + 1) % ROLES.length);
          setTypingSpeed(500); // Wait time before typing next word
        }
      }
    };

    timer = setTimeout(handleType, typingSpeed);
    return () => clearTimeout(timer);
  }, [currentText, isDeleting, currentRoleIndex, typingSpeed]);

  return (
    <section 
      id="home" 
      className="relative min-h-screen flex items-center justify-center pt-24 overflow-hidden grid-bg"
    >
      {/* Decorative Blob 1 */}
      <div className="absolute top-1/4 left-1/4 w-72 h-72 md:w-96 md:h-96 rounded-full bg-brand-purple/10 blur-[80px] md:blur-[120px] pointer-events-none glow-orb" />
      {/* Decorative Blob 2 */}
      <div className="absolute bottom-1/4 right-1/4 w-72 h-72 md:w-96 md:h-96 rounded-full bg-brand-blue/10 blur-[80px] md:blur-[120px] pointer-events-none glow-orb" style={{ animationDelay: '-4s' }} />

      <div className="max-w-4xl mx-auto px-6 text-center z-10 select-none">
        
        {/* Terminal Tag */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-brand-blue mb-6 backdrop-blur-sm"
        >
          <Terminal className="w-3.5 h-3.5" />
          <span>hello_world.js</span>
        </motion.div>

        {/* Big Heading */}
        <motion.h1 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="text-5xl md:text-7xl font-display font-bold tracking-tight text-white mb-6"
        >
          Harsh Khatri
        </motion.h1>

        {/* Typewriter Subtitle */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="h-10 md:h-12 flex items-center justify-center mb-8"
        >
          <span className="text-xl md:text-3xl font-display font-medium text-transparent bg-clip-text bg-gradient-to-r from-brand-purple via-white to-brand-blue">
            {currentText}
          </span>
          <span className="w-[3px] h-6 md:h-8 ml-1 bg-brand-purple animate-pulse" />
        </motion.div>

        {/* Bio description */}
        <motion.p 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-gray-400 text-base md:text-lg max-w-2xl mx-auto mb-10 leading-relaxed font-sans"
        >
          Hey there! I'm Harsh Khatri, a tech enthusiast who loves creating cool web projects 
          that actually solve problems. From AI-powered tools to creative websites, I enjoy 
          experimenting, learning, and bringing ideas to life through code.
        </motion.p>

        {/* Call to Actions */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a 
            href="#projects" 
            className="group relative w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl bg-white text-dark-bg font-semibold transition-all duration-300 hover:shadow-lg hover:shadow-white/5 active:scale-98 overflow-hidden"
          >
            {/* Hover effect background */}
            <span className="absolute inset-0 bg-gradient-to-r from-brand-purple to-brand-blue opacity-0 group-hover:opacity-10 transition-opacity duration-300 pointer-events-none" />
            <span>View My Work</span>
            <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
          </a>

          <a 
            href="#contact" 
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 text-white font-semibold transition-all duration-300 hover:border-white/20 active:scale-98"
          >
            <MessageSquare className="w-4 h-4 text-brand-purple" />
            <span>Contact Me</span>
          </a>
        </motion.div>
      </div>

      {/* Floating Bottom Arrow indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.5, y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2 cursor-pointer hidden md:block"
        onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
      >
        <div className="w-6 h-10 rounded-full border-2 border-white/20 flex justify-center p-1.5">
          <div className="w-1.5 h-1.5 bg-white rounded-full animate-bounce" />
        </div>
      </motion.div>
    </section>
  );
}

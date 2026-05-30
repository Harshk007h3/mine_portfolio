import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Cpu, Sparkles } from 'lucide-react';
import profileImg from '../assets/profile.jpg';

const VALUES = [
  {
    icon: <BookOpen className="w-6 h-6 text-brand-purple" />,
    title: "Always Learning",
    description: "Curious by nature, I love diving into new technologies, frameworks, and tools to broaden my horizons."
  },
  {
    icon: <Cpu className="w-6 h-6 text-brand-blue" />,
    title: "Problem Solver",
    description: "I approach challenges analytically, breaking down complex requirements into clean, performant, and scalable code."
  },
  {
    icon: <Sparkles className="w-6 h-6 text-brand-purple" />,
    title: "Crafting Impact",
    description: "Whether it's an AI tool or a visual experiment, I design with purpose and strive for pixel-perfect user experiences."
  }
];

export default function About() {
  return (
    <section id="about" className="py-24 relative overflow-hidden bg-dark-bg">
      {/* Decorative Blob */}
      <div className="absolute top-1/2 right-0 w-80 h-80 rounded-full bg-brand-purple/5 blur-[120px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="text-3xl md:text-5xl font-display font-bold text-white mb-4"
          >
            About Me
          </motion.h2>
          <motion.div 
            initial={{ width: 0 }}
            whileInView={{ width: '80px' }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="h-[3px] bg-gradient-to-r from-brand-purple to-brand-blue mx-auto rounded-full"
          />
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Side: Animated Image */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5 flex justify-center"
          >
            <div className="relative group max-w-sm w-full aspect-square">
              {/* Outer Glowing Border */}
              <div className="absolute -inset-1.5 rounded-2xl bg-gradient-to-r from-brand-purple via-pink-500 to-brand-blue opacity-50 blur-md group-hover:opacity-85 transition-opacity duration-500" />
              
              {/* Image Container */}
              <div className="relative w-full h-full rounded-2xl overflow-hidden bg-dark-card border border-white/10 flex items-center justify-center">
                <img 
                  src={profileImg} 
                  alt="Harsh Khatri Avatar" 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                />
                
                {/* Tech overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-dark-bg/60 to-transparent pointer-events-none" />
                <div className="absolute bottom-4 left-4 right-4 px-4 py-2 rounded-xl bg-black/60 backdrop-blur-md border border-white/5 flex items-center justify-between text-xs font-mono text-gray-300">
                  <span>status: coding</span>
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Side: Description and Values */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
            >
              <h3 className="text-2xl font-display font-semibold text-white mb-4">
                Hey, I'm Harsh.
              </h3>
              <p className="text-gray-400 leading-relaxed mb-8">
                I'm a technology enthusiast and builder at heart. I specialize in designing and engineering
                modern web applications, weaving together polished client interfaces with robust backends. 
                My focus is always on translating complex logic into smooth, straightforward user experiences that solve actual problems.
              </p>
            </motion.div>

            {/* Personality Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {VALUES.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ y: -4 }}
                  className="p-5 rounded-2xl bg-white/[0.02] border border-white/5 hover:border-white/10 hover:bg-white/[0.04] transition-all duration-300 flex flex-col justify-between"
                >
                  <div className="mb-4">
                    {item.icon}
                  </div>
                  <div>
                    <h4 className="text-white font-semibold text-base mb-1 font-display">{item.title}</h4>
                    <p className="text-gray-500 text-xs leading-relaxed">{item.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

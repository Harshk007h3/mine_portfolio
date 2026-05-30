import React from 'react';
import { motion } from 'framer-motion';

// SVG Tech Icons
const ReactSvg = () => (
  <svg className="w-6 h-6 text-cyan-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <ellipse cx="12" cy="12" rx="11" ry="4.2" transform="rotate(0 12 12)" />
    <ellipse cx="12" cy="12" rx="11" ry="4.2" transform="rotate(60 12 12)" />
    <ellipse cx="12" cy="12" rx="11" ry="4.2" transform="rotate(120 12 12)" />
    <circle cx="12" cy="12" r="2" fill="currentColor" />
  </svg>
);

const JsSvg = () => (
  <svg className="w-6 h-6 text-yellow-400" viewBox="0 0 24 24" fill="currentColor">
    <path d="M3 3h18v18H3V3zm12.54 12.81c0-.98-.6-1.57-1.74-2.07l-.76-.32c-.75-.32-1.02-.63-1.02-1.1s.36-.78.96-.78c.6 0 .93.28 1.05.78h1.8c-.12-1.41-1.14-2.19-2.85-2.19-1.74 0-2.82.95-2.82 2.22 0 .99.57 1.56 1.71 2.04l.75.33c.87.38 1.05.72 1.05 1.17 0 .54-.48.87-1.17.87-.78 0-1.17-.42-1.29-1.08h-1.8c.12 1.59 1.17 2.4 3.09 2.4 1.95.01 3.09-1.02 3.09-2.29zm-6.66-2.16H7.02v2.79c0 .78.36 1.11 1.05 1.11.51 0 .84-.21.93-.6h1.74c-.15 1.35-1.17 2.01-2.67 2.01-1.89 0-2.88-1.05-2.88-2.88v-6.3h1.8v3.87h1.86v-3.87h1.8v6.3h-1.8v-2.43z" />
  </svg>
);

const TailwindSvg = () => (
  <svg className="w-6 h-6 text-sky-400" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 6.036c-2.402 0-4.337 1.637-5.8 4.91 2.22-.327 4.09.49 5.61 2.454 1.285 1.636 2.454 3.12 5.076 3.12 2.402 0 4.337-1.636 5.8-4.908-2.22.327-4.09-.49-5.61-2.454-1.285-1.637-2.454-3.122-5.076-3.122zM6.163 12.022C3.76 12.022 1.826 13.66 .363 16.932c2.22-.327 4.09.491 5.61 2.454 1.285 1.637 2.454 3.122 5.076 3.122 2.402 0 4.337-1.637 5.8-4.91-2.22.328-4.09-.49-5.61-2.453-1.285-1.637-2.454-3.123-5.076-3.123z" />
  </svg>
);

const HtmlCssSvg = () => (
  <svg className="w-6 h-6 text-orange-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 2L2 7l10 5 10-5-10-5z" />
    <path d="M2 17l10 5 10-5" />
    <path d="M2 12l10 5 10-5" />
  </svg>
);

const NodeSvg = () => (
  <svg className="w-6 h-6 text-emerald-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    <circle cx="12" cy="12" r="3" />
  </svg>
);

const PythonSvg = () => (
  <svg className="w-6 h-6 text-blue-400" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12.122 0c-3.072 0-2.88 1.332-2.88 1.332v1.248h2.928c.768 0 1.392.624 1.392 1.392v2.928h1.248s1.332-.192 1.332-2.88c0-3.072-1.332-2.88-1.332-2.88h-2.64zm-5.04 5.04c-3.072 0-2.88 1.332-2.88 1.332v2.64h2.64s2.88-.192 2.88 2.88c0 .768-.624 1.392-1.392 1.392H5.4v1.248s.192 1.332 2.88 1.332c3.072 0 2.88-1.332 2.88-1.332V14.28h-2.928c-.768 0-1.392-.624-1.392-1.392V9.96H5.592s-1.332.192-1.332 2.88c0 3.072 1.332 2.88 1.332 2.88h2.64v-1.248s-.192-2.88-2.88-2.88z" />
  </svg>
);

const DatabaseSvg = () => (
  <svg className="w-6 h-6 text-indigo-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <ellipse cx="12" cy="5" rx="9" ry="3" />
    <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" />
    <path d="M3 12c0 1.66 4 3 9 3s9-1.34 9-3" />
  </svg>
);

const GitSvg = () => (
  <svg className="w-6 h-6 text-orange-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="18" cy="18" r="3" />
    <circle cx="6" cy="6" r="3" />
    <circle cx="6" cy="18" r="3" />
    <path d="M18 15V9a4 4 0 0 0-4-4H9" />
    <line x1="6" y1="9" x2="6" y2="15" />
  </svg>
);

const AiSvg = () => (
  <svg className="w-6 h-6 text-violet-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="6" />
    <circle cx="9" cy="12" r="1.5" />
    <circle cx="15" cy="12" r="1.5" />
    <path d="M8 16a4 4 0 0 0 8 0" />
    <path d="M12 2v2" />
    <path d="M12 20v2" />
    <path d="M20 12h2" />
    <path d="M2 12h2" />
  </svg>
);

const TerminalSvg = () => (
  <svg className="w-6 h-6 text-purple-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="4 17 10 11 4 5" />
    <line x1="12" y1="19" x2="20" y2="19" />
  </svg>
);

const SKILLS_CATEGORIES = [
  {
    title: "Frontend Development",
    skills: [
      { name: "React / Vite", level: 92, icon: <ReactSvg /> },
      { name: "JavaScript (ES6+)", level: 95, icon: <JsSvg /> },
      { name: "Tailwind CSS", level: 90, icon: <TailwindSvg /> },
      { name: "HTML5 / CSS3", level: 95, icon: <HtmlCssSvg /> }
    ]
  },
  {
    title: "Backend & Database",
    skills: [
      { name: "Node.js & Express", level: 86, icon: <NodeSvg /> },
      { name: "Python", level: 82, icon: <PythonSvg /> },
      { name: "MongoDB & Mongoose", level: 85, icon: <DatabaseSvg /> },
      { name: "PostgreSQL & SQL", level: 78, icon: <DatabaseSvg /> }
    ]
  },
  {
    title: "Tools & Integrations",
    skills: [
      { name: "Git & Version Control", level: 90, icon: <GitSvg /> },
      { name: "AI/ML API (OpenAI/Gemini)", level: 88, icon: <AiSvg /> },
      { name: "Cursor / IDE Ecosystem", level: 96, icon: <TerminalSvg /> },
      { name: "REST APIs & Integrations", level: 90, icon: <TerminalSvg /> }
    ]
  }
];

export default function Skills() {
  return (
    <section id="skills" className="py-24 relative overflow-hidden bg-dark-bg/50">
      
      {/* Decorative Blob */}
      <div className="absolute bottom-0 left-0 w-80 h-80 rounded-full bg-brand-blue/5 blur-[120px] pointer-events-none" />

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
            My Tech Stack
          </motion.h2>
          <motion.div 
            initial={{ width: 0 }}
            whileInView={{ width: '80px' }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="h-[3px] bg-gradient-to-r from-brand-purple to-brand-blue mx-auto rounded-full"
          />
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {SKILLS_CATEGORIES.map((category, catIndex) => (
            <motion.div
              key={catIndex}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: catIndex * 0.15 }}
              className="p-6 md:p-8 rounded-3xl bg-white/[0.01] border border-white/5 shadow-xl flex flex-col gap-6"
            >
              {/* Category title */}
              <h3 className="text-xl font-display font-bold text-white flex items-center justify-between pb-3 border-b border-white/5">
                <span>{category.title}</span>
                <span className="w-1.5 h-1.5 rounded-full bg-brand-purple" />
              </h3>

              {/* Skills List */}
              <div className="flex flex-col gap-5">
                {category.skills.map((skill, skillIndex) => (
                  <div key={skillIndex} className="flex flex-col gap-2">
                    
                    {/* Skill Info */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2.5">
                        <div className="p-1 rounded bg-white/5">
                          {skill.icon}
                        </div>
                        <span className="text-gray-200 text-sm font-medium">{skill.name}</span>
                      </div>
                      <span className="text-gray-500 font-mono text-xs">{skill.level}%</span>
                    </div>

                    {/* Progress Bar Track */}
                    <div className="w-full h-1.5 bg-white/[0.04] rounded-full overflow-hidden">
                      {/* Animated Progress Fill */}
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.2, ease: "easeOut", delay: 0.1 }}
                        className="h-full bg-gradient-to-r from-brand-purple to-brand-blue rounded-full"
                      />
                    </div>

                  </div>
                ))}
              </div>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}

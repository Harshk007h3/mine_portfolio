import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, MapPin, Calendar } from 'lucide-react';

const EXPERIENCES = [
  {
    role: "Web Development Intern",
    company: "PrenaGati & Technology",
    location: "Remote",
    period: "Internship",
    description: "Contributed to web development projects, implementing responsive designs and modern web technologies to enhance user experience and application performance."
  },
  {
    role: "Video Editor",
    company: "Google Developer Group Chandigarh",
    location: "Chandigarh",
    period: "GDG Chandigarh",
    description: "Created engaging video content for developer community events, managing end-to-end video production including editing, color grading, and post-production workflows."
  },
  {
    role: "Video Editor",
    company: "Google Developer Group Jalandhar",
    location: "Jalandhar",
    period: "GDG Jalandhar",
    description: "Produced high-quality video content for technical events and workshops, collaborating with the community team to deliver compelling visual storytelling."
  },
  {
    role: "Video Editor",
    company: "D4 Community",
    location: "Remote",
    period: "D4 Community",
    description: "Developed creative video content for community initiatives, leveraging advanced editing techniques to produce professional-grade multimedia content."
  }
];

export default function Experience() {
  return (
    <section id="experience" className="py-24 relative overflow-hidden bg-dark-bg/40">
      {/* Decorative Blob */}
      <div className="absolute top-1/2 left-0 w-80 h-80 rounded-full bg-brand-purple/5 blur-[120px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-6 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="text-3xl md:text-5xl font-display font-bold text-white mb-4"
          >
            My Journey
          </motion.h2>
          <motion.div 
            initial={{ width: 0 }}
            whileInView={{ width: '80px' }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="h-[3px] bg-gradient-to-r from-brand-purple to-brand-blue mx-auto rounded-full"
          />
        </div>

        {/* Timeline Layout */}
        <div className="relative border-l border-white/10 ml-4 md:ml-6 pl-8 md:pl-10 space-y-12">
          {EXPERIENCES.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="relative"
            >
              {/* Timeline Icon Node */}
              <div className="absolute -left-[49px] md:-left-[57px] top-1.5 w-10 h-10 md:w-12 md:h-12 rounded-xl bg-dark-card border border-white/10 hover:border-brand-purple/50 flex items-center justify-center text-brand-purple shadow-xl hover:shadow-brand-purple/10 transition-all duration-300">
                <Briefcase className="w-5 h-5" />
              </div>

              {/* Glowing Indicator Dot */}
              <div className="absolute -left-[35px] md:-left-[41px] top-[22px] w-2.5 h-2.5 rounded-full bg-brand-purple animate-ping opacity-45 pointer-events-none" />

              {/* Experience Card */}
              <div className="group p-6 rounded-2xl bg-white/[0.01] hover:bg-white/[0.02] border border-white/5 hover:border-white/10 transition-all duration-300 shadow-lg">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
                  <div>
                    <h3 className="text-xl font-display font-semibold text-white group-hover:text-brand-blue transition-colors duration-300">
                      {exp.role}
                    </h3>
                    <p className="text-sm text-gray-400 font-medium">{exp.company}</p>
                  </div>
                  
                  <div className="flex flex-wrap gap-2 text-xxs font-mono text-gray-500">
                    <span className="px-2 py-0.5 rounded bg-white/5 border border-white/5 flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-brand-purple" /> {exp.location}
                    </span>
                    <span className="px-2 py-0.5 rounded bg-white/5 border border-white/5 flex items-center gap-1">
                      <Calendar className="w-3 h-3 text-brand-blue" /> {exp.period}
                    </span>
                  </div>
                </div>

                <p className="text-gray-400 text-sm leading-relaxed">
                  {exp.description}
                </p>
              </div>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}

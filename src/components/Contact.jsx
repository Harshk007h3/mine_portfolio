import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Send, CheckCircle2, AlertCircle } from 'lucide-react';
import confetti from 'canvas-confetti';

const GithubIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const LinkedinIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" rx="1" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const XIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = "Name is required";
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Email is invalid";
    }
    if (!formData.message.trim()) newErrors.message = "Message cannot be empty";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    // Clear error for this field
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    setErrors(prev => {
      const { submit, ...rest } = prev;
      return rest;
    });

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: "1d237249-ce1e-4630-a0ef-adc28203fd4d",
          name: formData.name,
          email: formData.email,
          message: formData.message,
          subject: "New Message from Portfolio - " + formData.name
        }),
      });

      const result = await response.json();

      if (result.success) {
        setIsSuccess(true);
        
        // Trigger canvas-confetti explosion
        confetti({
          particleCount: 120,
          spread: 80,
          origin: { y: 0.6 },
          colors: ['#8b5cf6', '#3b82f6', '#ec4899', '#ffffff']
        });

        // Reset form
        setFormData({ name: '', email: '', message: '' });
      } else {
        setErrors(prev => ({ ...prev, submit: result.message || "Failed to send message. Please try again." }));
      }
    } catch (err) {
      setErrors(prev => ({ ...prev, submit: "A network error occurred. Please try again later." }));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden bg-dark-bg/50 grid-bg">
      {/* Decorative Blob */}
      <div className="absolute top-1/4 left-0 w-96 h-96 rounded-full bg-brand-purple/5 blur-[130px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-0 w-96 h-96 rounded-full bg-brand-blue/5 blur-[130px] pointer-events-none" />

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
            Let's Build Something Together
          </motion.h2>
          <motion.div 
            initial={{ width: 0 }}
            whileInView={{ width: '80px' }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="h-[3px] bg-gradient-to-r from-brand-purple to-brand-blue mx-auto rounded-full"
          />
        </div>

        {/* Contact Layout */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
          
          {/* Left Column: Socials/Info */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="md:col-span-5 flex flex-col justify-between"
          >
            <div>
              <h3 className="text-2xl font-display font-semibold text-white mb-4">
                Got a project in mind?
              </h3>
              <p className="text-gray-400 leading-relaxed mb-8">
                I'm always open to discussing new web initiatives, creative layout designs, or AI/ML product opportunities. Reach out and let's turn your concept into reality!
              </p>
              
              <div className="flex flex-col gap-5">
                <a 
                  href="mailto:harsh@example.com" 
                  className="flex items-center gap-3.5 group text-gray-300 hover:text-white transition-colors duration-300"
                >
                  <div className="p-3 rounded-xl bg-white/[0.03] border border-white/5 group-hover:border-brand-purple/30 group-hover:bg-brand-purple/5 transition-all duration-300">
                    <Mail className="w-5 h-5 text-brand-purple" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-xs text-gray-500 font-mono">Email Me</span>
                    <span className="text-sm font-medium">harsh@example.com</span>
                  </div>
                </a>
              </div>
            </div>

            {/* Social Connect links */}
            <div className="mt-12 pt-8 border-t border-white/5">
              <h4 className="text-gray-500 text-xs font-mono uppercase tracking-wider mb-4">Connect Socially</h4>
              <div className="flex items-center gap-4">
                <a 
                  href="https://github.com/Harshk007h3" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="p-3 rounded-xl bg-white/[0.02] hover:bg-white/[0.06] border border-white/5 hover:border-white/10 text-gray-400 hover:text-white transition-all duration-300"
                >
                  <GithubIcon className="w-5 h-5" />
                </a>
                <a 
                  href="https://www.linkedin.com/in/harshk007/" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="p-3 rounded-xl bg-white/[0.02] hover:bg-white/[0.06] border border-white/5 hover:border-white/10 text-gray-400 hover:text-white transition-all duration-300"
                >
                  <LinkedinIcon className="w-5 h-5" />
                </a>
                <a 
                  href="https://x.com" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="p-3 rounded-xl bg-white/[0.02] hover:bg-white/[0.06] border border-white/5 hover:border-white/10 text-gray-400 hover:text-white transition-all duration-300"
                >
                  <XIcon className="w-5 h-5" />
                </a>
              </div>
            </div>

          </motion.div>

          {/* Right Column: Interactive Form */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="md:col-span-7"
          >
            <div className="relative p-8 rounded-3xl bg-white/[0.01] border border-white/5 shadow-2xl">
              
              <AnimatePresence mode="wait">
                {!isSuccess ? (
                  <motion.form 
                    key="form"
                    onSubmit={handleSubmit} 
                    className="flex flex-col gap-6"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    {/* Name Field */}
                    <div className="flex flex-col gap-2">
                      <label htmlFor="name" className="text-xs font-semibold text-gray-400 font-display">Your Name</label>
                      <div className="relative">
                        <input
                          type="text"
                          id="name"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          disabled={isSubmitting}
                          placeholder="Harsh Khatri"
                          className={`w-full px-4 py-3 rounded-xl bg-white/[0.02] border focus:outline-none transition-all duration-300 text-sm ${
                            errors.name 
                              ? 'border-red-500/50 focus:border-red-500 bg-red-500/[0.01]' 
                              : 'border-white/5 focus:border-brand-purple focus:bg-white/[0.04]'
                          }`}
                        />
                        {errors.name && (
                          <div className="absolute right-3 top-1/2 transform -translate-y-1/2 text-red-500 flex items-center gap-1 text-xs">
                            <AlertCircle className="w-4 h-4" />
                          </div>
                        )}
                      </div>
                      {errors.name && <span className="text-red-500 text-xs font-mono">{errors.name}</span>}
                    </div>

                    {/* Email Field */}
                    <div className="flex flex-col gap-2">
                      <label htmlFor="email" className="text-xs font-semibold text-gray-400 font-display">Email Address</label>
                      <div className="relative">
                        <input
                          type="email"
                          id="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          disabled={isSubmitting}
                          placeholder="hello@example.com"
                          className={`w-full px-4 py-3 rounded-xl bg-white/[0.02] border focus:outline-none transition-all duration-300 text-sm ${
                            errors.email 
                              ? 'border-red-500/50 focus:border-red-500 bg-red-500/[0.01]' 
                              : 'border-white/5 focus:border-brand-purple focus:bg-white/[0.04]'
                          }`}
                        />
                        {errors.email && (
                          <div className="absolute right-3 top-1/2 transform -translate-y-1/2 text-red-500 flex items-center gap-1 text-xs">
                            <AlertCircle className="w-4 h-4" />
                          </div>
                        )}
                      </div>
                      {errors.email && <span className="text-red-500 text-xs font-mono">{errors.email}</span>}
                    </div>

                    {/* Message Field */}
                    <div className="flex flex-col gap-2">
                      <label htmlFor="message" className="text-xs font-semibold text-gray-400 font-display">Your Message</label>
                      <div className="relative">
                        <textarea
                          id="message"
                          name="message"
                          rows="4"
                          value={formData.message}
                          onChange={handleChange}
                          disabled={isSubmitting}
                          placeholder="Hey, let's talk about building..."
                          className={`w-full px-4 py-3 rounded-xl bg-white/[0.02] border focus:outline-none transition-all duration-300 text-sm resize-none ${
                            errors.message 
                              ? 'border-red-500/50 focus:border-red-500 bg-red-500/[0.01]' 
                              : 'border-white/5 focus:border-brand-purple focus:bg-white/[0.04]'
                          }`}
                        />
                      </div>
                      {errors.message && <span className="text-red-500 text-xs font-mono">{errors.message}</span>}
                    </div>

                    {/* Error Banner */}
                    {errors.submit && (
                      <div className="p-3.5 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-xs flex items-center gap-2">
                        <AlertCircle className="w-4 h-4 shrink-0" />
                        <span>{errors.submit}</span>
                      </div>
                    )}

                    {/* Submit Button */}
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="group relative w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-xl bg-gradient-to-r from-brand-purple to-brand-blue text-white font-semibold shadow-lg shadow-brand-purple/10 hover:shadow-brand-purple/20 transition-all duration-300 hover:brightness-110 active:scale-98 overflow-hidden disabled:opacity-75 disabled:pointer-events-none"
                    >
                      {isSubmitting ? (
                        <div className="flex items-center gap-2">
                          <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                          </svg>
                          <span>Sending Message...</span>
                        </div>
                      ) : (
                        <>
                          <span>Send Message</span>
                          <Send className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </>
                      )}
                    </button>
                  </motion.form>
                ) : (
                  <motion.div 
                    key="success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ type: "spring", duration: 0.5 }}
                    className="flex flex-col items-center justify-center text-center py-12"
                  >
                    <div className="p-4 bg-emerald-500/10 border border-emerald-500/20 rounded-full mb-6 text-emerald-400">
                      <CheckCircle2 className="w-12 h-12" />
                    </div>
                    <h3 className="text-2xl font-display font-bold text-white mb-2">Message Sent!</h3>
                    <p className="text-gray-400 text-sm max-w-sm mb-8 leading-relaxed">
                      Thank you for reaching out. I have received your message and will get back to you shortly.
                    </p>
                    <button
                      onClick={() => setIsSuccess(false)}
                      className="px-6 py-2.5 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 text-xs font-semibold text-white transition-all duration-200"
                    >
                      Send Another Message
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>

            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
}

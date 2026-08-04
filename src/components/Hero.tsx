import { motion } from 'framer-motion';
import { Palette, Box, Sparkles, Layers, MoveHorizontal } from 'lucide-react';

const skills = [
  { icon: Sparkles, label: 'Concept Generation' },
  { icon: Layers, label: '3D Textures' },
  { icon: MoveHorizontal, label: '2D Motion Design' },
  { icon: Palette, label: 'Visual Design' },
  { icon: Box, label: '3D Art' },
];

export default function Hero() {
  return (
    <section className="relative overflow-hidden px-6 pt-16 pb-24 md:px-12 lg:pt-24 lg:pb-32">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-pink-subtle rounded-full blur-3xl opacity-60" />
        <div className="absolute top-20 -left-20 w-72 h-72 bg-pink-subtle rounded-full blur-3xl opacity-40" />
      </div>

      <div className="relative max-w-6xl mx-auto">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          {/* Photo */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="flex-shrink-0"
          >
            <div className="relative">
              <div className="absolute inset-0 bg-pink/10 rounded-3xl transform rotate-6 scale-[1.02]" />
              <div className="relative w-64 h-80 md:w-72 md:h-96 rounded-3xl overflow-hidden shadow-xl shadow-pink/5">
                <img
                  src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=600&h=800&fit=crop&crop=face"
                  alt="Portrait"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-pink/10 to-transparent" />
              </div>
            </div>
          </motion.div>

          {/* Text content */}
          <div className="flex-1 text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-2 mb-6 rounded-full bg-pink-subtle text-pink-dark text-sm font-medium"
            >
              <span className="w-2 h-2 rounded-full bg-pink animate-pulse" />
              Available for projects
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-text leading-tight mb-6"
            >
              Hi, I'm <span className="text-pink italic">Maya</span>.
              <br />
              <span className="text-text-secondary font-normal">
                Designer & Computer Graphics Artist
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="text-text-secondary text-lg md:text-xl leading-relaxed max-w-2xl mb-10 mx-auto lg:mx-0"
            >
              I bring ideas to life through visual storytelling. From generating
              creative concepts to crafting textures for 3D models, creating fluid
              2D motion design, and designing end-to-end — I love turning imagination
              into polished visual experiences.
            </motion.p>

            {/* Skills tags */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="flex flex-wrap gap-3 justify-center lg:justify-start"
            >
              {skills.map((skill, i) => (
                <div
                  key={skill.label}
                  className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-ivory-dark shadow-sm hover:shadow-md hover:border-pink/30 transition-all duration-300 cursor-default"
                  style={{ animationDelay: `${0.6 + i * 0.1}s` }}
                >
                  <skill.icon className="w-4 h-4 text-pink" />
                  <span className="text-sm font-medium text-text-secondary">{skill.label}</span>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

import { motion } from 'framer-motion';
import { Mail, Send, Heart } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="relative px-6 py-16 md:px-12 border-t border-ivory-dark">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16">
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <span className="font-serif text-2xl font-bold text-text mb-4 block">
              Maya<span className="text-pink">.</span>
            </span>
            <p className="text-text-tertiary text-sm leading-relaxed max-w-xs">
              Designer & Computer Graphics Artist creating visual experiences
              through textures, motion, and concepts.
            </p>
          </motion.div>

          {/* Navigation */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <h4 className="text-sm font-semibold text-text uppercase tracking-wider mb-4">
              Navigate
            </h4>
            <nav className="flex flex-col gap-3">
              <a href="#" className="text-text-tertiary hover:text-pink text-sm transition-colors duration-200">
                Home
              </a>
              <a href="#work" className="text-text-tertiary hover:text-pink text-sm transition-colors duration-200">
                Projects
              </a>
              <a href="#contact" className="text-text-tertiary hover:text-pink text-sm transition-colors duration-200">
                Contact
              </a>
            </nav>
          </motion.div>

          {/* Contact */}
          <motion.div
            id="contact"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <h4 className="text-sm font-semibold text-text uppercase tracking-wider mb-4">
              Get in Touch
            </h4>
            <div className="flex flex-col gap-3">
              <a
                href="https://t.me/mayadesign"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 px-4 py-3 rounded-xl bg-white border border-ivory-dark text-text-secondary text-sm hover:border-pink/40 hover:text-pink-dark hover:shadow-sm transition-all duration-300 group"
              >
                <div className="w-8 h-8 rounded-lg bg-pink-subtle flex items-center justify-center group-hover:bg-pink/20 transition-colors">
                  <Send className="w-4 h-4 text-pink" />
                </div>
                <div>
                  <span className="text-text-tertiary text-xs block">Telegram</span>
                  <span className="font-medium group-hover:text-pink-dark transition-colors">@mayadesign</span>
                </div>
              </a>

              <a
                href="mailto:hello@mayadesign.com"
                className="inline-flex items-center gap-3 px-4 py-3 rounded-xl bg-white border border-ivory-dark text-text-secondary text-sm hover:border-pink/40 hover:text-pink-dark hover:shadow-sm transition-all duration-300 group"
              >
                <div className="w-8 h-8 rounded-lg bg-pink-subtle flex items-center justify-center group-hover:bg-pink/20 transition-colors">
                  <Mail className="w-4 h-4 text-pink" />
                </div>
                <div>
                  <span className="text-text-tertiary text-xs block">Email</span>
                  <span className="font-medium group-hover:text-pink-dark transition-colors">hello@mayadesign.com</span>
                </div>
              </a>
            </div>
          </motion.div>
        </div>

        {/* Bottom bar */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="pt-8 border-t border-ivory-dark flex flex-col sm:flex-row items-center justify-between gap-4"
        >
          <p className="text-text-tertiary text-xs">
            © 2024 Maya. All rights reserved.
          </p>
          <p className="flex items-center gap-1 text-text-tertiary text-xs">
            Made with <Heart className="w-3 h-3 text-pink fill-pink" /> and lots of coffee
          </p>
        </motion.div>
      </div>
    </footer>
  );
}

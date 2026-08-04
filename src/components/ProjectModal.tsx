import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ExternalLink, Calendar, Tag } from 'lucide-react';
import { Project, categoryLabels } from '../data/projects';

interface ProjectModalProps {
  project: Project;
  onClose: () => void;
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleEsc);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleEsc);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="absolute inset-0 bg-black/40 backdrop-blur-sm"
          onClick={onClose}
        />

        {/* Modal */}
        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 40, scale: 0.96 }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
          className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-3xl bg-white shadow-2xl shadow-black/10"
        >
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-10 w-10 h-10 flex items-center justify-center rounded-full bg-white/90 backdrop-blur-sm shadow-md hover:bg-pink-subtle transition-colors"
          >
            <X className="w-5 h-5 text-text-secondary" />
          </button>

          {/* Image */}
          <div className="relative h-64 sm:h-80 overflow-hidden rounded-t-3xl">
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
            <div className="absolute bottom-4 left-6">
              <span className="inline-flex items-center px-3 py-1 rounded-full bg-pink text-white text-xs font-medium shadow-lg">
                {categoryLabels[project.category]}
              </span>
            </div>
          </div>

          {/* Content */}
          <div className="p-6 sm:p-8">
            <div className="flex items-center gap-4 mb-4">
              <div className="flex items-center gap-1.5 text-text-tertiary text-sm">
                <Calendar className="w-4 h-4" />
                {project.year}
              </div>
            </div>

            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-text mb-4">
              {project.title}
            </h2>

            <p className="text-text-secondary leading-relaxed mb-6 text-lg">
              {project.shortDescription}
            </p>

            <p className="text-text-secondary/80 leading-relaxed mb-8">
              {project.description}
            </p>

            {/* Tags */}
            <div className="mb-8">
              <div className="flex items-center gap-2 mb-3 text-text-tertiary text-sm">
                <Tag className="w-4 h-4" />
                Tools & Technologies
              </div>
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1.5 rounded-lg bg-ivory text-text-secondary text-sm font-medium border border-ivory-dark"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Action */}
            <div className="flex gap-3 pt-4 border-t border-ivory-dark">
              <button className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-pink text-white font-medium text-sm hover:bg-pink-dark transition-colors shadow-lg shadow-pink/20 hover:shadow-pink/30">
                View Project
                <ExternalLink className="w-4 h-4" />
              </button>
              <button
                onClick={onClose}
                className="px-6 py-3 rounded-xl bg-ivory text-text-secondary font-medium text-sm hover:bg-ivory-dark transition-colors border border-ivory-dark"
              >
                Close
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}

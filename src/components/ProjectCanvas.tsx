import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { Project, allFilters, categoryLabels, ProjectCategory } from '../data/projects';
import ProjectModal from './ProjectModal';

interface ProjectCanvasProps {
  projects: Project[];
}

export default function ProjectCanvas({ projects }: ProjectCanvasProps) {
  const [activeFilter, setActiveFilter] = useState<ProjectCategory | 'all'>('all');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const filteredProjects =
    activeFilter === 'all'
      ? projects
      : projects.filter((p) => p.category === activeFilter);

  return (
    <>
      <section className="relative px-6 py-20 md:px-12 lg:py-28" id="work">
        <div className="max-w-6xl mx-auto">
          {/* Section header */}
          <div className="mb-14">
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="text-pink text-sm font-semibold tracking-widest uppercase mb-3 block"
            >
              Selected Work
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-text"
            >
              Project Canvas
            </motion.h2>
          </div>

          {/* Filter tags */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex flex-wrap gap-2 mb-12"
          >
            {allFilters.map((filter) => (
              <button
                key={filter.value}
                onClick={() => setActiveFilter(filter.value)}
                className={`relative px-5 py-2.5 rounded-xl text-sm font-medium transition-all duration-300 ${
                  activeFilter === filter.value
                    ? 'bg-pink text-white shadow-lg shadow-pink/25 scale-[1.02]'
                    : 'bg-white text-text-secondary border border-ivory-dark hover:border-pink/40 hover:text-pink-dark hover:shadow-sm'
                }`}
              >
                {filter.label}
              </button>
            ))}
          </motion.div>

          {/* Projects grid */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeFilter}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {filteredProjects.map((project, index) => (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.08 }}
                  className="group"
                >
                  <button
                    onClick={() => setSelectedProject(project)}
                    className="w-full text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-pink focus-visible:ring-offset-2 focus-visible:ring-offset-ivory rounded-2xl"
                  >
                    <div className="relative rounded-2xl overflow-hidden bg-white border border-ivory-dark shadow-sm hover:shadow-xl hover:shadow-pink/5 transition-all duration-500 group-hover:-translate-y-1">
                      {/* Image */}
                      <div className="relative h-52 overflow-hidden">
                        <img
                          src={project.image}
                          alt={project.title}
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                        <div className="absolute top-3 right-3">
                          <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-semibold tracking-wide backdrop-blur-md shadow-sm ${
                            activeFilter === project.category || activeFilter === 'all'
                              ? 'bg-white/90 text-pink'
                              : 'bg-white/90 text-text-secondary'
                          }`}>
                            {categoryLabels[project.category]}
                          </span>
                        </div>
                        <div className="absolute bottom-3 right-3 w-10 h-10 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0 shadow-lg">
                          <ArrowUpRight className="w-4 h-4 text-pink" />
                        </div>
                      </div>

                      {/* Info */}
                      <div className="p-5">
                        <div className="flex items-center gap-2 mb-2">
                          <span className="text-xs text-text-tertiary font-medium">{project.year}</span>
                          <span className="w-1 h-1 rounded-full bg-text-tertiary" />
                          <span className="text-xs text-pink font-medium">{project.tags[0]}</span>
                        </div>
                        <h3 className="font-serif text-lg font-semibold text-text mb-1.5 group-hover:text-pink-dark transition-colors duration-300">
                          {project.title}
                        </h3>
                        <p className="text-text-tertiary text-sm leading-relaxed line-clamp-2">
                          {project.shortDescription}
                        </p>
                      </div>
                    </div>
                  </button>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>

          {/* Empty state */}
          {filteredProjects.length === 0 && (
            <div className="text-center py-20">
              <p className="text-text-tertiary text-lg">No projects found in this category.</p>
            </div>
          )}
        </div>
      </section>

      {/* Modal */}
      <AnimatePresence>
        {selectedProject && (
          <ProjectModal
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
          />
        )}
      </AnimatePresence>
    </>
  );
}

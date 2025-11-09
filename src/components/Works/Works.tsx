import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import projectsData from '@/data/projects.json';
import { Project } from '@/types';
import { GlowCard } from '@/components/ui/spotlight-card';

const Works = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const categories = [
    { id: 'all', name: 'All' },
    { id: 'web', name: 'Web' },
    { id: 'poster', name: 'Posters' },
    { id: 'carousel', name: 'Carousels' },
    { id: 'logo', name: 'Logos' },
    { id: 'video', name: 'Videos' },
  ];

  const projects = projectsData as Project[];

  const filteredProjects =
    selectedCategory === 'all'
      ? projects
      : projects.filter((project) => project.category === selectedCategory);

  const getCategoryColor = (category: string) => {
    const colors: Record<string, string> = {
      web: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
      poster: 'bg-purple-500/20 text-purple-400 border-purple-500/30',
      carousel: 'bg-pink-500/20 text-pink-400 border-pink-500/30',
      logo: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
      video: 'bg-red-500/20 text-red-400 border-red-500/30',
    };
    return colors[category] || 'bg-cyber-blue/20 text-cyber-blue border-cyber-blue/30';
  };

  const getGlowColor = (category: string): 'blue' | 'purple' | 'green' | 'red' | 'orange' => {
    const colorMap: Record<string, 'blue' | 'purple' | 'green' | 'red' | 'orange'> = {
      web: 'blue',
      poster: 'purple',
      carousel: 'purple',
      logo: 'orange',
      video: 'red',
    };
    return colorMap[category] || 'blue';
  };

  return (
    <section id="works" className="py-20 bg-deep-navy/50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-heading font-bold mb-4 px-4">
            <span className="text-white">Our</span>{' '}
            <span className="bg-aqua-gradient bg-clip-text text-transparent">Works</span>
          </h2>
          <p className="text-gray-400 font-body text-base sm:text-lg max-w-2xl mx-auto px-4">
            Explore our portfolio of projects across web development, design, and creative solutions.
          </p>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-8 sm:mb-12 px-2"
        >
          {categories.map((category) => (
            <motion.button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`px-4 sm:px-6 py-1.5 sm:py-2 rounded-full font-body font-medium text-xs sm:text-sm transition-all ${
                selectedCategory === category.id
                  ? 'bg-cyber-blue text-deep-navy'
                  : 'bg-cyber-blue/10 text-cyber-blue border border-cyber-blue/30 hover:bg-cyber-blue/20'
              }`}
            >
              {category.name}
            </motion.button>
          ))}
        </motion.div>

        {/* Projects Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedCategory}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6"
          >
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className="group cursor-pointer"
                onClick={() => setSelectedProject(project)}
              >
                <GlowCard
                  glowColor={getGlowColor(project.category)}
                  customSize={true}
                  className="w-full h-full bg-deep-navy/30 overflow-hidden"
                >
                  {/* Project Thumbnail */}
                  <div className="relative h-48 overflow-hidden rounded-t-lg">
                    <img
                      src={project.thumbnail}
                      alt={project.name}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                      loading="lazy"
                      onError={(e) => {
                        // Fallback to gradient if image fails to load
                        const target = e.target as HTMLImageElement;
                        target.style.display = 'none';
                        if (target.parentElement) {
                          target.parentElement.className = 'relative h-48 bg-gradient-to-br from-cyber-blue/20 to-deep-navy overflow-hidden rounded-t-lg flex items-center justify-center';
                          target.parentElement.innerHTML = '<div class="w-16 h-16 bg-cyber-blue/20 rounded-lg flex items-center justify-center"><span class="text-2xl">🎨</span></div>';
                        }
                      }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-deep-navy/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                    <div className="absolute inset-0 bg-cyber-blue/0 group-hover:bg-cyber-blue/10 transition-all"></div>
                  </div>

                  {/* Project Info */}
                  <div className="p-4">
                    <div className="flex items-center justify-between mb-2">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-body border ${getCategoryColor(
                          project.category
                        )}`}
                      >
                        {project.category.charAt(0).toUpperCase() + project.category.slice(1)}
                      </span>
                    </div>
                    <h3 className="text-xl font-heading font-semibold text-white mb-2 group-hover:text-cyber-blue transition-colors">
                      {project.name}
                    </h3>
                    <p className="text-gray-400 font-body text-sm mb-4 line-clamp-2">
                      {project.description}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {project.tools.slice(0, 3).map((tool) => (
                        <span
                          key={tool}
                          className="text-xs text-gray-500 font-body bg-deep-navy px-2 py-1 rounded"
                        >
                          {tool}
                        </span>
                      ))}
                    </div>
                  </div>
                </GlowCard>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        {filteredProjects.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-12"
          >
            <p className="text-gray-400 font-body">No projects found in this category.</p>
          </motion.div>
        )}
      </div>

      {/* Project Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-deep-navy border border-cyber-blue/30 rounded-lg max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto"
            >
              <div className="p-4 sm:p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xl sm:text-2xl font-heading font-bold text-white">{selectedProject.name}</h3>
                  <button
                    onClick={() => setSelectedProject(null)}
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
                <p className="text-gray-300 font-body mb-4">{selectedProject.description}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {selectedProject.tools.map((tool) => (
                    <span
                      key={tool}
                      className="px-3 py-1 bg-cyber-blue/20 text-cyber-blue rounded-full text-sm font-body"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
                <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
                  {selectedProject.liveLink && (
                    <a
                      href={selectedProject.liveLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full sm:w-auto px-4 py-2 bg-cyber-blue text-deep-navy font-heading font-semibold rounded-lg hover:bg-cyber-blue/90 transition-colors text-center"
                    >
                      View Live
                    </a>
                  )}
                  {selectedProject.demoLink && (
                    <a
                      href={selectedProject.demoLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full sm:w-auto px-4 py-2 border border-cyber-blue text-cyber-blue font-heading font-semibold rounded-lg hover:bg-cyber-blue/10 transition-colors text-center"
                    >
                      View Demo
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Works;


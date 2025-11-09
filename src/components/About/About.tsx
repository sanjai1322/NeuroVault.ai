import { motion } from 'framer-motion';
import contentData from '@/data/content.json';
import skillsData from '@/data/skills.json';
import { GlowCard } from '@/components/ui/spotlight-card';

const About = () => {
  const { about } = contentData;
  const skills = skillsData as Record<string, string[]>;

  const skillCategories = [
    { name: 'Frontend', key: 'frontend', color: 'from-blue-500 to-cyan-500', glowColor: 'blue' as const },
    { name: 'Backend', key: 'backend', color: 'from-green-500 to-emerald-500', glowColor: 'green' as const },
    { name: 'Design', key: 'design', color: 'from-pink-500 to-rose-500', glowColor: 'purple' as const },
    { name: 'AI', key: 'ai', color: 'from-purple-500 to-violet-500', glowColor: 'purple' as const },
    { name: 'Tools', key: 'tools', color: 'from-orange-500 to-red-500', glowColor: 'orange' as const },
  ];

  return (
    <section id="about" className="py-20 bg-deep-navy/50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-heading font-bold mb-4 px-4">
            <span className="text-white">About</span>{' '}
            <span className="bg-aqua-gradient bg-clip-text text-transparent">NeuroVault</span>
          </h2>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          {/* Brand Story */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-12"
          >
            <h3 className="text-xl sm:text-2xl md:text-3xl font-heading font-semibold text-white mb-4">
              Our Story
            </h3>
            <p className="text-gray-300 font-body text-base sm:text-lg leading-relaxed mb-6">
              {about.brandStory}
            </p>
            <p className="text-gray-300 font-body text-base sm:text-lg leading-relaxed">
              {about.founderIntro}
            </p>
          </motion.div>

          {/* Skills & Toolset */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h3 className="text-xl sm:text-2xl md:text-3xl font-heading font-semibold text-white mb-6 sm:mb-8 text-center">
              Skills & Toolset
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
              {skillCategories.map((category, categoryIndex) => {
                const categorySkills = skills[category.key] || [];
                return (
                  <motion.div
                    key={category.key}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: categoryIndex * 0.1 }}
                  >
                    <GlowCard
                      glowColor={category.glowColor}
                      customSize={true}
                      className="w-full h-full bg-deep-navy/30 p-6"
                    >
                      <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${category.color} flex items-center justify-center text-2xl mb-4`}>
                        {categoryIndex === 0 && '💻'}
                        {categoryIndex === 1 && '⚙️'}
                        {categoryIndex === 2 && '🎨'}
                        {categoryIndex === 3 && '🤖'}
                        {categoryIndex === 4 && '🛠️'}
                      </div>
                      <h4 className="text-xl font-heading font-semibold text-white mb-4">
                        {category.name}
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {categorySkills.map((skill, skillIndex) => (
                          <motion.span
                            key={skill}
                            initial={{ opacity: 0, scale: 0.8 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.3, delay: (categoryIndex * 0.1) + (skillIndex * 0.05) }}
                            className="px-3 py-1 bg-cyber-blue/10 text-cyber-blue rounded-full text-sm font-body border border-cyber-blue/20"
                          >
                            {skill}
                          </motion.span>
                        ))}
                      </div>
                    </GlowCard>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          {/* Mission Statement */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-16 text-center"
          >
            <div className="bg-gradient-to-r from-cyber-blue/10 to-transparent border-l-4 border-cyber-blue p-8 rounded-lg">
              <p className="text-xl sm:text-2xl md:text-3xl font-heading font-bold text-white mb-4">
                "Built by Code. Powered by AI."
              </p>
              <p className="text-gray-300 font-body text-base sm:text-lg">
                Our mission is to transform ideas into digital experiences that drive results.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;


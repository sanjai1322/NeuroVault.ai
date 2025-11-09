import { motion } from 'framer-motion';
import servicesData from '@/data/services.json';
import { Service } from '@/types';
import { GlowCard } from '@/components/ui/spotlight-card';

const Services = () => {
  const services = servicesData as Service[];

  const getCategoryIcon = (icon: string) => {
    const icons: Record<string, string> = {
      code: '💻',
      mobile: '📱',
      cloud: '☁️',
      chat: '💬',
      workflow: '⚙️',
      ai: '🤖',
      design: '🎨',
      logo: '✨',
      poster: '🖼️',
      carousel: '📸',
      video: '🎬',
      motion: '🎞️',
      strategy: '📊',
      api: '🔌',
    };
    return icons[icon] || '⭐';
  };

  const getCategoryColor = (category: string) => {
    const colors: Record<string, string> = {
      development: 'from-blue-500 to-cyan-500',
      'ai-automation': 'from-purple-500 to-pink-500',
      design: 'from-pink-500 to-rose-500',
      'video-media': 'from-red-500 to-orange-500',
      consulting: 'from-green-500 to-emerald-500',
    };
    return colors[category] || 'from-cyber-blue to-cyan-500';
  };

  const getGlowColor = (category: string): 'blue' | 'purple' | 'green' | 'red' | 'orange' => {
    const colorMap: Record<string, 'blue' | 'purple' | 'green' | 'red' | 'orange'> = {
      development: 'blue',
      'ai-automation': 'purple',
      design: 'purple',
      'video-media': 'red',
      consulting: 'green',
    };
    return colorMap[category] || 'blue';
  };

  const groupedServices = services.reduce((acc, service) => {
    if (!acc[service.category]) {
      acc[service.category] = [];
    }
    acc[service.category].push(service);
    return acc;
  }, {} as Record<string, Service[]>);

  const categoryNames: Record<string, string> = {
    development: 'Development',
    'ai-automation': 'AI & Automation',
    design: 'Design',
    'video-media': 'Video & Media',
    consulting: 'Consulting',
  };

  return (
    <section id="services" className="py-20 bg-deep-navy">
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
            <span className="text-white">Our</span>{' '}
            <span className="bg-aqua-gradient bg-clip-text text-transparent">Services</span>
          </h2>
          <p className="text-gray-400 font-body text-base sm:text-lg max-w-2xl mx-auto px-4">
            Comprehensive solutions for your digital needs. From development to design, we've got you covered.
          </p>
        </motion.div>

        {/* Services by Category */}
        <div className="space-y-16">
          {Object.entries(groupedServices).map(([category, categoryServices], categoryIndex) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: categoryIndex * 0.1 }}
            >
              <h3 className="text-2xl sm:text-3xl font-heading font-semibold mb-8 text-white">
                {categoryNames[category] || category}
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                {categoryServices.map((service, index) => (
                  <motion.div
                    key={service.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    whileHover={{ y: -5 }}
                  >
                    <GlowCard
                      glowColor={getGlowColor(service.category)}
                      customSize={true}
                      className="w-full h-full bg-deep-navy/30 p-6 group"
                    >
                      {/* Icon */}
                      <div
                        className={`w-16 h-16 rounded-lg bg-gradient-to-br ${getCategoryColor(
                          service.category
                        )} flex items-center justify-center text-3xl mb-4 group-hover:scale-110 transition-transform`}
                      >
                        {getCategoryIcon(service.icon)}
                      </div>

                      {/* Service Name */}
                      <h4 className="text-xl font-heading font-semibold text-white mb-3 group-hover:text-cyber-blue transition-colors">
                        {service.name}
                      </h4>

                      {/* Description */}
                      <p className="text-gray-400 font-body text-sm leading-relaxed">
                        {service.description}
                      </p>
                    </GlowCard>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;


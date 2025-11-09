import { motion } from 'framer-motion';
import contentData from '@/data/content.json';
import AnimatedShaderBackground from '@/components/ui/animated-shader-background';

const Hero = () => {
  const { hero } = contentData;

  const scrollToSection = (section: string) => {
    const element = document.querySelector(section);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center pt-20">
      {/* Animated Shader Background */}
      <AnimatedShaderBackground />
      
      {/* Background Effects Overlay - Reduced opacity to show shader */}
      <div className="absolute inset-0 bg-deep-navy/40 z-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(0,211,196,0.05),transparent_50%)]"></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Tagline */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-heading font-bold mb-4 sm:mb-6 drop-shadow-2xl px-4"
          >
            <span className="text-white">{hero.tagline.split('.')[0]}.</span>
            <br />
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="bg-aqua-gradient bg-clip-text text-transparent text-glow"
            >
              Powered by AI.
            </motion.span>
          </motion.h1>

          {/* Intro Text */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="text-base sm:text-lg md:text-xl lg:text-2xl text-gray-200 font-body mb-8 sm:mb-12 max-w-2xl mx-auto leading-relaxed drop-shadow-lg px-4"
          >
            {hero.intro}
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <motion.button
              whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(0, 211, 196, 0.6)' }}
              whileTap={{ scale: 0.95 }}
              onClick={() => scrollToSection('#works')}
              className="w-full sm:w-auto px-6 sm:px-8 py-3 sm:py-4 bg-cyber-blue text-deep-navy font-heading font-semibold text-sm sm:text-base rounded-lg hover-glow transition-all"
            >
              {hero.ctaPrimary}
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => scrollToSection('#contact')}
              className="w-full sm:w-auto px-6 sm:px-8 py-3 sm:py-4 border-2 border-cyber-blue text-cyber-blue font-heading font-semibold text-sm sm:text-base rounded-lg hover:bg-cyber-blue/10 transition-all"
            >
              {hero.ctaSecondary}
            </motion.button>
          </motion.div>

          {/* Scroll Indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 0.8 }}
            className="absolute bottom-10 left-1/2 transform -translate-x-1/2 cursor-pointer z-20"
            onClick={() => scrollToSection('#works')}
            whileHover={{ scale: 1.1 }}
          >
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ repeat: Infinity, duration: 2 }}
              className="w-6 h-10 border-2 border-cyber-blue rounded-full flex justify-center hover:border-cyber-blue/80 transition-colors"
            >
              <motion.div
                animate={{ y: [0, 12, 0] }}
                transition={{ repeat: Infinity, duration: 2 }}
                className="w-1 h-3 bg-cyber-blue rounded-full mt-2"
              />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;


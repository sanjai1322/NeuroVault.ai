import { motion } from 'framer-motion';
import contentData from '@/data/content.json';
import Logo from '@/components/ui/Logo';

const Footer = () => {
  const { socialLinks } = contentData.contact;

  const socialIcons = [
    { name: 'Instagram', href: socialLinks.instagram, icon: '📷' },
    { name: 'LinkedIn', href: socialLinks.linkedin, icon: '💼' },
    { name: 'GitHub', href: socialLinks.github, icon: '💻' },
    { name: 'YouTube', href: socialLinks.youtube, icon: '▶️' },
  ].filter((item) => item.href);

  return (
    <footer className="bg-deep-navy border-t border-cyber-blue/20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8">
          {/* Brand Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="mb-4">
              <Logo showText={true} size="md" />
            </div>
            <p className="text-gray-400 font-body text-sm mb-4">
              Built by Code. Powered by AI.
            </p>
            <p className="text-gray-500 font-body text-xs">
              © {new Date().getFullYear()} NeuroVault. All rights reserved.
            </p>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <h3 className="text-white font-heading font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {['Home', 'Works', 'Services', 'About', 'Contact'].map((item) => (
                <li key={item}>
                  <a
                    href={`#${item.toLowerCase()}`}
                    className="text-gray-400 hover:text-cyber-blue transition-colors font-body text-sm"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <h3 className="text-white font-heading font-semibold mb-4">Connect</h3>
            <div className="flex space-x-4">
              {socialIcons.map((social) => (
                <motion.a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.2, y: -2 }}
                  whileTap={{ scale: 0.9 }}
                  className="w-10 h-10 bg-cyber-blue/10 hover:bg-cyber-blue/20 rounded-lg flex items-center justify-center text-cyber-blue border border-cyber-blue/30 hover:border-cyber-blue transition-all"
                  aria-label={social.name}
                >
                  <span className="text-lg">{social.icon}</span>
                </motion.a>
              ))}
            </div>
            <p className="text-gray-400 font-body text-sm mt-4">
              <a
                href={`mailto:${contentData.contact.email}`}
                className="hover:text-cyber-blue transition-colors"
              >
                {contentData.contact.email}
              </a>
            </p>
          </motion.div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;


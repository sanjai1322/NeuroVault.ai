import { useState } from 'react';
import { motion } from 'framer-motion';
import contentData from '@/data/content.json';
import { Vortex } from '@/components/ui/vortex';

interface FormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

const Contact = () => {
  const { contact } = contentData;
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!formData.subject.trim()) {
      newErrors.subject = 'Subject is required';
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Message is required';
    } else if (formData.message.trim().length < 10) {
      newErrors.message = 'Message must be at least 10 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus('idle');

    // Simulate form submission (replace with actual API call)
    try {
      await new Promise((resolve) => setTimeout(resolve, 1500));
      setSubmitStatus('success');
      setFormData({ name: '', email: '', subject: '', message: '' });
      setTimeout(() => setSubmitStatus('idle'), 5000);
    } catch (error) {
      setSubmitStatus('error');
      setTimeout(() => setSubmitStatus('idle'), 5000);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear error when user starts typing
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const socialLinks = [
    { name: 'Instagram', href: contact.socialLinks.instagram, icon: '📷' },
    { name: 'LinkedIn', href: contact.socialLinks.linkedin, icon: '💼' },
    { name: 'GitHub', href: contact.socialLinks.github, icon: '💻' },
    { name: 'YouTube', href: contact.socialLinks.youtube, icon: '▶️' },
  ].filter((item) => item.href);

  return (
    <section id="contact" className="py-20 bg-deep-navy">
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
            <span className="text-white">Get in</span>{' '}
            <span className="bg-aqua-gradient bg-clip-text text-transparent">Touch</span>
          </h2>
          <p className="text-gray-400 font-body text-base sm:text-lg max-w-2xl mx-auto px-4">
            Have a project in mind? Let's discuss how we can bring your ideas to life.
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12">
            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h3 className="text-xl sm:text-2xl font-heading font-semibold text-white mb-4 sm:mb-6">
                Let's Connect
              </h3>
              <p className="text-gray-300 font-body text-sm sm:text-base mb-6 sm:mb-8 leading-relaxed">
                Whether you're looking to build a new website, automate processes with AI, or
                create stunning designs, we're here to help. Reach out and let's start a
                conversation.
              </p>

              {/* Email */}
              <div className="mb-6">
                <a
                  href={`mailto:${contact.email}`}
                  className="flex items-center space-x-3 text-cyber-blue hover:text-cyber-blue/80 transition-colors group"
                >
                  <div className="w-12 h-12 bg-cyber-blue/10 rounded-lg flex items-center justify-center group-hover:bg-cyber-blue/20 transition-colors">
                    <span className="text-xl">✉️</span>
                  </div>
                  <span className="font-body text-lg">{contact.email}</span>
                </a>
              </div>

              {/* Social Links */}
              <div>
                <h4 className="text-base sm:text-lg font-heading font-semibold text-white mb-3 sm:mb-4">
                  Follow Us
                </h4>
                <div className="flex space-x-4">
                  {socialLinks.map((social) => (
                    <motion.a
                      key={social.name}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.1, y: -2 }}
                      whileTap={{ scale: 0.9 }}
                      className="w-12 h-12 bg-cyber-blue/10 hover:bg-cyber-blue/20 rounded-lg flex items-center justify-center text-2xl border border-cyber-blue/30 hover:border-cyber-blue transition-all"
                      aria-label={social.name}
                    >
                      {social.icon}
                    </motion.a>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Contact Form with Vortex Background */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative rounded-2xl overflow-hidden min-h-[500px] sm:min-h-[600px]"
            >
              <Vortex
                backgroundColor="#031E2E"
                baseHue={180}
                particleCount={500}
                rangeY={200}
                className="flex items-center justify-center p-4 sm:p-6 h-full"
              >
                <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6 w-full relative z-10">
                {/* Name */}
                <div>
                  <label htmlFor="name" className="block text-sm font-body font-medium text-white mb-2 drop-shadow-lg">
                    Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 bg-deep-navy/80 backdrop-blur-sm border rounded-lg text-white font-body focus:outline-none focus:ring-2 transition-all ${
                      errors.name
                        ? 'border-red-500 focus:ring-red-500'
                        : 'border-cyber-blue/30 focus:border-cyber-blue focus:ring-cyber-blue'
                    }`}
                    placeholder="Your name"
                  />
                  {errors.name && (
                    <p className="mt-1 text-sm text-red-400 font-body">{errors.name}</p>
                  )}
                </div>

                {/* Email */}
                <div>
                  <label htmlFor="email" className="block text-sm font-body font-medium text-white mb-2 drop-shadow-lg">
                    Email *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 bg-deep-navy/80 backdrop-blur-sm border rounded-lg text-white font-body focus:outline-none focus:ring-2 transition-all ${
                      errors.email
                        ? 'border-red-500 focus:ring-red-500'
                        : 'border-cyber-blue/30 focus:border-cyber-blue focus:ring-cyber-blue'
                    }`}
                    placeholder="your.email@example.com"
                  />
                  {errors.email && (
                    <p className="mt-1 text-sm text-red-400 font-body">{errors.email}</p>
                  )}
                </div>

                {/* Subject */}
                <div>
                  <label htmlFor="subject" className="block text-sm font-body font-medium text-white mb-2 drop-shadow-lg">
                    Subject *
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 bg-deep-navy/80 backdrop-blur-sm border rounded-lg text-white font-body focus:outline-none focus:ring-2 transition-all ${
                      errors.subject
                        ? 'border-red-500 focus:ring-red-500'
                        : 'border-cyber-blue/30 focus:border-cyber-blue focus:ring-cyber-blue'
                    }`}
                    placeholder="What's this about?"
                  />
                  {errors.subject && (
                    <p className="mt-1 text-sm text-red-400 font-body">{errors.subject}</p>
                  )}
                </div>

                {/* Message */}
                <div>
                  <label htmlFor="message" className="block text-sm font-body font-medium text-white mb-2 drop-shadow-lg">
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={5}
                    className={`w-full px-4 py-3 bg-deep-navy/80 backdrop-blur-sm border rounded-lg text-white font-body focus:outline-none focus:ring-2 transition-all resize-none ${
                      errors.message
                        ? 'border-red-500 focus:ring-red-500'
                        : 'border-cyber-blue/30 focus:border-cyber-blue focus:ring-cyber-blue'
                    }`}
                    placeholder="Tell us about your project..."
                  />
                  {errors.message && (
                    <p className="mt-1 text-sm text-red-400 font-body">{errors.message}</p>
                  )}
                </div>

                {/* Submit Button */}
                <motion.button
                  type="submit"
                  disabled={isSubmitting}
                  whileHover={{ scale: isSubmitting ? 1 : 1.02 }}
                  whileTap={{ scale: isSubmitting ? 1 : 0.98 }}
                  className="w-full px-4 sm:px-6 py-3 sm:py-4 bg-cyber-blue text-deep-navy font-heading font-semibold text-sm sm:text-base rounded-lg hover-glow transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? 'Sending...' : 'Send Message'}
                </motion.button>

                {/* Status Messages */}
                {submitStatus === 'success' && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-4 bg-green-500/20 border border-green-500/30 rounded-lg text-green-300 font-body text-sm"
                  >
                    ✓ Message sent successfully! We'll get back to you soon.
                  </motion.div>
                )}
                {submitStatus === 'error' && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-4 bg-red-500/20 border border-red-500/30 rounded-lg text-red-300 font-body text-sm"
                  >
                    ✗ Something went wrong. Please try again later.
                  </motion.div>
                )}
                </form>
              </Vortex>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;


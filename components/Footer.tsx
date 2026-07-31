'use client';

import { motion } from 'framer-motion';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { icon: '📘', label: 'Facebook', href: '#' },
    { icon: '📷', label: 'Instagram', href: '#' },
    { icon: '𝕏', label: 'Twitter', href: '#' },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.4,
      },
    },
  };

  return (
    <footer className="py-12 px-4 bg-bbq-smoke border-t border-gray-700/50">
      <motion.div
        className="container mx-auto max-w-6xl"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        <div className="grid md:grid-cols-4 gap-8 mb-12">
          {/* Brand Column */}
          <motion.div variants={itemVariants} className="md:col-span-2">
            <div className="mb-4">
              <h3 className="text-2xl font-bold text-white mb-2">
                Hoshi Ranch
              </h3>
              <p className="text-gray-400 text-sm">
                Where Texas Smoke Meets Japanese Tradition
              </p>
            </div>
            <p className="text-gray-500 text-sm leading-relaxed">
              Premium Japanese BBQ, specialty coffee roasted on-site, and
              authentic Japanese cuisine in McKinney, Texas.
            </p>
          </motion.div>

          {/* Quick Links */}
          <motion.div variants={itemVariants}>
            <h4 className="text-white font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href="#menu"
                  className="text-gray-400 hover:text-ember transition"
                >
                  Menu
                </a>
              </li>
              <li>
                <a
                  href="#location"
                  className="text-gray-400 hover:text-ember transition"
                >
                  Location & Hours
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-400 hover:text-ember transition"
                >
                  Private Events
                </a>
              </li>
              <li>
                <a
                  href="mailto:hello@hoshiranch.com"
                  className="text-gray-400 hover:text-ember transition"
                >
                  Contact
                </a>
              </li>
            </ul>
          </motion.div>

          {/* Connect */}
          <motion.div variants={itemVariants}>
            <h4 className="text-white font-semibold mb-4">Connect With Us</h4>
            <div className="flex gap-4">
              {socialLinks.map((social, idx) => (
                <motion.a
                  key={idx}
                  href={social.href}
                  whileHover={{ scale: 1.2 }}
                  whileTap={{ scale: 0.95 }}
                  className="text-2xl opacity-70 hover:opacity-100 transition"
                  title={social.label}
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-700/50 mb-8" />

        {/* Bottom Section */}
        <motion.div
          variants={itemVariants}
          className="flex flex-col md:flex-row justify-between items-center text-center md:text-left gap-4 text-sm text-gray-500"
        >
          <p>
            © {currentYear} Hoshi Ranch. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-gray-400 transition">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-gray-400 transition">
              Terms of Service
            </a>
          </div>
        </motion.div>

        {/* Brand tagline */}
        <motion.div
          variants={itemVariants}
          className="mt-8 text-center text-xs text-gray-600"
        >
          <p>Crafted with 🔥 and ☕ for food and culture lovers everywhere</p>
        </motion.div>
      </motion.div>
    </footer>
  );
};

export default Footer;

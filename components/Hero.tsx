'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';

const Hero = () => {
  const [imageLoaded, setImageLoaded] = useState(false);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: 'easeOut',
      },
    },
  };

  const logoVariants = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.6,
        ease: 'easeOut',
      },
    },
  };

  return (
    <section className="relative min-h-screen w-full flex items-center justify-center overflow-hidden">
      {/* Animated gradient background */}
      <div className="absolute inset-0 bg-gradient-dark opacity-90" />

      {/* Decorative elements */}
      <motion.div
        className="absolute top-20 right-10 w-72 h-72 bg-ember rounded-full opacity-10 blur-3xl"
        animate={{
          y: [0, 30, 0],
          x: [0, 20, 0],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />

      <motion.div
        className="absolute bottom-20 left-10 w-96 h-96 bg-matcha rounded-full opacity-5 blur-3xl"
        animate={{
          y: [0, -30, 0],
          x: [0, -20, 0],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />

      {/* Content */}
      <motion.div
        className="relative z-10 container mx-auto px-4 py-20 max-w-6xl"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Column - Text */}
          <div className="flex flex-col justify-center">
            {/* Logo/Branding */}
            <motion.div variants={logoVariants} className="mb-6">
              <div className="inline-block">
                <div className="text-ember text-sm font-semibold tracking-widest uppercase mb-2">
                  Hoshi Ranch
                </div>
                <h1 className="text-5xl md:text-6xl font-bold leading-tight text-white mb-2">
                  <motion.span
                    variants={itemVariants}
                    className="block"
                  >
                    Where Texas
                  </motion.span>
                  <motion.span
                    variants={itemVariants}
                    className="block text-transparent bg-clip-text bg-gradient-to-r from-ember via-terracotta to-clay"
                  >
                    Smoke Meets
                  </motion.span>
                  <motion.span
                    variants={itemVariants}
                    className="block"
                  >
                    Japanese Tradition
                  </motion.span>
                </h1>
              </div>
            </motion.div>

            {/* Subtitle */}
            <motion.p
              variants={itemVariants}
              className="text-gray-300 text-lg leading-relaxed mb-8 max-w-md"
            >
              Experience premium slow-smoked barbecue, specialty coffee roasted
              on-site, and authentic Japanese cuisine. Open-air ranch dining with
              fire-grilled perfection.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              variants={itemVariants}
              className="flex flex-col sm:flex-row gap-4 mb-8"
            >
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                onClick={() =>
                  document
                    .getElementById('menu')
                    ?.scrollIntoView({ behavior: 'smooth' })
                }
                className="px-8 py-4 bg-gradient-ember text-white font-semibold rounded-lg hover:shadow-lg hover:shadow-ember/50 transition-all"
              >
                Explore Weekend Menu
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                onClick={() =>
                  document
                    .getElementById('location')
                    ?.scrollIntoView({ behavior: 'smooth' })
                }
                className="px-8 py-4 border-2 border-matcha text-matcha font-semibold rounded-lg hover:bg-matcha/10 transition-all"
              >
                Find the Ranch
              </motion.button>
            </motion.div>

            {/* Trust indicators */}
            <motion.div
              variants={itemVariants}
              className="flex items-center gap-6 text-sm text-gray-400"
            >
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-ember rounded-full" />
                <span>Open Fri-Sun</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-matcha rounded-full" />
                <span>Walk-in Welcome</span>
              </div>
            </motion.div>
          </div>

          {/* Right Column - Imagery Framework */}
          <motion.div
            variants={itemVariants}
            className="relative h-96 md:h-[500px] rounded-xl overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-ember/20 via-transparent to-matcha/10 rounded-xl z-20" />

            {/* Image placeholder with elegant framework */}
            <div className="absolute inset-0 bg-gradient-to-br from-bbq-charcoal via-espresso to-bbq-smoke flex items-center justify-center rounded-xl border border-gray-700/50">
              <motion.div
                className="text-center"
                animate={{ y: [0, 10, 0] }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
              >
                <div className="text-ember text-5xl mb-3">🔥</div>
                <p className="text-gray-400 font-semibold mb-2">
                  Premium BBQ & Specialty Coffee
                </p>
                <p className="text-gray-500 text-sm">
                  Slow-smoked meats meet artisan espresso
                </p>
              </motion.div>
            </div>

            {/* Decorative corners */}
            <motion.div
              className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-ember/50 rounded-tl-lg"
              animate={{ opacity: [0.3, 0.8, 0.3] }}
              transition={{ duration: 3, repeat: Infinity }}
            />
            <motion.div
              className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-matcha/50 rounded-tr-lg"
              animate={{ opacity: [0.3, 0.8, 0.3] }}
              transition={{ duration: 3, repeat: Infinity }}
            />
            <motion.div
              className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-matcha/50 rounded-bl-lg"
              animate={{ opacity: [0.3, 0.8, 0.3] }}
              transition={{ duration: 3, repeat: Infinity }}
            />
            <motion.div
              className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-ember/50 rounded-br-lg"
              animate={{ opacity: [0.3, 0.8, 0.3] }}
              transition={{ duration: 3, repeat: Infinity }}
            />
          </motion.div>
        </div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex flex-col items-center gap-2"
        animate={{ y: [0, 8, 0] }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      >
        <span className="text-gray-500 text-xs uppercase tracking-widest">
          Scroll to explore
        </span>
        <div className="w-5 h-8 border-2 border-gray-500 rounded-full flex items-start justify-center p-1">
          <motion.div
            className="w-1 h-2 bg-gray-500 rounded-full"
            animate={{ y: [0, 6, 0] }}
            transition={{
              duration: 2,
              repeat: Infinity,
            }}
          />
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;

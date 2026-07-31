'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

interface Hours {
  day: string;
  times: string;
}

const HoursAndLocation = () => {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.2,
  });

  const hours: Hours[] = [
    { day: 'Monday - Thursday', times: 'Closed' },
    { day: 'Friday', times: '7:00 AM - 11:00 AM, 6:00 PM - 10:00 PM' },
    { day: 'Saturday', times: '7:00 AM - 2:00 PM, 6:00 PM - 10:00 PM' },
    { day: 'Sunday', times: '11:00 AM - 8:00 PM' },
  ];

  const address = {
    street: '3222 Co Rd 168',
    city: 'McKinney, TX 75071',
    phone: '(469) 555-HOSHI',
    email: 'hello@hoshiranch.com',
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: 'easeOut',
      },
    },
  };

  return (
    <section
      id="location"
      ref={ref}
      className="py-20 md:py-32 px-4 bg-gradient-to-b from-bbq-charcoal to-bbq-smoke"
    >
      <motion.div
        className="container mx-auto max-w-6xl"
        variants={containerVariants}
        initial="hidden"
        animate={inView ? 'visible' : 'hidden'}
      >
        {/* Section Header */}
        <motion.div
          variants={itemVariants}
          className="text-center mb-16 md:mb-20"
        >
          <p className="text-ember text-sm font-semibold tracking-widest uppercase mb-3">
            Visit Us
          </p>
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white">
            Hours & Location
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 lg:gap-16">
          {/* Left Column - Info */}
          <motion.div
            variants={containerVariants}
            className="space-y-8"
          >
            {/* Address Card */}
            <motion.div
              variants={itemVariants}
              whileHover={{ y: -5 }}
              className="p-8 bg-bbq-charcoal border border-gray-700 rounded-xl hover:border-gray-600 transition-all"
            >
              <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                <span className="text-2xl">📍</span>
                The Ranch
              </h3>

              <div className="space-y-4">
                <div>
                  <p className="text-gray-400 text-sm uppercase tracking-wider mb-1">
                    Address
                  </p>
                  <p className="text-white font-semibold text-lg">
                    {address.street}
                  </p>
                  <p className="text-white font-semibold text-lg">
                    {address.city}
                  </p>
                </div>

                <div className="border-t border-gray-700 pt-4">
                  <p className="text-gray-400 text-sm uppercase tracking-wider mb-1">
                    Contact
                  </p>
                  <div className="space-y-2">
                    <a
                      href={`tel:${address.phone}`}
                      className="block text-ember font-semibold hover:text-ember-light transition"
                    >
                      {address.phone}
                    </a>
                    <a
                      href={`mailto:${address.email}`}
                      className="block text-matcha font-semibold hover:text-matcha-light transition"
                    >
                      {address.email}
                    </a>
                  </div>
                </div>

                <div className="border-t border-gray-700 pt-4">
                  <p className="text-gray-400 text-sm uppercase tracking-wider mb-3">
                    Get Directions
                  </p>
                  <div className="flex gap-3">
                    <motion.a
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      href="https://maps.google.com/?q=3222+Co+Rd+168,+McKinney,+TX+75071"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-2 bg-ember text-white rounded-lg font-semibold hover:shadow-lg hover:shadow-ember/50 transition-all text-sm"
                    >
                      Google Maps
                    </motion.a>
                    <motion.a
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      href="https://maps.apple.com/?q=3222+Co+Rd+168,+McKinney,+TX+75071"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-2 border-2 border-matcha text-matcha rounded-lg font-semibold hover:bg-matcha/10 transition-all text-sm"
                    >
                      Apple Maps
                    </motion.a>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Hours Card */}
            <motion.div
              variants={itemVariants}
              whileHover={{ y: -5 }}
              className="p-8 bg-bbq-charcoal border border-gray-700 rounded-xl hover:border-gray-600 transition-all"
            >
              <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                <span className="text-2xl">🕐</span>
                Hours of Operation
              </h3>

              <div className="space-y-4">
                {hours.map((hour, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.1 }}
                    className="flex justify-between items-center pb-4 border-b border-gray-700 last:border-0 last:pb-0"
                  >
                    <span className="text-white font-semibold">
                      {hour.day}
                    </span>
                    <span
                      className={`text-sm font-medium ${
                        hour.times === 'Closed'
                          ? 'text-gray-500'
                          : 'text-matcha'
                      }`}
                    >
                      {hour.times}
                    </span>
                  </motion.div>
                ))}
              </div>

              <motion.div
                className="mt-6 p-4 bg-ember/10 border border-ember/30 rounded-lg"
                animate={{ opacity: [0.8, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <p className="text-sm text-gray-300">
                  <span className="text-ember font-semibold">⚡ Pro Tip:</span> Walk-ins welcome
                  on a first-come, first-served basis. No
                  reservations needed for regular dining!
                </p>
              </motion.div>
            </motion.div>
          </motion.div>

          {/* Right Column - Map Container */}
          <motion.div
            variants={itemVariants}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden bg-gradient-to-br from-bbq-charcoal to-espresso border border-gray-700 h-96 md:h-full min-h-96 md:min-h-[550px]">
              {/* Map placeholder with decorative elements */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center z-10">
                  <motion.div
                    animate={{
                      scale: [1, 1.1, 1],
                      opacity: [0.8, 1, 0.8],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                    }}
                    className="text-6xl mb-4"
                  >
                    📍
                  </motion.div>
                  <p className="text-white font-bold text-lg mb-2">
                    Hoshi Ranch
                  </p>
                  <p className="text-gray-400 text-sm">
                    McKinney, Texas
                  </p>
                </div>

                {/* Animated grid background */}
                <svg
                  className="absolute inset-0 w-full h-full opacity-10"
                  width="100%"
                  height="100%"
                >
                  <defs>
                    <pattern
                      id="grid"
                      width="40"
                      height="40"
                      patternUnits="userSpaceOnUse"
                    >
                      <path
                        d="M 40 0 L 0 0 0 40"
                        fill="none"
                        stroke="#FF5722"
                        strokeWidth="0.5"
                      />
                    </pattern>
                  </defs>
                  <rect width="100%" height="100%" fill="url(#grid)" />
                </svg>
              </div>

              {/* Animated corner accents */}
              <motion.div
                className="absolute top-0 left-0 w-12 h-12 border-t-2 border-l-2 border-ember"
                animate={{ opacity: [0.3, 0.8, 0.3] }}
                transition={{ duration: 3, repeat: Infinity }}
              />
              <motion.div
                className="absolute top-0 right-0 w-12 h-12 border-t-2 border-r-2 border-matcha"
                animate={{ opacity: [0.3, 0.8, 0.3] }}
                transition={{ duration: 3, repeat: Infinity, delay: 0.5 }}
              />
              <motion.div
                className="absolute bottom-0 left-0 w-12 h-12 border-b-2 border-l-2 border-matcha"
                animate={{ opacity: [0.3, 0.8, 0.3] }}
                transition={{ duration: 3, repeat: Infinity, delay: 1 }}
              />
              <motion.div
                className="absolute bottom-0 right-0 w-12 h-12 border-b-2 border-r-2 border-ember"
                animate={{ opacity: [0.3, 0.8, 0.3] }}
                transition={{ duration: 3, repeat: Infinity, delay: 1.5 }}
              />

              {/* Call-to-action overlay */}
              <motion.div
                className="absolute inset-0 flex items-end justify-center p-6 bg-gradient-to-t from-bbq-smoke/80 to-transparent"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
              >
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() =>
                    window.open(
                      'https://maps.google.com/?q=3222+Co+Rd+168,+McKinney,+TX+75071',
                      '_blank'
                    )
                  }
                  className="px-6 py-3 bg-ember text-white font-semibold rounded-lg hover:shadow-lg hover:shadow-ember/50 transition-all"
                >
                  Open in Maps
                </motion.button>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
};

export default HoursAndLocation;

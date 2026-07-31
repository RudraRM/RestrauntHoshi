'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

interface Feature {
  icon: string;
  title: string;
  description: string;
  color: string;
}

const ChefStory = () => {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.2,
  });

  const features: Feature[] = [
    {
      icon: '🔥',
      title: 'Texas BBQ Legacy',
      description:
        'Authentic slow-smoked meats using traditional Texas techniques and locally-sourced premium cuts.',
      color: 'from-ember to-terracotta',
    },
    {
      icon: '☕',
      title: 'On-Site Roastery',
      description:
        'Single-origin specialty coffee roasted fresh daily in our state-of-the-art roastery facility.',
      color: 'from-espresso to-clay',
    },
    {
      icon: '🌸',
      title: 'Japanese Tradition',
      description:
        'Authentic Japanese cuisine, ceremonial matcha, and imported artisanal products from Japan.',
      color: 'from-matcha to-matcha-light',
    },
    {
      icon: '🎵',
      title: 'Weekend Live Music',
      description:
        'Enjoy curated live performances on our open-air ranch patio every Saturday & Sunday.',
      color: 'from-terracotta to-ember',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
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
      ref={ref}
      className="py-20 md:py-32 px-4 bg-gradient-to-b from-bbq-smoke to-bbq-charcoal"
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
            Our Story
          </p>
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white">
            A Fusion of Cultures
          </h2>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto leading-relaxed">
            Hoshi Ranch merges the rugged heritage of Texas barbecue with the
            refined elegance of Japanese hospitality. Set on an expansive ranch
            with open-air seating, fire-grilled perfection, and genuine
            craftsmanship in every dish and cup.
          </p>
        </motion.div>

        {/* Features Grid */}
        <motion.div
          className="grid md:grid-cols-2 gap-8 mb-16"
          variants={containerVariants}
        >
          {features.map((feature, idx) => (
            <motion.div
              key={idx}
              variants={itemVariants}
              whileHover={{ y: -5 }}
              className="group relative"
            >
              <div className="absolute inset-0 bg-gradient-to-r opacity-0 group-hover:opacity-100 blur-2xl -z-10 transition-opacity duration-500 rounded-xl"
                style={{
                  backgroundImage: `linear-gradient(to right, var(--color-start), var(--color-end))`,
                  '--color-start': feature.color.split(' ')[1],
                  '--color-end': feature.color.split(' ')[3],
                } as React.CSSProperties}
              />

              <div className="p-8 bg-bbq-charcoal border border-gray-700 rounded-xl hover:border-gray-600 transition-all">
                <div className="text-5xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-bold text-white mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-300 leading-relaxed">
                  {feature.description}
                </p>

                {/* Accent bar */}
                <motion.div
                  className={`h-1 bg-gradient-to-r ${feature.color} rounded-full mt-4 w-0 group-hover:w-full`}
                  transition={{ duration: 0.5 }}
                />
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Highlight Box - Experience Section */}
        <motion.div
          variants={itemVariants}
          className="relative rounded-2xl overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-ember/20 via-transparent to-matcha/20 rounded-2xl" />

          <div className="relative p-12 md:p-16 bg-gradient-to-br from-bbq-charcoal/80 to-espresso/80 border border-gray-700 rounded-2xl backdrop-blur-sm">
            <div className="grid md:grid-cols-3 gap-8">
              <motion.div variants={itemVariants} className="text-center">
                <div className="text-4xl font-bold text-ember mb-2">🐕</div>
                <h4 className="font-semibold text-white mb-2">
                  Dog-Friendly Patio
                </h4>
                <p className="text-gray-400 text-sm">
                  Bring your furry friends to enjoy the outdoor ranch experience
                  with you.
                </p>
              </motion.div>

              <motion.div variants={itemVariants} className="text-center">
                <div className="text-4xl font-bold text-matcha mb-2">🔥</div>
                <h4 className="font-semibold text-white mb-2">
                  Outdoor Fireplace
                </h4>
                <p className="text-gray-400 text-sm">
                  Gather around our signature wood-burning fireplace for warmth
                  and ambiance.
                </p>
              </motion.div>

              <motion.div variants={itemVariants} className="text-center">
                <div className="text-4xl font-bold text-terracotta mb-2">
                  🎯
                </div>
                <h4 className="font-semibold text-white mb-2">
                  Counter Service
                </h4>
                <p className="text-gray-400 text-sm">
                  Walk up, order, and enjoy your meal fresh in minutes. No
                  reservations needed!
                </p>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default ChefStory;

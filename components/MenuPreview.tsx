'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { useInView } from 'react-intersection-observer';

interface MenuItem {
  name: string;
  description: string;
}

interface MenuTab {
  id: string;
  label: string;
  icon: string;
  items: MenuItem[];
  color: string;
}

const MenuPreview = () => {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.2,
  });

  const [activeTab, setActiveTab] = useState<string>('bbq');

  const menuTabs: MenuTab[] = [
    {
      id: 'bbq',
      label: 'Texas Barbecue',
      icon: '🔥',
      color: 'from-ember to-terracotta',
      items: [
        {
          name: 'Slow-Smoked Beef Brisket',
          description:
            'Prime Texas beef rubbed with house spices, slow-cooked for 16 hours until melt-in-your-mouth tender.',
        },
        {
          name: 'Flavor-Packed Pork Ribs',
          description:
            'St. Louis-cut ribs slathered in a balanced sweet-and-smoky glaze, pulling cleanly off the bone.',
        },
        {
          name: 'Weekend Grilling Steaks',
          description:
            'Fresh, hand-cut premium steaks seared over open-air fires, available exclusively for Saturday dinner service.',
        },
        {
          name: 'Hot Pastrami Sandwich',
          description:
            'House-cured pastrami piled high on toasted bread with a subtle blend of Japanese spices.',
        },
        {
          name: 'Brisket Tacos',
          description:
            'Smoky chopped brisket tucked into warm tortillas, topped with fresh onions, cilantro, and house salsa.',
        },
      ],
    },
    {
      id: 'coffee',
      label: 'CoffeeHouse & Roastery',
      icon: '☕',
      color: 'from-espresso to-clay',
      items: [
        {
          name: 'Freshly Roasted Specialty Coffee',
          description:
            'Single-origin beans roasted directly on-site at the ranch, boasting bold notes and smooth finishes.',
        },
        {
          name: 'Handcrafted Espresso Latte',
          description:
            'Rich, freshly pulled espresso combined with silky steamed milk and subtle artisanal flavorings.',
        },
        {
          name: 'Imported Matcha Tea',
          description:
            'Authentic, high-grade Japanese ceremonial matcha whisked smoothly for an earth-rich profile.',
        },
        {
          name: 'Authentic Japanese Snacks',
          description:
            'A curated retail marketplace selection including freshly made Onigiri (rice balls) and savory Takoyaki (octopus bites).',
        },
      ],
    },
    {
      id: 'craft',
      label: 'Craft Drinks & Small Plates',
      icon: '🍶',
      color: 'from-matcha to-matcha-light',
      items: [
        {
          name: 'Smoked Bourbon Cocktail',
          description:
            'An onsite-bar signature blending premium bourbon with real woodsmoke infusions.',
        },
        {
          name: 'House Sake & Fine Wines',
          description:
            'A premium cross-cultural drink list featuring crisp local Texas wines and chilled artisanal Japanese sakes.',
        },
        {
          name: 'Vegetarian Small Plates',
          description:
            'Seasoned, meat-free bites and grilled vegetables tailored perfectly for lighter snacking.',
        },
      ],
    },
  ];

  const activeTabData = menuTabs.find((tab) => tab.id === activeTab);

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
      id="menu"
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
          <p className="text-matcha text-sm font-semibold tracking-widest uppercase mb-3">
            Menu
          </p>
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white">
            Curated Culinary Experience
          </h2>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto leading-relaxed">
            From smoky Texas barbecue to artisan Japanese coffee, every item is
            crafted with precision and passion.
          </p>
        </motion.div>

        {/* Tab Navigation */}
        <motion.div
          variants={itemVariants}
          className="flex flex-wrap gap-4 justify-center mb-12"
        >
          {menuTabs.map((tab) => (
            <motion.button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
              className={`relative px-6 py-3 font-semibold rounded-lg transition-all flex items-center gap-2 ${
                activeTab === tab.id
                  ? `bg-gradient-to-r ${tab.color} text-white shadow-lg shadow-ember/50`
                  : 'bg-bbq-charcoal text-gray-300 border border-gray-700 hover:border-gray-600'
              }`}
            >
              <span>{tab.icon}</span>
              <span>{tab.label}</span>

              {activeTab === tab.id && (
                <motion.div
                  layoutId="activeTab"
                  className="absolute inset-0 rounded-lg"
                  initial={false}
                  transition={{
                    type: 'spring',
                    stiffness: 90,
                    damping: 14,
                  }}
                />
              )}
            </motion.button>
          ))}
        </motion.div>

        {/* Menu Items Display */}
        <AnimatePresence mode="wait">
          {activeTabData && (
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{
                duration: 0.4,
                ease: 'easeOut',
              }}
              className="space-y-4"
            >
              {activeTabData.items.map((item, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{
                    duration: 0.4,
                    delay: idx * 0.08,
                  }}
                  whileHover={{ x: 8 }}
                  className="group p-6 bg-bbq-charcoal border border-gray-700 rounded-lg hover:border-gray-600 transition-all cursor-pointer"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <h3 className="text-lg font-bold text-white mb-2 group-hover:text-ember transition-colors">
                        {item.name}
                      </h3>
                      <p className="text-gray-400 text-sm leading-relaxed">
                        {item.description}
                      </p>
                    </div>

                    {/* Animated icon */}
                    <motion.div
                      className={`text-2xl flex-shrink-0`}
                      animate={{ rotate: [0, 5, -5, 0] }}
                      transition={{
                        duration: 3,
                        repeat: Infinity,
                        repeatType: 'reverse',
                      }}
                    >
                      {activeTabData.icon}
                    </motion.div>
                  </div>

                  {/* Accent bar */}
                  <motion.div
                    className={`h-0.5 bg-gradient-to-r ${activeTabData.color} rounded-full mt-4 w-0 group-hover:w-full`}
                    transition={{ duration: 0.5 }}
                  />
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Call-to-action */}
        <motion.div
          variants={itemVariants}
          className="mt-16 text-center"
        >
          <p className="text-gray-400 mb-4">
            This is a preview of our curated selection
          </p>
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
            className="px-8 py-3 bg-ember text-white font-semibold rounded-lg hover:shadow-lg hover:shadow-ember/50 transition-all"
          >
            View Full Menu
          </motion.button>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default MenuPreview;

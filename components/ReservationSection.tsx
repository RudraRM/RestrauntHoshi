'use client';

import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { useState } from 'react';
import { useInView } from 'react-intersection-observer';

interface FormData {
  fullName: string;
  email: string;
  eventDate: string;
  guestCount: string;
  eventGoals: string;
}

const ReservationSection = () => {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.2,
  });

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<FormData>({
    mode: 'onBlur',
  });

  const [submitted, setSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const onSubmit = async (data: FormData) => {
    setIsLoading(true);
    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1500));
    console.log('Form submitted:', data);
    setSubmitted(true);
    reset();
    setIsLoading(false);

    // Reset success message after 3 seconds
    setTimeout(() => setSubmitted(false), 3000);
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
      ref={ref}
      className="py-20 md:py-32 px-4 bg-gradient-to-b from-bbq-smoke to-bbq-charcoal"
    >
      <motion.div
        className="container mx-auto max-w-4xl"
        variants={containerVariants}
        initial="hidden"
        animate={inView ? 'visible' : 'hidden'}
      >
        {/* Header */}
        <motion.div variants={itemVariants} className="text-center mb-12">
          <p className="text-terracotta text-sm font-semibold tracking-widest uppercase mb-3">
            Private Events
          </p>
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white">
            Celebration & Catering
          </h2>
        </motion.div>

        {/* Disclaimer Box */}
        <motion.div
          variants={itemVariants}
          className="mb-12 p-8 bg-gradient-to-r from-matcha/10 to-matcha/5 border border-matcha/30 rounded-lg"
        >
          <div className="flex gap-4 items-start">
            <span className="text-2xl flex-shrink-0">📝</span>
            <div>
              <h3 className="text-lg font-bold text-white mb-2">
                No Daily Table Reservations
              </h3>
              <p className="text-gray-300">
                We operate on a <span className="font-semibold">first-come,
                  counter-service basis</span> for walk-ins. All seating is available
                on a first-come, first-served basis. We welcome drop-ins and
                families throughout our operating hours!
              </p>
            </div>
          </div>
        </motion.div>

        {/* Form Section */}
        <motion.div
          variants={itemVariants}
          className="bg-bbq-charcoal border border-gray-700 rounded-xl p-8 md:p-12"
        >
          <h3 className="text-2xl font-bold text-white mb-2 mb-6">
            Private Events & Group Bookings
          </h3>
          <p className="text-gray-400 mb-8">
            Planning a special celebration? Our ranch provides the perfect
            backdrop for corporate events, private dinners, and group gatherings.
            Let us handle the catering while you enjoy your guests.
          </p>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            {/* Two-column layout for name and email */}
            <div className="grid md:grid-cols-2 gap-6">
              <motion.div
                variants={itemVariants}
                className="flex flex-col"
              >
                <label className="text-sm font-semibold text-gray-300 mb-2">
                  Full Name *
                </label>
                <input
                  type="text"
                  placeholder="Your name"
                  {...register('fullName', {
                    required: 'Name is required',
                    minLength: {
                      value: 2,
                      message: 'Name must be at least 2 characters',
                    },
                  })}
                  className={`px-4 py-3 bg-bbq-smoke border rounded-lg text-white placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-ember focus:border-transparent transition ${
                    errors.fullName ? 'border-red-500' : 'border-gray-700'
                  }`}
                />
                {errors.fullName && (
                  <p className="text-red-500 text-sm mt-2">
                    {errors.fullName.message}
                  </p>
                )}
              </motion.div>

              <motion.div
                variants={itemVariants}
                className="flex flex-col"
              >
                <label className="text-sm font-semibold text-gray-300 mb-2">
                  Email Address *
                </label>
                <input
                  type="email"
                  placeholder="your@email.com"
                  {...register('email', {
                    required: 'Email is required',
                    pattern: {
                      value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                      message: 'Invalid email address',
                    },
                  })}
                  className={`px-4 py-3 bg-bbq-smoke border rounded-lg text-white placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-ember focus:border-transparent transition ${
                    errors.email ? 'border-red-500' : 'border-gray-700'
                  }`}
                />
                {errors.email && (
                  <p className="text-red-500 text-sm mt-2">
                    {errors.email.message}
                  </p>
                )}
              </motion.div>
            </div>

            {/* Date and Guest Count */}
            <div className="grid md:grid-cols-2 gap-6">
              <motion.div
                variants={itemVariants}
                className="flex flex-col"
              >
                <label className="text-sm font-semibold text-gray-300 mb-2">
                  Preferred Event Date *
                </label>
                <input
                  type="date"
                  {...register('eventDate', {
                    required: 'Event date is required',
                  })}
                  className={`px-4 py-3 bg-bbq-smoke border rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-ember focus:border-transparent transition ${
                    errors.eventDate ? 'border-red-500' : 'border-gray-700'
                  }`}
                />
                {errors.eventDate && (
                  <p className="text-red-500 text-sm mt-2">
                    {errors.eventDate.message}
                  </p>
                )}
              </motion.div>

              <motion.div
                variants={itemVariants}
                className="flex flex-col"
              >
                <label className="text-sm font-semibold text-gray-300 mb-2">
                  Number of Guests *
                </label>
                <select
                  {...register('guestCount', {
                    required: 'Guest count is required',
                  })}
                  className={`px-4 py-3 bg-bbq-smoke border rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-ember focus:border-transparent transition ${
                    errors.guestCount ? 'border-red-500' : 'border-gray-700'
                  }`}
                >
                  <option value="">Select guest count</option>
                  <option value="10-25">10 - 25 guests</option>
                  <option value="25-50">25 - 50 guests</option>
                  <option value="50-100">50 - 100 guests</option>
                  <option value="100+">100+ guests</option>
                </select>
                {errors.guestCount && (
                  <p className="text-red-500 text-sm mt-2">
                    {errors.guestCount.message}
                  </p>
                )}
              </motion.div>
            </div>

            {/* Event Goals */}
            <motion.div
              variants={itemVariants}
              className="flex flex-col"
            >
              <label className="text-sm font-semibold text-gray-300 mb-2">
                Event Goals & Details *
              </label>
              <textarea
                placeholder="Tell us about your event, special requests, dietary needs, or any other details..."
                rows={5}
                {...register('eventGoals', {
                  required: 'Please tell us about your event',
                  minLength: {
                    value: 10,
                    message: 'Please provide at least 10 characters',
                  },
                })}
                className={`px-4 py-3 bg-bbq-smoke border rounded-lg text-white placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-ember focus:border-transparent transition resize-none ${
                  errors.eventGoals ? 'border-red-500' : 'border-gray-700'
                }`}
              />
              {errors.eventGoals && (
                <p className="text-red-500 text-sm mt-2">
                  {errors.eventGoals.message}
                </p>
              )}
            </motion.div>

            {/* Submit Button */}
            <motion.div
              variants={itemVariants}
              className="flex gap-4 pt-4"
            >
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                disabled={isLoading}
                className="flex-1 px-8 py-3 bg-gradient-ember text-white font-semibold rounded-lg hover:shadow-lg hover:shadow-ember/50 transition-all disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {isLoading ? (
                  <motion.span
                    animate={{ opacity: [0.6, 1] }}
                    transition={{ duration: 1, repeat: Infinity }}
                  >
                    Submitting...
                  </motion.span>
                ) : (
                  'Submit Event Request'
                )}
              </motion.button>
            </motion.div>
          </form>

          {/* Success Message */}
          {submitted && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="mt-6 p-4 bg-matcha/20 border border-matcha/50 rounded-lg text-matcha font-semibold text-center"
            >
              ✓ Thank you! We'll be in touch within 24 hours to confirm your event.
            </motion.div>
          )}
        </motion.div>
      </motion.div>
    </section>
  );
};

export default ReservationSection;

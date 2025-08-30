import { motion } from "framer-motion";
import React from "react";
// Define animation variants
const formVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      when: "beforeChildren",
      staggerChildren: 0.15,
      delayChildren: 0.2
    }
  }
};

const formItemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: "spring", stiffness: 120 }
  }
};

const ContactForm = () => {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      variants={formVariants}
      className="flex flex-col items-center gap-1 px-4 py-5 sm:px-12 sm:py-24 md:px-24 md:py-10 lg:px-32 lg:py-10 xl:px-4 xl:py-10 2xl:px-10 2xl:py-5"
    >
      {/* Animated Heading */}
      <motion.h2
        variants={formItemVariants}
        className="text-3xl md:text-4xl font-semibold text-[#b99595] text-center tracking-wide mb-6 font-['Cinzel']"
      >
        LET’S GET IN TOUCH
      </motion.h2>

      {/* Form Container */}
      <motion.form
        variants={formVariants}
        className="flex flex-col items-center gap-6 w-full max-w-2xl font-['Poppins']"
      >
        {/* Name Inputs Group */}
        <motion.div
          variants={formVariants}
          className="flex flex-col sm:flex-row gap-4 w-full"
        >
          <motion.input
            variants={formItemVariants}
            type="text"
            placeholder="First name..."
            className="flex-1 px-6 py-3 rounded-full border border-gray-400 focus:outline-none focus:border-[#b99595] text-gray-700 placeholder:text-gray-400 transition"
          />
          <motion.input
            variants={formItemVariants}
            type="text"
            placeholder="Last name..."
            className="flex-1 px-6 py-3 rounded-full border border-gray-400 focus:outline-none focus:border-[#b99595] text-gray-700 placeholder:text-gray-400 transition"
          />
        </motion.div>

        {/* Email Input */}
        <motion.input
          variants={formItemVariants}
          type="email"
          placeholder="Email address..."
          className="w-full px-6 py-3 rounded-full border border-gray-400 focus:outline-none focus:border-[#b99595] text-gray-700 placeholder:text-gray-400 transition"
        />

        {/* Phone Input */}
        <motion.input
          variants={formItemVariants}
          type="tel"
          placeholder="Mobile number"
          className="w-full px-6 py-3 rounded-full border border-gray-400 focus:outline-none focus:border-[#b99595] text-gray-700 placeholder:text-gray-400 transition"
        />

        {/* Message Textarea */}
        <motion.textarea
          variants={formItemVariants}
          rows={4}
          placeholder="Your message..."
          className="w-full px-6 py-3 rounded-2xl border border-gray-400 focus:outline-none focus:border-[#b99595] text-gray-700 placeholder:text-gray-400 transition resize-none"
        />

        {/* Submit Button */}
        <motion.button
          variants={formItemVariants}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          type="submit"
          className="w-full py-3 rounded-full bg-[#6d8577] text-white font-semibold tracking-wide text-lg hover:bg-[#CDA7A6] transition"
        >
          SUBMIT
        </motion.button>
      </motion.form>
    </motion.div>
  );
};

export default ContactForm;
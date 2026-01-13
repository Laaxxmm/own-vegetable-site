"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform, useInView, AnimatePresence } from "framer-motion";
import {
  BookOpen,
  Sprout,
  CircleHelp,
  Lightbulb,
  FAQ,
  ArrowRight,
  Leaf,
  WateringCan,
  Sun,
  Bug,
  WarningTriangle,
  CheckCircle,
  Clock,
  Plant,
  LayoutGrid,
  ArrowUp,
  CircleArrowLeft,
  Search,
} from "lucide-react";

// =================================================================================================
// FLOATING SHAPE COMPONENT
// =================================================================================================
const FloatingShape = () => {
  const size = Math.random() * 50 + 30;
  const x = Math.random() * 100;
  const y = Math.random() * 100;
  const rotate = Math.random() * 360;
  const duration = Math.random() * 5 + 5;

  return (
    <motion.div
      className="absolute rounded-full bg-secondary opacity-20 blur-lg"
      style={{
        width: size,
        height: size,
        left: `${x}vw`,
        top: `${y}vh`,
        rotate: rotate,
      }}
      animate={{
        y: ["0vh", "10vh", "0vh"],
        x: ["0vw", "5vw", "0vw"],
        rotate: [rotate, rotate + 360, rotate],
      }}
      transition={{
        duration: duration,
        repeat: Infinity,
        repeatType: "mirror",
        ease: "easeInOut",
      }}
    />
  );
};

// =================================================================================================
// GETTING STARTED SECTION COMPONENT
// =================================================================================================
const GettingStartedSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const variants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } },
  };

  return (
    <section ref={ref} className="py-24 md:py-32 bg-muted rounded-2xl shadow-2xl shadow-black/10 relative overflow-hidden">
      <FloatingShape />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
        <motion.h2
          className="text-white text-[clamp(2rem,5vw,3.5rem)] font-lexend font-bold mb-8"
          variants={variants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          Getting Started with Your Garden
        </motion.h2>
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
          variants={variants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          <div className="flex items-start space-x-4">
            <BookOpen className="text-primary h-6 w-6" />
            <div>
              <h3 className="text-white text-[clamp(1.5rem,3vw,2rem)] font-lexend font-semibold mb-2">
                The Basics
              </h3>
              <p className="text-white/80 font-inter text-[clamp(1rem,2vw,1.25rem)]">
                Learn the fundamental steps for starting your own vegetable garden.
              </p>
            </div>
          </div>
          <div className="flex items-start space-x-4">
            <Sprout className="text-primary h-6 w-6" />
            <div>
              <h3 className="text-white text-[clamp(1.5rem,3vw,2rem)] font-lexend font-semibold mb-2">
                Choosing Your Vegetables
              </h3>
              <p className="text-white/80 font-inter text-[clamp(1rem,2vw,1.25rem)]">
                Discover which vegetables are best suited for your climate and space.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

// =================================================================================================
// VEGETABLE GUIDES SECTION COMPONENT
// =================================================================================================
const VegetableGuidesSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const variants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut", staggerChildren: 0.15 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } },
  };

  const vegetableData = [
    {
      name: "Tomatoes",
      icon: <Plant className="text-primary h-6 w-6" />,
      description: "A guide to growing juicy and delicious tomatoes.",
    },
    {
      name: "Lettuce",
      icon: <Leaf className="text-primary h-6 w-6" />,
      description: "Learn how to grow fresh and crisp lettuce in your garden.",
    },
    {
      name: "Carrots",
      icon: <Sprout className="text-primary h-6 w-6" />,
      description: "Tips for growing sweet and crunchy carrots.",
    },
    {
      name: "Peppers",
      icon: <Sun className="text-primary h-6 w-6" />,
      description: "Everything you need to know about growing peppers.",
    },
  ];

  return (
    <section ref={ref} className="py-24 md:py-32 bg-muted rounded-2xl shadow-2xl shadow-black/10 relative overflow-hidden">
      <FloatingShape />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
        <motion.h2
          className="text-white text-[clamp(2rem,5vw,3.5rem)] font-lexend font-bold mb-8"
          variants={variants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          Vegetable Growing Guides
        </motion.h2>
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
          variants={variants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {vegetableData.map((vegetable, index) => (
            <motion.div
              key={index}
              className="flex items-start space-x-4"
              variants={itemVariants}
            >
              {vegetable.icon}
              <div>
                <h3 className="text-white text-[clamp(1.5rem,3vw,2rem)] font-lexend font-semibold mb-2">
                  {vegetable.name}
                </h3>
                <p className="text-white/80 font-inter text-[clamp(1rem,2vw,1.25rem)]">
                  {vegetable.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

// =================================================================================================
// TROUBLESHOOTING SECTION COMPONENT
// =================================================================================================
const TroubleshootingSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const variants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut", staggerChildren: 0.15 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } },
  };

  const problemData = [
    {
      title: "Pest Control",
      icon: <Bug className="text-primary h-6 w-6" />,
      description: "Learn how to deal with common garden pests.",
    },
    {
      title: "Watering Issues",
      icon: <WateringCan className="text-primary h-6 w-6" />,
      description: "Tips for proper watering to avoid over or under watering.",
    },
    {
      title: "Plant Diseases",
      icon: <WarningTriangle className="text-primary h-6 w-6" />,
      description: "Identify and treat common plant diseases.",
    },
  ];

  return (
    <section ref={ref} className="py-24 md:py-32 bg-muted rounded-2xl shadow-2xl shadow-black/10 relative overflow-hidden">
      <FloatingShape />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
        <motion.h2
          className="text-white text-[clamp(2rem,5vw,3.5rem)] font-lexend font-bold mb-8"
          variants={variants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          Troubleshooting Common Issues
        </motion.h2>
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
          variants={variants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {problemData.map((problem, index) => (
            <motion.div
              key={index}
              className="flex items-start space-x-4"
              variants={itemVariants}
            >
              {problem.icon}
              <div>
                <h3 className="text-white text-[clamp(1.5rem,3vw,2rem)] font-lexend font-semibold mb-2">
                  {problem.title}
                </h3>
                <p className="text-white/80 font-inter text-[clamp(1rem,2vw,1.25rem)]">
                  {problem.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

// =================================================================================================
// EXPERT TIPS SECTION COMPONENT
// =================================================================================================
const ExpertTipsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const variants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut", staggerChildren: 0.15 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } },
  };

  return (
    <section ref={ref} className="py-24 md:py-32 bg-muted rounded-2xl shadow-2xl shadow-black/10 relative overflow-hidden">
      <FloatingShape />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
        <motion.h2
          className="text-white text-[clamp(2rem,5vw,3.5rem)] font-lexend font-bold mb-8"
          variants={variants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          Expert Tips for a Thriving Garden
        </motion.h2>
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
          variants={variants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          <motion.div className="flex items-start space-x-4" variants={itemVariants}>
            <Lightbulb className="text-primary h-6 w-6" />
            <div>
              <h3 className="text-white text-[clamp(1.5rem,3vw,2rem)] font-lexend font-semibold mb-2">
                Soil Health
              </h3>
              <p className="text-white/80 font-inter text-[clamp(1rem,2vw,1.25rem)]">
                Maintain healthy soil for optimal plant growth.
              </p>
            </div>
          </motion.div>
          <motion.div className="flex items-start space-x-4" variants={itemVariants}>
            <Clock className="text-primary h-6 w-6" />
            <div>
              <h3 className="text-white text-[clamp(1.5rem,3vw,2rem)] font-lexend font-semibold mb-2">
                Seasonal Planting
              </h3>
              <p className="text-white/80 font-inter text-[clamp(1rem,2vw,1.25rem)]">
                Plant the right vegetables at the right time of year.
              </p>
            </div>
          </motion.div>
          <motion.div className="flex items-start space-x-4" variants={itemVariants}>
            <CheckCircle className="text-primary h-6 w-6" />
            <div>
              <h3 className="text-white text-[clamp(1.5rem,3vw,2rem)] font-lexend font-semibold mb-2">
                Organic Practices
              </h3>
              <p className="text-white/80 font-inter text-[clamp(1rem,2vw,1.25rem)]">
                Use organic methods to keep your garden healthy and productive.
              </p>
            </div>
          </motion.div>
          <motion.div className="flex items-start space-x-4" variants={itemVariants}>
            <LayoutGrid className="text-primary h-6 w-6" />
            <div>
              <h3 className="text-white text-[clamp(1.5rem,3vw,2rem)] font-lexend font-semibold mb-2">
                Companion Planting
              </h3>
              <p className="text-white/80 font-inter text-[clamp(1rem,2vw,1.25rem)]">
                Maximize your garden space by planting compatible vegetables together.
              </p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

// =================================================================================================
// FAQ SECTION COMPONENT
// =================================================================================================
const FAQSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const variants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut", staggerChildren: 0.15 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } },
  };

  const faqData = [
    {
      question: "How often should I water my vegetables?",
      answer: "Watering frequency depends on the type of vegetable and the weather conditions. Check the soil moisture regularly and water when the top inch feels dry.",
    },
    {
      question: "What type of soil is best for vegetable gardening?",
      answer: "A well-draining, nutrient-rich soil is ideal. Amend your soil with compost and other organic matter to improve its quality.",
    },
    {
      question: "How can I protect my vegetables from pests?",
      answer: "Use organic pest control methods such as introducing beneficial insects, using insecticidal soap, and hand-picking pests.",
    },
  ];

  return (
    <section ref={ref} className="py-24 md:py-32 bg-muted rounded-2xl shadow-2xl shadow-black/10 relative overflow-hidden">
      <FloatingShape />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
        <motion.h2
          className="text-white text-[clamp(2rem,5vw,3.5rem)] font-lexend font-bold mb-8"
          variants={variants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          Frequently Asked Questions
        </motion.h2>
        <motion.div
          className="grid grid-cols-1 gap-8"
          variants={variants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {faqData.map((faq, index) => (
            <motion.div key={index} className="border-b border-border pb-4" variants={itemVariants}>
              <div className="flex items-start space-x-4">
                <CircleHelp className="text-primary h-6 w-6" />
                <div>
                  <h3 className="text-white text-[clamp(1.5rem,3vw,2rem)] font-lexend font-semibold mb-2">
                    {faq.question}
                  </h3>
                  <p className="text-white/80 font-inter text-[clamp(1rem,2vw,1.25rem)]">
                    {faq.answer}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

// =================================================================================================
// HERO SECTION COMPONENT
// =================================================================================================
const HeroSection = () => {
  return (
    <section className="relative h-[calc(100vh-80px)] flex items-center justify-center bg-muted rounded-2xl shadow-2xl shadow-black/10 overflow-hidden">
      <div className="absolute inset-0 bg-[linear-gradient(rgba(0,255,204,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(0,255,204,0.03)_1px,transparent_1px)] bg-[length:60px_60px]" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <h1 className="text-white text-[clamp(3rem,8vw,6rem)] font-lexend font-bold leading-tight mb-4">
          Unlock Your Green Thumb
        </h1>
        <p className="text-white/80 font-inter text-[clamp(1rem,2vw,1.25rem)] mb-8">
          Learn to grow your own organic vegetables with our comprehensive guides and expert tips.
        </p>
        <Link href="#getting-started" className="inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-black bg-primary hover:bg-secondary transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary">
          Get Started <ArrowRight className="ml-2" />
        </Link>
      </div>
      <FloatingShape />
    </section>
  );
};

// =================================================================================================
// MAIN PAGE COMPONENT
// =================================================================================================
export default function Page() {
  return (
    <main className="bg-black text-white min-h-screen font-inter">
      <div className="absolute inset-0 bg-[linear-gradient(rgba(0,255,204,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(0,255,204,0.03)_1px,transparent_1px)] bg-[length:80px_80px] z-0" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <HeroSection />
        <section id="getting-started">
          <GettingStartedSection />
        </section>
        <section id="vegetable-guides">
          <VegetableGuidesSection />
        </section>
        <section id="troubleshooting">
          <TroubleshootingSection />
        </section>
        <section id="expert-tips">
          <ExpertTipsSection />
        </section>
        <section id="faq">
          <FAQSection />
        </section>
      </div>
    </main>
  );
}
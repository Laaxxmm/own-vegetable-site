"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform, useInView, AnimatePresence } from "framer-motion";
import { Sprout, Handshake, Users, Leaf, Globe, MessageSquare } from "lucide-react";

const FloatingShape = () => {
  return (
    <motion.div
      className="absolute top-1/4 left-1/4 w-32 h-32 bg-primary rounded-full blur-2xl opacity-30 z-10"
      style={{ rotate: "45deg" }}
      animate={{
        x: ["0%", "100%", "0%"],
        y: ["0%", "50%", "0%"],
        rotate: [0, 360, 0],
        scale: [1, 1.2, 1],
      }}
      transition={{
        duration: 8,
        repeat: Infinity,
        repeatType: "loop",
        ease: "easeInOut",
      }}
    />
  );
};

const CommunityInitiatives = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.8,
        delayChildren: 0.3,
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <motion.section
      ref={ref}
      className="py-24 md:py-32 bg-muted"
      variants={containerVariants}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-foreground text-[clamp(2rem,5vw,3.5rem)] font-lexend mb-12 text-center">
          Our Community Initiatives
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            {
              title: "Organic Farming Workshops",
              description: "Empowering locals with sustainable agriculture practices.",
              icon: Sprout,
            },
            {
              title: "Partnerships with Local Farmers",
              description: "Supporting local farmers and promoting fair trade.",
              icon: Handshake,
            },
            {
              title: "Community Garden Projects",
              description: "Creating green spaces and fostering community engagement.",
              icon: Users,
            },
          ].map((item, index) => (
            <motion.div
              key={index}
              className="bg-black rounded-2xl shadow-2xl shadow-black/10 p-6 h-full flex flex-col justify-between"
              variants={itemVariants}
            >
              <div>
                <item.icon className="text-primary w-8 h-8 mb-4" />
                <h3 className="text-foreground text-[clamp(1.5rem,3vw,2rem)] font-lexend mb-2">
                  {item.title}
                </h3>
                <p className="text-white/70 font-inter">{item.description}</p>
              </div>
              <Link href="#" className="mt-4 text-accent hover:text-secondary transition-colors duration-300">
                Learn More
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  );
};

const SustainabilityEfforts = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.8,
        delayChildren: 0.3,
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <motion.section
      ref={ref}
      className="py-24 md:py-32 bg-black"
      variants={containerVariants}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-foreground text-[clamp(2rem,5vw,3.5rem)] font-lexend mb-12 text-center">
          Our Sustainability Efforts
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <motion.div
            className="bg-muted rounded-2xl shadow-2xl shadow-black/10 p-6"
            variants={itemVariants}
          >
            <h3 className="text-foreground text-[clamp(1.5rem,3vw,2rem)] font-lexend mb-2">
              Reducing Our Carbon Footprint
            </h3>
            <p className="text-white/70 font-inter mb-4">
              We are committed to minimizing our environmental impact through sustainable packaging,
              energy-efficient practices, and responsible sourcing.
            </p>
            <Link href="#" className="text-accent hover:text-secondary transition-colors duration-300">
              Read More
            </Link>
          </motion.div>
          <motion.div
            className="bg-muted rounded-2xl shadow-2xl shadow-black/10 p-6"
            variants={itemVariants}
          >
            <h3 className="text-foreground text-[clamp(1.5rem,3vw,2rem)] font-lexend mb-2">
              Promoting Biodiversity
            </h3>
            <p className="text-white/70 font-inter mb-4">
              We support local biodiversity initiatives and promote organic farming practices that
              enhance soil health and protect natural ecosystems.
            </p>
            <Link href="#" className="text-accent hover:text-secondary transition-colors duration-300">
              Learn More
            </Link>
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
};

const LocalPartnerships = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.8,
        delayChildren: 0.3,
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <motion.section
      ref={ref}
      className="py-24 md:py-32 bg-muted"
      variants={containerVariants}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-foreground text-[clamp(2rem,5vw,3.5rem)] font-lexend mb-12 text-center">
          Our Local Partnerships
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              name: "Bangalore Organic Farmers Association",
              description: "Working together to promote organic agriculture in Bangalore.",
              logo: "/bofa-logo.png", // Replace with actual logo
            },
            {
              name: "Green Spaces Collective",
              description: "Supporting community gardens and urban greening initiatives.",
              logo: "/gsc-logo.png", // Replace with actual logo
            },
            {
              name: "Local Food Bank",
              description: "Donating surplus produce to help those in need.",
              logo: "/lfb-logo.png", // Replace with actual logo
            },
          ].map((partner, index) => (
            <motion.div
              key={index}
              className="bg-black rounded-2xl shadow-2xl shadow-black/10 p-6 flex flex-col items-center text-center"
              variants={itemVariants}
            >
              <Image
                src={partner.logo}
                alt={`${partner.name} Logo`}
                width={100}
                height={100}
                className="mb-4 rounded-full object-cover"
              />
              <h3 className="text-foreground text-[clamp(1.5rem,3vw,2rem)] font-lexend mb-2">
                {partner.name}
              </h3>
              <p className="text-white/70 font-inter">{partner.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  );
};

const CustomerStories = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.8,
        delayChildren: 0.3,
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <motion.section
      ref={ref}
      className="py-24 md:py-32 bg-black"
      variants={containerVariants}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-foreground text-[clamp(2rem,5vw,3.5rem)] font-lexend mb-12 text-center">
          Customer Stories
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {[
            {
              name: "Priya Sharma",
              story:
                "\"Own Vegetable has transformed my family's health. We love the fresh, organic produce!\"",
              image: "/priya.jpg", // Replace with actual image
            },
            {
              name: "Rohan Patel",
              story:
                "\"I started gardening with Own Vegetable's kits, and it's been an incredibly rewarding experience.\"",
              image: "/rohan.jpg", // Replace with actual image
            },
          ].map((customer, index) => (
            <motion.div
              key={index}
              className="bg-muted rounded-2xl shadow-2xl shadow-black/10 p-6 flex flex-col items-center text-center"
              variants={itemVariants}
            >
              <Image
                src={customer.image}
                alt={`${customer.name}`}
                width={120}
                height={120}
                className="mb-4 rounded-full object-cover"
              />
              <h3 className="text-foreground text-[clamp(1.5rem,3vw,2rem)] font-lexend mb-2">
                {customer.name}
              </h3>
              <p className="text-white/70 font-inter italic">"{customer.story}"</p>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  );
};

const EnvironmentalImpact = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.8,
        delayChildren: 0.3,
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <motion.section
      ref={ref}
      className="py-24 md:py-32 bg-muted"
      variants={containerVariants}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-foreground text-[clamp(2rem,5vw,3.5rem)] font-lexend mb-12 text-center">
          Our Environmental Impact
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            {
              title: "Reduced Pesticide Use",
              description: "Our organic practices eliminate the need for harmful pesticides.",
              icon: Leaf,
            },
            {
              title: "Water Conservation",
              description: "We employ efficient irrigation techniques to conserve water resources.",
              icon: Globe,
            },
            {
              title: "Carbon Sequestration",
              description: "Organic farming helps sequester carbon in the soil, mitigating climate change.",
              icon: MessageSquare,
            },
          ].map((impact, index) => (
            <motion.div
              key={index}
              className="bg-black rounded-2xl shadow-2xl shadow-black/10 p-6 h-full flex flex-col justify-between"
              variants={itemVariants}
            >
              <div>
                <impact.icon className="text-primary w-8 h-8 mb-4" />
                <h3 className="text-foreground text-[clamp(1.5rem,3vw,2rem)] font-lexend mb-2">
                  {impact.title}
                </h3>
                <p className="text-white/70 font-inter">{impact.description}</p>
              </div>
              <Link href="#" className="mt-4 text-accent hover:text-secondary transition-colors duration-300">
                Learn More
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  );
};

const HeroSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: false, threshold: 0.5 });

  const text = "Regional Impact in Bangalore 43";
  const words = text.split(" ");

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 1,
        delayChildren: 0.5,
        staggerChildren: 0.1,
      },
    },
  };

  const wordVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <motion.section
      ref={ref}
      className="relative py-24 md:py-32 bg-black min-h-[calc(100vh-80px)] flex items-center justify-center overflow-hidden"
      style={{
        background: `linear-gradient(to bottom, rgba(0,0,0,0.6), rgba(0,0,0,0.9)), url('/bangalore.jpg')`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <FloatingShape />
      <div className="absolute inset-0 bg-[linear-gradient(rgba(0,255,204,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(0,255,204,0.03)_1px,transparent_1px)] bg-[length:60px_60px] z-0" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <motion.h1
          className="text-foreground text-[clamp(3rem,8vw,6rem)] font-lexend font-bold mb-6 leading-tight"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {words.map((word, index) => (
            <motion.span
              key={index}
              variants={wordVariants}
              style={{ display: "inline-block", marginRight: "0.25em" }}
            >
              {word}
            </motion.span>
          ))}
        </motion.h1>
        <motion.p
          className="text-white/80 font-inter text-[clamp(1rem,2vw,1.25rem)] mb-8"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          Discover how Own Vegetable is making a positive impact on the Bangalore 43 community
          through sustainable practices and local partnerships.
        </motion.p>
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          <Link
            href="#community-initiatives"
            className="inline-block bg-accent text-black font-bold py-3 px-6 rounded-full hover:bg-secondary transition-colors duration-300"
          >
            Explore Our Initiatives
          </Link>
        </motion.div>
      </div>
    </motion.section>
  );
};

export default function Page() {
  return (
    <div className="bg-black text-foreground">
      <HeroSection />
      <CommunityInitiatives />
      <SustainabilityEfforts />
      <LocalPartnerships />
      <CustomerStories />
      <EnvironmentalImpact />
    </div>
  );
}
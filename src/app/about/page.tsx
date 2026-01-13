"use client";

import { useState, useRef, useEffect } from "react";
import { motion, useScroll, useTransform, useInView, AnimatePresence } from "framer-motion";
import { Sprout, Users, HeartHandshake, Globe, ShieldCheck } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

// Sub-component: Our Story Section
const OurStory = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <motion.section
      ref={ref}
      className="py-24 md:py-32 bg-muted rounded-2xl shadow-2xl shadow-black/10"
      variants={{
        hidden: { opacity: 0, y: 30 },
        visible: { opacity: 1, y: 0 },
      }}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      transition={{ duration: 0.8, delay: 0.2 }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl md:text-5xl font-heading text-white mb-8">Our Story</h2>
        <p className="text-lg text-white/80 leading-relaxed">
          Founded in 2024, Own Vegetable started with a simple mission: to bring the freshest, 100% organic produce directly from our farm to your table. We believe in sustainable farming practices that nourish the land and provide healthy, delicious vegetables for our community.
          Our journey began with a small plot of land and a big dream. Today, we're proud to be a leading provider of organic vegetables, committed to quality, sustainability, and community.
        </p>
      </div>
    </motion.section>
  );
};

// Sub-component: Our Team Section
const OurTeam = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const teamMembers = [
    { name: "Alice Johnson", title: "CEO", image: "/alice.jpg" },
    { name: "Bob Williams", title: "Head Farmer", image: "/bob.jpg" },
    { name: "Charlie Brown", title: "Sustainability Officer", image: "/charlie.jpg" },
  ];

  return (
    <motion.section
      ref={ref}
      className="py-24 md:py-32"
      variants={{
        hidden: { opacity: 0, y: 30 },
        visible: { opacity: 1, y: 0 },
      }}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      transition={{ duration: 0.8, delay: 0.4 }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl md:text-5xl font-heading text-white mb-8">Our Team</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {teamMembers.map((member, index) => (
            <div key={index} className="rounded-2xl shadow-2xl shadow-black/10 overflow-hidden">
              <Image
                src={member.image}
                alt={member.name}
                width={500}
                height={500}
                className="object-cover w-full h-64"
              />
              <div className="p-4 bg-muted">
                <h3 className="text-xl font-semibold text-white">{member.name}</h3>
                <p className="text-white/80">{member.title}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </motion.section>
  );
};

// Sub-component: Our Values Section
const OurValues = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const values = [
    { icon: Sprout, title: "Organic", description: "100% certified organic vegetables." },
    { icon: Users, title: "Community", description: "Supporting local farmers and communities." },
    { icon: HeartHandshake, title: "Sustainability", description: "Environmentally friendly farming practices." },
  ];

  return (
    <motion.section
      ref={ref}
      className="py-24 md:py-32 bg-muted rounded-2xl shadow-2xl shadow-black/10"
      variants={{
        hidden: { opacity: 0, y: 30 },
        visible: { opacity: 1, y: 0 },
      }}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      transition={{ duration: 0.8, delay: 0.6 }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl md:text-5xl font-heading text-white mb-8">Our Values</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {values.map((value, index) => (
            <div key={index} className="p-4">
              <value.icon className="h-12 w-12 text-primary mb-4" />
              <h3 className="text-xl font-semibold text-white">{value.title}</h3>
              <p className="text-white/80">{value.description}</p>
            </div>
          ))}
        </div>
      </div>
    </motion.section>
  );
};

// Sub-component: Sustainability Section
const Sustainability = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <motion.section
      ref={ref}
      className="py-24 md:py-32"
      variants={{
        hidden: { opacity: 0, y: 30 },
        visible: { opacity: 1, y: 0 },
      }}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      transition={{ duration: 0.8, delay: 0.8 }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl md:text-5xl font-heading text-white mb-8">Sustainability</h2>
        <p className="text-lg text-white/80 leading-relaxed">
          We are committed to sustainable farming practices that protect the environment and promote biodiversity. Our methods include crop rotation, composting, and natural pest control.
          We also minimize our carbon footprint by using renewable energy and reducing waste.
        </p>
      </div>
    </motion.section>
  );
};

// Sub-component: Certifications Section
const Certifications = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <motion.section
      ref={ref}
      className="py-24 md:py-32 bg-muted rounded-2xl shadow-2xl shadow-black/10"
      variants={{
        hidden: { opacity: 0, y: 30 },
        visible: { opacity: 1, y: 0 },
      }}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      transition={{ duration: 0.8, delay: 1.0 }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl md:text-5xl font-heading text-white mb-8">Certifications</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <ShieldCheck className="h-12 w-12 text-primary mb-4" />
            <h3 className="text-xl font-semibold text-white">Certified Organic</h3>
            <p className="text-white/80">Our vegetables are certified organic by [Certification Body].</p>
          </div>
          <div>
            <Globe className="h-12 w-12 text-primary mb-4" />
            <h3 className="text-xl font-semibold text-white">Sustainable Practices</h3>
            <p className="text-white/80">We adhere to the highest standards of sustainable agriculture.</p>
          </div>
        </div>
      </div>
    </motion.section>
  );
};

const Page = () => {
  return (
    <motion.div
      className="bg-black text-white min-h-screen"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <div className="absolute inset-0 bg-[linear-gradient(rgba(0,255,204,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(0,255,204,0.03)_1px,transparent_1px)] bg-[length:80px_80px] z-0" />

      <div className="relative z-20">
        <OurStory />
        <OurTeam />
        <OurValues />
        <Sustainability />
        <Certifications />
      </div>
    </motion.div>
  );
};

export default Page;
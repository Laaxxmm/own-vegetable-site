"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform, useInView, AnimatePresence } from "framer-motion";
import { Sprout, CircleHelp, Leaf, Edit, CircleArrowLeft, ArrowRight, ArrowLeft, ShoppingCart, Truck, ShieldCheck, Star } from "lucide-react";

// =============================================================================
// FLOATING SHAPE COMPONENT
// =============================================================================
const FloatingShape = () => {
  return (
    <motion.div
      className="absolute top-0 left-0 w-full h-full"
      initial={{ opacity: 0, scale: 0.5 }}
      animate={{ opacity: 0.2, scale: 1 }}
      transition={{ duration: 2, ease: "easeInOut", repeat: Infinity, repeatType: "reverse" }}
    >
      <div className="absolute top-1/4 left-1/4 w-24 h-24 bg-primary rounded-full mix-blend-multiply filter blur-3xl opacity-50"></div>
      <div className="absolute bottom-1/4 right-1/4 w-32 h-32 bg-secondary rounded-full mix-blend-multiply filter blur-3xl opacity-50"></div>
    </motion.div>
  );
};

// =============================================================================
// HERO SECTION COMPONENT
// =============================================================================
const HeroSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const textVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, delay: 0.5 } },
  };

  return (
    <section ref={ref} className="relative overflow-hidden py-24 md:py-32 bg-black">
      <FloatingShape />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20 text-white">
        <motion.h1
          className="text-[clamp(3rem, 8vw, 6rem)] font-lexend font-bold mb-6"
          variants={textVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          Grow Your Own Organic Vegetables
        </motion.h1>
        <motion.p
          className="text-[clamp(1rem, 2vw, 1.25rem)] font-inter mb-8 text-gray-300"
          variants={textVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          We empower you to cultivate a healthier lifestyle through home gardening. Experience the joy of growing your own 100% organic vegetables.
        </motion.p>
        <motion.div
          className="flex space-x-4"
          variants={textVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          <Link href="/products" className="inline-block bg-primary text-black py-3 px-6 rounded-xl font-bold hover:bg-secondary transition-colors duration-300">
            Shop Now <ArrowRight size={20} className="inline-block ml-2" />
          </Link>
          <Link href="/about" className="inline-block border border-white py-3 px-6 rounded-xl font-bold hover:bg-white hover:text-black transition-colors duration-300">
            Learn More
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

// =============================================================================
// ABOUT US SECTION COMPONENT
// =============================================================================
const AboutUsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const containerVariants = {
    hidden: { opacity: 0, y: 50, transition: { staggerChildren: 0.15 } },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, staggerChildren: 0.15 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <section ref={ref} className="relative overflow-hidden py-24 md:py-32 bg-muted text-white">
      <FloatingShape />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
        <motion.h2
          className="text-[clamp(2rem, 5vw, 3.5rem)] font-lexend font-bold mb-8 text-center"
          variants={itemVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          Our Story
        </motion.h2>
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          <motion.div variants={itemVariants}>
            <Image
              src="/images/about-us.jpg" // Replace with your actual image
              alt="About Us"
              width={600}
              height={400}
              className="rounded-2xl shadow-2xl shadow-black/10 object-cover h-full w-full"
              style={{ objectFit: 'cover', height: '100%', width: '100%' }}
            />
          </motion.div>
          <motion.div variants={itemVariants}>
            <p className="text-[clamp(1rem, 2vw, 1.25rem)] font-inter mb-6 text-gray-300">
              Founded with a passion for healthy living and sustainable practices, Own Vegetable is dedicated to providing high-quality organic gardening solutions for everyone. We believe in empowering individuals and communities to grow their own food, fostering a deeper connection with nature and promoting well-being.
            </p>
            <p className="text-[clamp(1rem, 2vw, 1.25rem)] font-inter text-gray-300">
              Our commitment to 100% organic practices ensures that you receive only the best, naturally grown products. Join us in cultivating a greener, healthier future, one vegetable at a time.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

// =============================================================================
// PRODUCTS SECTION COMPONENT
// =============================================================================
const ProductsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const containerVariants = {
    hidden: { opacity: 0, y: 50, transition: { staggerChildren: 0.15 } },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, staggerChildren: 0.15 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0 },
  };

  const products = [
    {
      id: 1,
      name: "Organic Tomato Seeds",
      description: "Heirloom tomato seeds for juicy, flavorful tomatoes.",
      image: "/images/tomato-seeds.jpg", // Replace with your actual image
      price: 4.99,
    },
    {
      id: 2,
      name: "Organic Lettuce Mix",
      description: "A vibrant mix of organic lettuce varieties for fresh salads.",
      image: "/images/lettuce-mix.jpg", // Replace with your actual image
      price: 3.99,
    },
    {
      id: 3,
      name: "Organic Herb Garden Kit",
      description: "A complete kit to grow your favorite organic herbs at home.",
      image: "/images/herb-garden-kit.jpg", // Replace with your actual image
      price: 19.99,
    },
  ];

  return (
    <section ref={ref} className="relative overflow-hidden py-24 md:py-32 bg-black text-white">
      <FloatingShape />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
        <motion.h2
          className="text-[clamp(2rem, 5vw, 3.5rem)] font-lexend font-bold mb-8 text-center"
          variants={itemVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          Our Organic Products
        </motion.h2>
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {products.map((product) => (
            <motion.div
              key={product.id}
              className="bg-muted rounded-2xl shadow-2xl shadow-black/10 overflow-hidden"
              variants={itemVariants}
            >
              <Image
                src={product.image}
                alt={product.name}
                width={600}
                height={400}
                className="object-cover h-64 w-full"
                style={{ objectFit: 'cover', height: '256px', width: '100%' }}
              />
              <div className="p-6">
                <h3 className="text-[clamp(1.5rem, 3vw, 2rem)] font-lexend font-semibold mb-2">{product.name}</h3>
                <p className="text-[clamp(1rem, 2vw, 1.25rem)] font-inter text-gray-300 mb-4">{product.description}</p>
                <div className="flex items-center justify-between">
                  <span className="text-primary font-bold">${product.price.toFixed(2)}</span>
                  <button className="bg-primary text-black py-2 px-4 rounded-xl font-bold hover:bg-secondary transition-colors duration-300">
                    <ShoppingCart size={20} className="inline-block mr-2" />
                    Add to Cart
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

// =============================================================================
// TESTIMONIALS SECTION COMPONENT
// =============================================================================
const TestimonialsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const containerVariants = {
    hidden: { opacity: 0, y: 50, transition: { staggerChildren: 0.15 } },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, staggerChildren: 0.15 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0 },
  };

  const testimonials = [
    {
      id: 1,
      name: "Alice Smith",
      text: "I've never had such delicious and fresh vegetables! Growing my own food with Own Vegetable has been a game-changer.",
      image: "/images/alice-smith.jpg", // Replace with your actual image
    },
    {
      id: 2,
      name: "Bob Johnson",
      text: "The organic seeds and kits are top-notch. My garden is thriving, and I couldn't be happier with the results.",
      image: "/images/bob-johnson.jpg", // Replace with your actual image
    },
    {
      id: 3,
      name: "Charlie Williams",
      text: "Own Vegetable has made gardening so easy and enjoyable. I highly recommend their products to anyone looking to grow their own organic vegetables.",
      image: "/images/charlie-williams.jpg", // Replace with your actual image
    },
  ];

  return (
    <section ref={ref} className="relative overflow-hidden py-24 md:py-32 bg-muted text-white">
      <FloatingShape />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
        <motion.h2
          className="text-[clamp(2rem, 5vw, 3.5rem)] font-lexend font-bold mb-8 text-center"
          variants={itemVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          What Our Customers Say
        </motion.h2>
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {testimonials.map((testimonial) => (
            <motion.div
              key={testimonial.id}
              className="bg-black rounded-2xl shadow-2xl shadow-black/10 p-6"
              variants={itemVariants}
            >
              <div className="flex items-center mb-4">
                <Image
                  src={testimonial.image}
                  alt={testimonial.name}
                  width={60}
                  height={60}
                  className="rounded-full object-cover mr-4"
                  style={{ objectFit: 'cover', height: '60px', width: '60px' }}
                />
                <h4 className="text-[clamp(1.25rem, 2vw, 1.5rem)] font-lexend font-semibold">{testimonial.name}</h4>
              </div>
              <p className="text-[clamp(1rem, 2vw, 1.25rem)] font-inter text-gray-300 italic">"{testimonial.text}"</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

// =============================================================================
// CALL TO ACTION SECTION COMPONENT
// =============================================================================
const CTASection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const containerVariants = {
    hidden: { opacity: 0, y: 50, transition: { staggerChildren: 0.15 } },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, staggerChildren: 0.15 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <section ref={ref} className="relative overflow-hidden py-24 md:py-32 bg-black text-white">
      <FloatingShape />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
        <motion.div
          className="bg-muted rounded-2xl shadow-2xl shadow-black/10 p-8 md:p-12 text-center"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          <motion.h2
            className="text-[clamp(2rem, 5vw, 3.5rem)] font-lexend font-bold mb-6"
            variants={itemVariants}
          >
            Start Your Organic Garden Today!
          </motion.h2>
          <motion.p
            className="text-[clamp(1rem, 2vw, 1.25rem)] font-inter text-gray-300 mb-8"
            variants={itemVariants}
          >
            Join our community of passionate gardeners and experience the joy of growing your own 100% organic vegetables.
          </motion.p>
          <motion.div variants={itemVariants}>
            <Link
              href="/products"
              className="inline-block bg-primary text-black py-3 px-6 rounded-xl font-bold hover:bg-secondary transition-colors duration-300"
            >
              Shop Now <ArrowRight size={20} className="inline-block ml-2" />
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

// =============================================================================
// MAIN PAGE COMPONENT
// =============================================================================
const Page = () => {
  return (
    <main className="bg-black">
      <HeroSection />
      <AboutUsSection />
      <ProductsSection />
      <TestimonialsSection />
      <CTASection />
    </main>
  );
};

export default Page;
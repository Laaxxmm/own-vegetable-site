"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform, useInView, AnimatePresence } from "framer-motion";
import { Sprout, ShoppingCart, Leaf, Package, Truck, ShieldCheck, Search, Menu, X, ArrowRight } from "lucide-react";

// SUB-COMPONENT: FloatingShape
const FloatingShape = () => {
  return (
    <motion.div
      className="absolute top-1/4 left-1/4 w-24 h-24 bg-primary rounded-full mix-blend-multiply filter blur-2xl opacity-70 animate-pulse"
      style={{ x: 0, y: 0 }}
      animate={{
        x: [0, 20, 0, -20, 0],
        y: [0, -10, 0, 10, 0],
        rotate: [0, 360],
      }}
      transition={{
        duration: 8,
        repeat: Infinity,
        repeatType: "loop",
        ease: "linear",
      }}
    />
  );
};

// SUB-COMPONENT: ProductCard
const ProductCard = ({ product }: { product: any }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      className="bg-muted rounded-2xl shadow-2xl shadow-black/10 overflow-hidden relative"
      whileHover={{ scale: 1.05 }}
      transition={{ duration: 0.3 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <Image
        src={product.image}
        alt={product.name}
        width={500}
        height={300}
        className="object-cover w-full h-64"
      />
      <div className="p-4">
        <h3 className="text-lg font-semibold text-white">{product.name}</h3>
        <p className="text-sm text-secondary mt-2">{product.description}</p>
        <div className="flex justify-between items-center mt-4">
          <span className="text-white">${product.price}</span>
          <motion.button
            className="bg-primary text-black py-2 px-4 rounded-lg hover:bg-secondary transition-colors duration-300"
            whileHover={{ scale: 1.1 }}
          >
            Add to Cart
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
};

// SUB-COMPONENT: CategoryCard
const CategoryCard = ({ category }: { category: any }) => {
  return (
    <motion.div
      className="bg-muted rounded-2xl shadow-2xl shadow-black/10 overflow-hidden"
      whileHover={{ scale: 1.05 }}
      transition={{ duration: 0.3 }}
    >
      <Image
        src={category.image}
        alt={category.name}
        width={500}
        height={300}
        className="object-cover w-full h-48"
      />
      <div className="p-4">
        <h3 className="text-lg font-semibold text-white">{category.name}</h3>
        <p className="text-sm text-secondary mt-2">{category.description}</p>
      </div>
    </motion.div>
  );
};

// SUB-COMPONENT: VegetableSeedlings
const VegetableSeedlings = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const seedlings = [
    {
      id: 1,
      name: "Tomato Seedlings",
      description: "Healthy and robust tomato seedlings for your garden.",
      image: "/images/tomato-seedlings.jpg",
      price: 3.99,
    },
    {
      id: 2,
      name: "Lettuce Seedlings",
      description: "Fresh lettuce seedlings ready to be planted.",
      image: "/images/lettuce-seedlings.jpg",
      price: 2.99,
    },
    {
      id: 3,
      name: "Pepper Seedlings",
      description: "Spicy pepper seedlings for a flavorful harvest.",
      image: "/images/pepper-seedlings.jpg",
      price: 4.99,
    },
  ];

  return (
    <section ref={ref} className="py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.h2
          className="text-[clamp(1.75rem,5vw,3.5rem)] font-heading text-white mb-8"
          variants={{
            hidden: { opacity: 0, y: 30 },
            visible: { opacity: 1, y: 0 },
          }}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          Vegetable Seedlings
        </motion.h2>
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
          variants={{
            hidden: { opacity: 0 },
            visible: { opacity: 1, transition: { staggerChildren: 0.15 } },
          }}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {seedlings.map((seedling) => (
            <ProductCard key={seedling.id} product={seedling} />
          ))}
        </motion.div>
      </div>
    </section>
  );
};

// SUB-COMPONENT: GardeningKits
const GardeningKits = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const kits = [
    {
      id: 4,
      name: "Beginner Gardening Kit",
      description: "Everything you need to start your own vegetable garden.",
      image: "/images/beginner-kit.jpg",
      price: 49.99,
    },
    {
      id: 5,
      name: "Herb Garden Kit",
      description: "Grow your own herbs with this complete kit.",
      image: "/images/herb-kit.jpg",
      price: 39.99,
    },
    {
      id: 6,
      name: "Deluxe Gardening Kit",
      description: "A comprehensive kit for experienced gardeners.",
      image: "/images/deluxe-kit.jpg",
      price: 79.99,
    },
  ];

  return (
    <section ref={ref} className="py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.h2
          className="text-[clamp(1.75rem,5vw,3.5rem)] font-heading text-white mb-8"
          variants={{
            hidden: { opacity: 0, y: 30 },
            visible: { opacity: 1, y: 0 },
          }}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          Gardening Kits
        </motion.h2>
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
          variants={{
            hidden: { opacity: 0 },
            visible: { opacity: 1, transition: { staggerChildren: 0.15 } },
          }}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {kits.map((kit) => (
            <ProductCard key={kit.id} product={kit} />
          ))}
        </motion.div>
      </div>
    </section>
  );
};

// SUB-COMPONENT: OrganicSupplies
const OrganicSupplies = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const supplies = [
    {
      id: 7,
      name: "Organic Soil",
      description: "Nutrient-rich soil for healthy plant growth.",
      image: "/images/organic-soil.jpg",
      price: 19.99,
    },
    {
      id: 8,
      name: "Organic Fertilizer",
      description: "All-natural fertilizer to boost your plants' health.",
      image: "/images/organic-fertilizer.jpg",
      price: 24.99,
    },
    {
      id: 9,
      name: "Organic Pest Control",
      description: "Safe and effective pest control for your garden.",
      image: "/images/organic-pest-control.jpg",
      price: 29.99,
    },
  ];

  return (
    <section ref={ref} className="py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.h2
          className="text-[clamp(1.75rem,5vw,3.5rem)] font-heading text-white mb-8"
          variants={{
            hidden: { opacity: 0, y: 30 },
            visible: { opacity: 1, y: 0 },
          }}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          Organic Supplies
        </motion.h2>
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
          variants={{
            hidden: { opacity: 0 },
            visible: { opacity: 1, transition: { staggerChildren: 0.15 } },
          }}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {supplies.map((supply) => (
            <ProductCard key={supply.id} product={supply} />
          ))}
        </motion.div>
      </div>
    </section>
  );
};

// SUB-COMPONENT: FeaturedProducts
const FeaturedProducts = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const featured = [
    {
      id: 10,
      name: "Heirloom Tomato Seeds",
      description: "Rare and delicious heirloom tomato varieties.",
      image: "/images/heirloom-tomato-seeds.jpg",
      price: 7.99,
    },
    {
      id: 11,
      name: "Organic Basil Seeds",
      description: "Fragrant and flavorful organic basil seeds.",
      image: "/images/organic-basil-seeds.jpg",
      price: 5.99,
    },
    {
      id: 12,
      name: "Strawberry Plants",
      description: "Sweet and juicy strawberry plants for your garden.",
      image: "/images/strawberry-plants.jpg",
      price: 9.99,
    },
  ];

  return (
    <section ref={ref} className="py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.h2
          className="text-[clamp(1.75rem,5vw,3.5rem)] font-heading text-white mb-8"
          variants={{
            hidden: { opacity: 0, y: 30 },
            visible: { opacity: 1, y: 0 },
          }}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          Featured Products
        </motion.h2>
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
          variants={{
            hidden: { opacity: 0 },
            visible: { opacity: 1, transition: { staggerChildren: 0.15 } },
          }}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {featured.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </motion.div>
      </div>
    </section>
  );
};

// SUB-COMPONENT: ProductCategories
const ProductCategories = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const categories = [
    {
      id: 13,
      name: "Seeds",
      description: "A wide variety of organic vegetable seeds.",
      image: "/images/seeds.jpg",
    },
    {
      id: 14,
      name: "Tools",
      description: "High-quality gardening tools for every task.",
      image: "/images/tools.jpg",
    },
    {
      id: 15,
      name: "Accessories",
      description: "Gardening accessories to enhance your experience.",
      image: "/images/accessories.jpg",
    },
  ];

  return (
    <section ref={ref} className="py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.h2
          className="text-[clamp(1.75rem,5vw,3.5rem)] font-heading text-white mb-8"
          variants={{
            hidden: { opacity: 0, y: 30 },
            visible: { opacity: 1, y: 0 },
          }}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          Product Categories
        </motion.h2>
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
          variants={{
            hidden: { opacity: 0 },
            visible: { opacity: 1, transition: { staggerChildren: 0.15 } },
          }}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {categories.map((category) => (
            <CategoryCard key={category.id} category={category} />
          ))}
        </motion.div>
      </div>
    </section>
  );
};

// MAIN PAGE COMPONENT
export default function Page() {
  return (
    <motion.div
      className="bg-black text-white min-h-screen font-body relative overflow-hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      <FloatingShape />
      <div className="absolute inset-0 bg-[linear-gradient(rgba(61,90,254,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(61,90,254,0.03)_1px,transparent_1px)] bg-[length:60px_60px] z-0" />
      <VegetableSeedlings />
      <GardeningKits />
      <OrganicSupplies />
      <FeaturedProducts />
      <ProductCategories />
    </motion.div>
  );
}
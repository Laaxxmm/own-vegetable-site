"use client";

import { useState, useRef, useEffect } from "react";
import { motion, useScroll, useTransform, useInView, AnimatePresence } from "framer-motion";
import { MapPin, Phone, Mail, Instagram, Facebook, Twitter, CircleHelp } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

// =========================================================================
// Sub-Component: ContactForm
// =========================================================================
const ContactForm = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const formRef = useRef<HTMLFormElement>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Basic form validation
    if (!name || !email || !message) {
      alert("Please fill in all fields.");
      return;
    }

    // Simulate form submission (replace with actual API call)
    try {
      console.log("Form submitted:", { name, email, message });
      // Reset form fields after successful submission
      setName("");
      setEmail("");
      setMessage("");
      alert("Message sent successfully!");
    } catch (error) {
      console.error("Form submission error:", error);
      alert("An error occurred while sending your message. Please try again.");
    }
  };

  return (
    <motion.div
      className="bg-muted rounded-2xl shadow-2xl shadow-black/10 p-6 md:p-8 lg:p-10"
      variants={{
        hidden: { opacity: 0, y: 30 },
        visible: { opacity: 1, y: 0 },
      }}
      transition={{ duration: 0.5 }}
    >
      <h3 className="text-2xl font-lexend text-white mb-4">Send us a message</h3>
      <form onSubmit={handleSubmit} ref={formRef}>
        <div className="mb-4">
          <label htmlFor="name" className="block text-white text-sm font-bold mb-2">
            Your Name
          </label>
          <input
            type="text"
            id="name"
            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline bg-black border-border text-white"
            placeholder="Your Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>
        <div className="mb-4">
          <label htmlFor="email" className="block text-white text-sm font-bold mb-2">
            Your Email
          </label>
          <input
            type="email"
            id="email"
            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline bg-black border-border text-white"
            placeholder="Your Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
        <div className="mb-6">
          <label htmlFor="message" className="block text-white text-sm font-bold mb-2">
            Message
          </label>
          <textarea
            id="message"
            rows={4}
            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline bg-black border-border text-white"
            placeholder="Your Message"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          />
        </div>
        <button
          type="submit"
          className="bg-primary hover:bg-secondary text-black font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline transition-colors duration-300"
        >
          Send Message
        </button>
      </form>
    </motion.div>
  );
};

// =========================================================================
// Sub-Component: ContactDetails
// =========================================================================
const ContactDetails = () => {
  return (
    <motion.div
      className="space-y-6"
      variants={{
        hidden: { opacity: 0, y: 30 },
        visible: { opacity: 1, y: 0 },
      }}
      transition={{ duration: 0.5, delay: 0.2 }}
    >
      <div>
        <h3 className="text-2xl font-lexend text-white mb-2">Visit us</h3>
        <div className="flex items-center space-x-2 text-gray-400">
          <MapPin className="text-primary" size={20} />
          <p>123 Organic Lane, Veggieville, CA 91234</p>
        </div>
      </div>
      <div>
        <h3 className="text-2xl font-lexend text-white mb-2">Call us</h3>
        <div className="flex items-center space-x-2 text-gray-400">
          <Phone className="text-primary" size={20} />
          <p>+1 (555) 123-4567</p>
        </div>
      </div>
      <div>
        <h3 className="text-2xl font-lexend text-white mb-2">Email us</h3>
        <div className="flex items-center space-x-2 text-gray-400">
          <Mail className="text-primary" size={20} />
          <p>support@ownvegetable.com</p>
        </div>
      </div>
      <div>
        <h3 className="text-2xl font-lexend text-white mb-2">Follow us</h3>
        <div className="flex items-center space-x-4">
          <Link href="#" className="hover:text-primary transition-colors duration-300">
            <Instagram size={24} />
          </Link>
          <Link href="#" className="hover:text-primary transition-colors duration-300">
            <Facebook size={24} />
          </Link>
          <Link href="#" className="hover:text-primary transition-colors duration-300">
            <Twitter size={24} />
          </Link>
        </div>
      </div>
    </motion.div>
  );
};

// =========================================================================
// Main Page Component
// =========================================================================
const Page = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: 0.3,
        staggerChildren: 0.2,
      },
    },
  };

  return (
    <motion.div
      className="bg-black text-white min-h-screen overflow-hidden"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <div className="absolute inset-0 bg-[linear-gradient(rgba(61,90,254,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(61,90,254,0.03)_1px,transparent_1px)] bg-[length:60px_60px] z-0" />

      <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
        <motion.h1
          className="text-[clamp(3rem, 8vw, 6rem)] font-lexend font-bold mb-8 text-center"
          variants={{
            hidden: { opacity: 0, y: -50 },
            visible: { opacity: 1, y: 0 },
          }}
          transition={{ duration: 0.7 }}
        >
          Contact Us
        </motion.h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8" ref={ref}>
          <ContactForm />
          <ContactDetails />
        </div>
      </div>
    </motion.div>
  );
};

export default Page;
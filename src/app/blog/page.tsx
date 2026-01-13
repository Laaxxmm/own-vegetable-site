"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform, useInView, AnimatePresence } from "framer-motion";
import { Search, Sprout, User, Calendar, Tag } from "lucide-react";

// =================================================================================================
// Floating Shape Component
// =================================================================================================
const FloatingShape = () => {
    return (
        <motion.div
            className="absolute top-1/4 left-1/4 w-32 h-32 bg-primary rounded-full blur-3xl opacity-50"
            initial={{ x: -50, y: -50 }}
            animate={{ x: 0, y: 0 }}
            transition={{ duration: 2, repeat: Infinity, repeatType: "reverse" }}
        />
    );
};

// =================================================================================================
// Search Bar Component
// =================================================================================================
const SearchBar = () => {
    const [searchTerm, setSearchTerm] = useState("");

    const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        setSearchTerm(event.target.value);
    };

    const handleSubmit = (event: React.FormEvent) => {
        event.preventDefault();
        // Implement search logic here
        console.log("Searching for:", searchTerm);
    };

    return (
        <form onSubmit={handleSubmit} className="relative">
            <input
                type="text"
                placeholder="Search articles..."
                value={searchTerm}
                onChange={handleInputChange}
                className="w-full rounded-full py-2 px-4 bg-muted text-white focus:outline-none focus:ring-2 focus:ring-primary"
            />
            <button type="submit" className="absolute right-2 top-1/2 transform -translate-y-1/2 text-white hover:text-primary transition-colors duration-300">
                <Search size={20} />
            </button>
        </form>
    );
};

// =================================================================================================
// Category List Component
// =================================================================================================
const CategoryList = ({ categories }: { categories: string[] }) => {
    return (
        <div className="space-y-2">
            <h3 className="text-lg font-semibold text-white">Categories</h3>
            <ul>
                {categories.map((category) => (
                    <li key={category} className="text-white/80 hover:text-primary transition-colors duration-300">
                        <Link href={`/blog/category/${category}`}>{category}</Link>
                    </li>
                ))}
            </ul>
        </div>
    );
};

// =================================================================================================
// Author Profile Component
// =================================================================================================
const AuthorProfile = ({ author }: { author: { name: string; bio: string; imageUrl: string } }) => {
    return (
        <div className="flex items-center space-x-4">
            <Image
                src={author.imageUrl}
                alt={author.name}
                width={60}
                height={60}
                className="rounded-full"
            />
            <div>
                <h4 className="text-white font-semibold">{author.name}</h4>
                <p className="text-white/80">{author.bio}</p>
            </div>
        </div>
    );
};

// =================================================================================================
// Featured Post Component
// =================================================================================================
const FeaturedPost = ({ post }: { post: { title: string; slug: string; imageUrl: string; excerpt: string } }) => {
    return (
        <Link href={`/blog/${post.slug}`} className="block rounded-2xl overflow-hidden shadow-2xl shadow-black/10 hover:scale-105 transition-transform duration-300">
            <Image
                src={post.imageUrl}
                alt={post.title}
                width={600}
                height={400}
                className="object-cover w-full h-64"
            />
            <div className="p-4 bg-muted">
                <h3 className="text-xl font-semibold text-white">{post.title}</h3>
                <p className="text-white/80">{post.excerpt}</p>
            </div>
        </Link>
    );
};

// =================================================================================================
// Article Card Component
// =================================================================================================
const ArticleCard = ({ article }: { article: { title: string; slug: string; imageUrl: string; excerpt: string; author: { name: string }; date: string; tags: string[] } }) => {
    return (
        <Link href={`/blog/${article.slug}`} className="block rounded-2xl overflow-hidden shadow-2xl shadow-black/10 hover:scale-105 transition-transform duration-300">
            <Image
                src={article.imageUrl}
                alt={article.title}
                width={600}
                height={400}
                className="object-cover w-full h-64"
            />
            <div className="p-4 bg-muted">
                <h3 className="text-xl font-semibold text-white">{article.title}</h3>
                <p className="text-white/80">{article.excerpt}</p>
                <div className="flex items-center mt-2 space-x-2">
                    <User size={16} className="text-white/50" />
                    <span className="text-sm text-white/50">{article.author.name}</span>
                    <Calendar size={16} className="text-white/50" />
                    <span className="text-sm text-white/50">{article.date}</span>
                    {article.tags.map((tag) => (
                        <div key={tag} className="flex items-center space-x-1">
                            <Tag size={16} className="text-white/50" />
                            <span className="text-sm text-white/50">{tag}</span>
                        </div>
                    ))}
                </div>
            </div>
        </Link>
    );
};

// =================================================================================================
// Latest Articles Section Component
// =================================================================================================
const LatestArticlesSection = ({ articles }: { articles: any[] }) => {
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

    const itemVariants = {
        hidden: { y: 20, opacity: 0 },
        visible: {
            y: 0,
            opacity: 1,
            transition: {
                duration: 0.5,
                ease: "easeInOut",
            },
        },
    };


    return (
        <section className="py-24 md:py-32">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <h2 className="text-[clamp(2rem,5vw,3.5rem)] font-heading text-white mb-8">Latest Articles</h2>
                <motion.div
                    ref={ref}
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
                    variants={containerVariants}
                    initial="hidden"
                    animate={isInView ? "visible" : "hidden"}
                >
                    {articles.map((article) => (
                        <motion.div key={article.slug} variants={itemVariants}>
                            <ArticleCard article={article} />
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
};

// =================================================================================================
// Page Component
// =================================================================================================
export default function Page() {
    const [articles, setArticles] = useState([
        {
            title: "The Benefits of Organic Gardening",
            slug: "benefits-of-organic-gardening",
            imageUrl: "https://source.unsplash.com/600x400/?organic,garden",
            excerpt: "Discover the numerous health and environmental benefits of growing your own organic vegetables.",
            author: { name: "Jane Doe" },
            date: "2024-01-20",
            tags: ["organic", "gardening", "health"],
        },
        {
            title: "Starting Your Own Vegetable Garden",
            slug: "starting-vegetable-garden",
            imageUrl: "https://source.unsplash.com/600x400/?vegetable,garden",
            excerpt: "A step-by-step guide to starting your own vegetable garden, even if you have limited space.",
            author: { name: "John Smith" },
            date: "2024-02-15",
            tags: ["vegetables", "gardening", "beginners"],
        },
        {
            title: "Sustainable Living Tips for a Healthier Planet",
            slug: "sustainable-living-tips",
            imageUrl: "https://source.unsplash.com/600x400/?sustainable,living",
            excerpt: "Simple tips and tricks for adopting a more sustainable lifestyle and reducing your environmental impact.",
            author: { name: "Emily Green" },
            date: "2024-03-10",
            tags: ["sustainable", "environment", "lifestyle"],
        },
    ]);

    const categories = ["Gardening", "Health", "Sustainable Living", "Recipes"];

    const featuredPosts = [
        {
            title: "Top 10 Organic Vegetables to Grow This Spring",
            slug: "top-10-organic-vegetables",
            imageUrl: "https://source.unsplash.com/600x400/?organic,vegetables",
            excerpt: "Learn about the best organic vegetables to grow in your garden this spring for a bountiful harvest.",
        },
    ];

    const author = {
        name: "Alice Johnson",
        bio: "Passionate about organic gardening and healthy living.",
        imageUrl: "https://source.unsplash.com/60x60/?portrait",
    };

    return (
        <div className="bg-black text-white min-h-screen">
            <FloatingShape />
            <div className="absolute inset-0 bg-[linear-gradient(rgba(0,255,204,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(0,255,204,0.03)_1px,transparent_1px)] bg-[length:80px_80px]" />
            <header className="py-6">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
                    <Link href="/" className="text-2xl font-heading text-primary">
                        Own Vegetable
                    </Link>
                    <SearchBar />
                </div>
            </header>

            <main>
                <section className="py-24 md:py-32">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
                        <div className="lg:col-span-2">
                            {featuredPosts.map((post) => (
                                <FeaturedPost key={post.slug} post={post} />
                            ))}
                        </div>
                        <aside className="space-y-6">
                            <CategoryList categories={categories} />
                            <AuthorProfile author={author} />
                        </aside>
                    </div>
                </section>
                <LatestArticlesSection articles={articles} />
            </main>
        </div>
    );
}
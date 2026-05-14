"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import blogData from "./blog.json";

interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  category: string;
  author: string;
  date: string;
  readTime: string;
  image: string;
  color: string;
  tags: string[];
}

export default function BlogPage() {
  const [visiblePosts, setVisiblePosts] = useState<Set<string>>(new Set());
  const [activeCategory, setActiveCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [blogPosts] = useState<BlogPost[]>(blogData.blogs as BlogPost[]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisiblePosts((prev) => new Set([...prev, entry.target.id]));
          }
        });
      },
      { threshold: 0.1 }
    );

    document.querySelectorAll("[data-blog-post]").forEach((el) => {
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const categories = [
    { id: "all", name: "All Posts", count: blogPosts.length },
    {
      id: "Framework",
      name: "Framework",
      count: blogPosts.filter((p) => p.category === "Framework").length,
    },
    {
      id: "React",
      name: "React",
      count: blogPosts.filter((p) => p.category === "React").length,
    },
    {
      id: "Database",
      name: "Database",
      count: blogPosts.filter((p) => p.category === "Database").length,
    },
    {
      id: "Performance",
      name: "Performance",
      count: blogPosts.filter((p) => p.category === "Performance").length,
    },
  ];

  const filteredPosts = blogPosts.filter((post) => {
    const matchesCategory =
      activeCategory === "all" || post.category === activeCategory;
    const matchesSearch =
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.tags.some((tag) =>
        tag.toLowerCase().includes(searchQuery.toLowerCase())
      );
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900">
      {/* Hero Section */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="max-w-7xl mx-auto">
          {/* Animated Background */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <div className="absolute -top-20 -right-20 w-96 h-96 bg-linear-to-br from-blue-500 to-purple-500 rounded-full opacity-20 blur-3xl animate-pulse"></div>
            <div
              className="absolute -bottom-20 -left-20 w-96 h-96 bg-linear-to-br from-pink-500 to-orange-500 rounded-full opacity-20 blur-3xl animate-pulse"
              style={{ animationDelay: "2s" }}
            ></div>
          </div>

          <div className="relative z-10">
            <div className="text-center mb-12">
              <div className="inline-block mb-6">
                <span className="bg-linear-to-r from-blue-400 to-purple-400 text-white px-6 py-2 rounded-full text-sm font-semibold animate-pulse">
                  📚 Web Development Blog
                </span>
              </div>
              <h1 className="text-5xl md:text-6xl font-bold bg-linear-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent mb-6 animate-[fadeIn_1s_ease-in-out_0.2s_both]">
                Web Development Insights
              </h1>
              <p className="text-xl text-gray-300 max-w-3xl mx-auto mb-8 animate-[fadeIn_1s_ease-in-out_0.4s_both]">
                Discover the latest trends, best practices, and in-depth
                tutorials on modern web development technologies.
              </p>
            </div>

            {/* Search Bar */}
            <div className="max-w-2xl mx-auto mb-12 animate-[fadeIn_1s_ease-in-out_0.6s_both]">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search articles..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full px-6 py-4 bg-slate-800 border border-slate-700 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
                />
                <span className="absolute right-4 top-4 text-2xl">🔍</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Category Filter */}
      <section className="py-8 px-4 sm:px-6 lg:px-8 border-b border-slate-700">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-wrap gap-4 justify-center">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 transform hover:scale-110 ${
                  activeCategory === category.id
                    ? "bg-linear-to-r from-blue-600 to-purple-600 text-white shadow-lg"
                    : "bg-slate-800 text-gray-300 border border-slate-700 hover:border-blue-500"
                }`}
              >
                {category.name} ({category.count})
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Blog Posts Grid */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {filteredPosts.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredPosts.map((post, index) => (
                <Link key={post.id} href={`/blog/${post.id}`}>
                  <div
                    id={post.id}
                    data-blog-post
                    className={`group relative bg-gradient-to-br from-slate-800 to-slate-900 rounded-xl overflow-hidden border border-slate-700 hover:border-blue-500/50 transition-all duration-500 hover:shadow-2xl hover:shadow-blue-500/20 cursor-pointer transform ${
                      visiblePosts.has(post.id)
                        ? "opacity-100 translate-y-0"
                        : "opacity-0 translate-y-10"
                    }`}
                    style={{
                      transitionDelay: `${index * 100}ms`,
                    }}
                  >
                    {/* Gradient Background Overlay */}
                    <div
                      className={`absolute inset-0 bg-linear-to-br ${post.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500`}
                    ></div>

                    {/* Image/Icon Section */}
                    <div
                      className={`h-48 bg-linear-to-br ${post.color} flex items-center justify-center text-6xl group-hover:scale-110 transition-transform duration-500 relative z-10`}
                    >
                      {post.image}
                    </div>

                    {/* Content Section */}
                    <div className="p-6 relative z-10">
                      {/* Category Badge */}
                      <div className="flex items-center justify-between mb-4">
                        <span
                          className={`px-3 py-1 bg-linear-to-r ${post.color} text-white rounded-full text-xs font-semibold`}
                        >
                          {post.category}
                        </span>
                        <span className="text-sm text-gray-400">
                          {post.readTime}
                        </span>
                      </div>

                      {/* Title */}
                      <h3 className="text-xl font-bold text-white mb-3 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-linear-to-r from-blue-400 to-purple-400 transition-all duration-300 line-clamp-2">
                        {post.title}
                      </h3>

                      {/* Excerpt */}
                      <p className="text-gray-400 text-sm mb-4 line-clamp-2 group-hover:text-gray-300 transition-colors duration-300">
                        {post.excerpt}
                      </p>

                      {/* Tags */}
                      <div className="flex flex-wrap gap-2 mb-4">
                        {post.tags.slice(0, 2).map((tag, idx) => (
                          <span
                            key={idx}
                            className="px-2 py-1 bg-slate-700/50 text-gray-300 rounded text-xs hover:bg-slate-600 transition-colors duration-300"
                          >
                            #{tag}
                          </span>
                        ))}
                        {post.tags.length > 2 && (
                          <span className="px-2 py-1 bg-slate-700/50 text-gray-300 rounded text-xs">
                            +{post.tags.length - 2}
                          </span>
                        )}
                      </div>

                      {/* Meta Info */}
                      <div className="flex items-center justify-between pt-4 border-t border-slate-700">
                        <div>
                          <p className="text-xs text-gray-500">{post.author}</p>
                          <p className="text-xs text-gray-500">{post.date}</p>
                        </div>
                        <div className="w-10 h-10 bg-linear-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white font-bold group-hover:scale-125 transition-transform duration-300">
                          →
                        </div>
                      </div>
                    </div>

                    {/* Hover Effect Border */}
                    <div className="absolute inset-0 border-2 border-transparent group-hover:border-blue-500/50 rounded-xl transition-all duration-500"></div>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <p className="text-2xl text-gray-400 mb-4">
                No articles found matching your search.
              </p>
              <button
                onClick={() => {
                  setSearchQuery("");
                  setActiveCategory("all");
                }}
                className="px-6 py-3 bg-linear-to-r from-blue-600 to-purple-600 text-white rounded-lg font-semibold hover:shadow-lg hover:shadow-purple-500/50 transition-all duration-300 transform hover:scale-105"
              >
                Clear Filters
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Featured Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-linear-to-r from-blue-500/5 to-purple-500/5">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-white mb-4">
              Popular Topics
            </h2>
            <p className="text-gray-400">Trending topics in web development</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: "🚀",
                title: "Performance",
                desc: "Web Vitals & Optimization",
              },
              {
                icon: "🔒",
                title: "Security",
                desc: "Authentication & Authorization",
              },
              { icon: "📱", title: "Mobile", desc: "Responsive & PWA" },
              { icon: "⚙️", title: "DevOps", desc: "Deployment & CI/CD" },
            ].map((topic, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-xl p-6 border border-slate-700 hover:border-blue-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/20 hover:scale-110 transform cursor-pointer group"
              >
                <div className="text-4xl mb-4 group-hover:scale-125 transition-transform duration-300">
                  {topic.icon}
                </div>
                <h3 className="text-lg font-bold text-white mb-2 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-linear-to-r from-blue-400 to-purple-400 transition-all duration-300">
                  {topic.title}
                </h3>
                <p className="text-sm text-gray-400 group-hover:text-gray-300 transition-colors duration-300">
                  {topic.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="bg-linear-to-r from-blue-500 to-purple-600 rounded-2xl p-12 text-center relative overflow-hidden group">
            {/* Animated Background */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              <div className="absolute -top-20 -right-20 w-80 h-80 bg-white/10 rounded-full blur-3xl group-hover:scale-150 transition-transform duration-500"></div>
            </div>

            <div className="relative z-10">
              <h2 className="text-4xl font-bold text-white mb-4">
                Stay Updated
              </h2>
              <p className="text-xl text-white/90 mb-8">
                Get the latest web development articles delivered to your inbox
              </p>
              <div className="flex flex-col md:flex-row gap-4 max-w-2xl mx-auto">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1 px-6 py-4 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-white/30 backdrop-blur-sm transition-all duration-300"
                />
                <button className="px-8 py-4 bg-white text-purple-600 rounded-lg font-bold hover:shadow-2xl hover:shadow-white/20 transition-all duration-300 transform hover:scale-110 whitespace-nowrap">
                  Subscribe
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CSS Animations */}
      <style>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  );
}

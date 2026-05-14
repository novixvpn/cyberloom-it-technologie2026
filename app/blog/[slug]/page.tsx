"use client";

import React, { useEffect, useState, useMemo } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import blogData from "../blog.json";

interface BlogContent {
  introduction: string;
  sections: Array<{
    title: string;
    content: string;
  }>;
  conclusion: string;
}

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
  content: BlogContent;
}

export default function BlogDetailPage() {
  const params = useParams();
  const slug = params.slug as string;
  const [scrollProgress, setScrollProgress] = useState(0);

  // Use useMemo to avoid unnecessary recalculations
  const post = useMemo(() => {
    return (blogData.blogs as BlogPost[]).find((p) => p.id === slug) || null;
  }, [slug]);

  const loading = post === null && slug !== "";

  useEffect(() => {
    // Scroll progress handler
    const handleScroll = () => {
      const totalHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress = (window.scrollY / totalHeight) * 100;
      setScrollProgress(progress);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600 text-lg">Loading article...</p>
        </div>
      </div>
    );
  }

  if (!post) {
    return (
      <div className="min-h-screen bg-white">
        <div className="max-w-7xl mx-auto px-4 py-20 text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Article Not Found
          </h1>
          <p className="text-gray-600 mb-8">
            The article you&apos;re looking for doesn&apos;t exist.
          </p>
          <Link
            href="/blog"
            className="px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors"
          >
            Back to Blog
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Scroll Progress Bar */}
      <div
        className="fixed top-0 left-0 h-1 bg-gradient-to-r from-blue-600 to-purple-600 transition-all duration-300 z-50"
        style={{ width: `${scrollProgress}%` }}
      ></div>

      {/* Back Button */}
      <div className="sticky top-0 bg-white/80 backdrop-blur-md border-b border-gray-200 z-40">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 font-semibold transition-colors group"
          >
            <span className="transform group-hover:-translate-x-1 transition-transform">
              ←
            </span>
            Back to Blog
          </Link>
        </div>
      </div>

      {/* Hero Section */}
      <section
        className={`bg-gradient-to-br ${post.color} py-20 px-4 animate-[fadeIn_0.8s_ease-out]`}
      >
        <div className="max-w-4xl mx-auto">
          <div className="mb-6 animate-[slideUp_0.6s_ease-out_0.1s_both]">
            <span className="inline-block px-4 py-2 bg-white/20 text-white rounded-full text-sm font-semibold backdrop-blur-sm">
              {post.category}
            </span>
          </div>

          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 animate-[slideUp_0.6s_ease-out_0.2s_both]">
            {post.title}
          </h1>

          <div className="flex flex-wrap items-center gap-8 text-white/90 animate-[slideUp_0.6s_ease-out_0.3s_both]">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center text-lg backdrop-blur-sm">
                👤
              </div>
              <div>
                <p className="font-semibold">{post.author}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span>📅</span>
              <p>{post.date}</p>
            </div>
            <div className="flex items-center gap-2">
              <span>⏱️</span>
              <p>{post.readTime} read</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Image/Icon */}
      <section className="py-12 px-4 bg-gray-50 animate-[slideUp_0.6s_ease-out_0.4s_both]">
        <div className="max-w-4xl mx-auto">
          <div
            className={`bg-gradient-to-br ${post.color} rounded-2xl h-96 flex items-center justify-center text-9xl shadow-xl hover:shadow-2xl transition-shadow duration-300`}
          >
            {post.image}
          </div>
        </div>
      </section>

      {/* Content */}
      <article className="py-16 px-4">
        <div className="max-w-4xl mx-auto">
          {/* Introduction */}
          <div className="mb-12 animate-[slideUp_0.6s_ease-out_0.5s_both]">
            <p className="text-xl text-gray-700 leading-relaxed">
              {post.content.introduction}
            </p>
          </div>

          {/* Sections */}
          {post.content.sections.map((section, index) => (
            <div
              key={index}
              className="mb-12 animate-[slideUp_0.6s_ease-out_${(index + 1) * 0.1 + 0.6}s_both]"
              style={{
                animation: `slideUp 0.6s ease-out ${
                  (index + 1) * 0.1 + 0.6
                }s both`,
              }}
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="hidden md:block w-1 h-8 bg-gradient-to-b from-blue-600 to-purple-600 rounded-full"></div>
                <h2 className="text-3xl font-bold text-gray-900">
                  {section.title}
                </h2>
              </div>
              <p className="text-lg text-gray-700 leading-relaxed pl-0 md:pl-6">
                {section.content}
              </p>
            </div>
          ))}

          {/* Conclusion */}
          <div
            className="mt-16 p-8 bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl border-2 border-blue-200 animate-[slideUp_0.6s_ease-out_1.2s_both]"
            style={{
              animation: `slideUp 0.6s ease-out 1.2s both`,
            }}
          >
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              Conclusion
            </h2>
            <p className="text-lg text-gray-700 leading-relaxed">
              {post.content.conclusion}
            </p>
          </div>

          {/* Tags */}
          <div
            className="mt-12 animate-[slideUp_0.6s_ease-out_1.3s_both]"
            style={{ animation: `slideUp 0.6s ease-out 1.3s both` }}
          >
            <h3 className="text-lg font-bold text-gray-900 mb-4">Tags</h3>
            <div className="flex flex-wrap gap-3">
              {post.tags.map((tag, index) => (
                <span
                  key={index}
                  className="px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-sm font-semibold hover:bg-blue-200 transition-colors duration-300 cursor-pointer"
                >
                  #{tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </article>

      {/* Author Info Card */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <div
            className="bg-white rounded-2xl p-8 shadow-lg border-2 border-gray-100 hover:shadow-xl transition-shadow duration-300 animate-[slideUp_0.6s_ease-out_1.4s_both]"
            style={{ animation: `slideUp 0.6s ease-out 1.4s both` }}
          >
            <div className="flex items-center gap-6">
              <div
                className={`w-20 h-20 bg-gradient-to-br ${post.color} rounded-full flex items-center justify-center text-4xl`}
              >
                ✍️
              </div>
              <div className="flex-1">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">
                  About the Author
                </h3>
                <p className="text-gray-600">
                  {post.author} is an experienced web developer and technical
                  writer passionate about sharing knowledge and helping
                  developers grow.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Articles Section */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <h2
            className="text-4xl font-bold text-gray-900 mb-8 animate-[slideUp_0.6s_ease-out_1.5s_both]"
            style={{ animation: `slideUp 0.6s ease-out 1.5s both` }}
          >
            Related Articles
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {(blogData.blogs as BlogPost[])
              .filter((p) => p.category === post.category && p.id !== post.id)
              .slice(0, 2)
              .map((relatedPost, index) => (
                <Link
                  key={relatedPost.id}
                  href={`/blog/${relatedPost.id}`}
                  className="group"
                  style={{
                    animation: `slideUp 0.6s ease-out ${
                      1.6 + index * 0.1
                    }s both`,
                  }}
                >
                  <div className="bg-white rounded-xl overflow-hidden border-2 border-gray-200 hover:border-blue-600 hover:shadow-lg transition-all duration-300 h-full">
                    <div
                      className={`h-32 bg-gradient-to-br ${relatedPost.color} flex items-center justify-center text-5xl group-hover:scale-110 transition-transform duration-300`}
                    >
                      {relatedPost.image}
                    </div>
                    <div className="p-6">
                      <span className="text-sm text-blue-600 font-semibold">
                        {relatedPost.category}
                      </span>
                      <h3 className="text-lg font-bold text-gray-900 mt-2 group-hover:text-blue-600 transition-colors line-clamp-2">
                        {relatedPost.title}
                      </h3>
                      <p className="text-sm text-gray-600 mt-2 line-clamp-2">
                        {relatedPost.excerpt}
                      </p>
                      <p className="text-xs text-gray-500 mt-4">
                        {relatedPost.readTime}
                      </p>
                    </div>
                  </div>
                </Link>
              ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 bg-gradient-to-r from-blue-600 to-purple-600">
        <div className="max-w-4xl mx-auto text-center">
          <h2
            className="text-4xl font-bold text-white mb-4 animate-[slideUp_0.6s_ease-out_1.8s_both]"
            style={{ animation: `slideUp 0.6s ease-out 1.8s both` }}
          >
            Want to stay updated?
          </h2>
          <p
            className="text-xl text-white/90 mb-8 animate-[slideUp_0.6s_ease-out_1.9s_both]"
            style={{ animation: `slideUp 0.6s ease-out 1.9s both` }}
          >
            Subscribe to our newsletter for more web development insights
          </p>
          <Link
            href="/blog"
            className="inline-block px-8 py-4 bg-white text-blue-600 font-bold rounded-lg hover:bg-gray-100 transition-colors duration-300 transform hover:scale-110"
          >
            Back to All Articles
          </Link>
        </div>
      </section>

      {/* CSS Animations */}
      <style>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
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

"use client"
import React, { useState, useEffect, useRef } from 'react';

const FeaturesSection4 = () => {
  const [visibleSections, setVisibleSections] = useState<Set<number>>(new Set());
  const sectionRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    sectionRefs.current.forEach((ref, index) => {
      if (!ref) return;

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setVisibleSections((prev) => new Set([...prev, index]));
            }
          });
        },
        { threshold: 0.2 }
      );

      observer.observe(ref);
      observers.push(observer);
    });

    return () => {
      observers.forEach((observer) => observer.disconnect());
    };
  }, []);

  const techStack = [
    {
      category: 'Frontend',
      technologies: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Vue.js', 'Angular'],
      icon: '🎨',
      gradient: 'from-blue-500 to-cyan-500',
    },
    {
      category: 'Backend',
      technologies: ['Node.js', 'Python', 'Laravel', 'Django', 'Express.js', 'Nest.js'],
      icon: '⚙️',
      gradient: 'from-purple-500 to-pink-500',
    },
    {
      category: 'Mobile',
      technologies: ['React Native', 'Flutter', 'Swift', 'Kotlin', 'Ionic', 'Xamarin'],
      icon: '📱',
      gradient: 'from-green-500 to-emerald-500',
    },
    {
      category: 'Cloud & DevOps',
      technologies: ['AWS', 'Docker', 'Kubernetes', 'CI/CD', 'Terraform', 'Jenkins'],
      icon: '☁️',
      gradient: 'from-orange-500 to-red-500',
    },
  ];

  const innovations = [
    {
      title: 'AI-Powered Solutions',
      description: 'Leveraging artificial intelligence to automate processes and provide intelligent insights.',
      icon: '🤖',
      features: ['Machine Learning', 'Natural Language Processing', 'Computer Vision'],
    },
    {
      title: 'Real-time Analytics',
      description: 'Live data processing and visualization for instant business intelligence.',
      icon: '📊',
      features: ['Real-time Dashboards', 'Data Streaming', 'Predictive Analytics'],
    },
    {
      title: 'Microservices Architecture',
      description: 'Scalable, modular systems built with microservices for optimal performance.',
      icon: '🔧',
      features: ['Service Mesh', 'API Gateway', 'Distributed Systems'],
    },
    {
      title: 'Progressive Web Apps',
      description: 'Fast, reliable web applications that work offline and feel native.',
      icon: '💡',
      features: ['Offline Support', 'Push Notifications', 'App-like Experience'],
    },
  ];

  const achievements = [
    { number: '99.9%', label: 'Uptime SLA', icon: '⚡' },
    { number: '50ms', label: 'Avg Response Time', icon: '🚀' },
    { number: '10M+', label: 'API Calls/Day', icon: '📈' },
    { number: '100%', label: 'Code Coverage', icon: '✅' },
  ];

  return (
    <div className="relative bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900 py-20 lg:py-32 overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Grid pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="h-full w-full" style={{
            backgroundImage: `linear-gradient(rgba(59, 130, 246, 0.1) 1px, transparent 1px),
                              linear-gradient(90deg, rgba(59, 130, 246, 0.1) 1px, transparent 1px)`,
            backgroundSize: '50px 50px',
          }}></div>
        </div>

        {/* Animated gradient orbs */}
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-600 rounded-full blur-3xl opacity-20 animate-pulse"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-600 rounded-full blur-3xl opacity-20 animate-pulse" style={{ animationDelay: '1s' }}></div>
      </div>

      <style jsx>{`
        @keyframes scrollReveal {
          from {
            opacity: 0;
            transform: translateY(50px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .scroll-reveal {
          animation: scrollReveal 0.8s ease-out forwards;
        }
        @keyframes slideInLeft {
          from {
            opacity: 0;
            transform: translateX(-100px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        .slide-in-left {
          animation: slideInLeft 0.8s ease-out forwards;
        }
        @keyframes slideInRight {
          from {
            opacity: 0;
            transform: translateX(100px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        .slide-in-right {
          animation: slideInRight 0.8s ease-out forwards;
        }
        @keyframes scaleIn {
          from {
            opacity: 0;
            transform: scale(0.8);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
        .scale-in {
          animation: scaleIn 0.6s ease-out forwards;
        }
        @keyframes glow-pulse {
          0%, 100% {
            box-shadow: 0 0 20px rgba(59, 130, 246, 0.5);
          }
          50% {
            box-shadow: 0 0 40px rgba(147, 51, 234, 0.8);
          }
        }
        .glow-pulse {
          animation: glow-pulse 3s ease-in-out infinite;
        }
      `}</style>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div
          ref={(el) => {
            sectionRefs.current[0] = el;
          }}
          className={`text-center mb-16 ${visibleSections.has(0) ? 'scroll-reveal' : 'opacity-0'}`}
        >
          <div className="inline-block mb-4">
            <span className="text-sm font-semibold text-blue-400 uppercase tracking-wider bg-blue-900/50 px-4 py-2 rounded-full border border-blue-500/50">
              Technology Excellence
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4">
            Cutting-Edge{' '}
            <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              Tech Stack
            </span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            We work with the latest technologies to build scalable, performant, and future-proof solutions
          </p>
        </div>

        {/* Tech Stack Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-20">
          {techStack.map((stack, index) => (
                            <div
                  key={index}
                  ref={(el) => {
                    sectionRefs.current[index + 1] = el;
                  }}
                  className={`bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl p-8 border border-gray-700 hover:border-blue-500 transition-all duration-500 transform hover:-translate-y-2 ${
                    visibleSections.has(index + 1) ? 'scroll-reveal' : 'opacity-0'
                  }`}
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
              <div className="flex items-start gap-4 mb-6">
                <div className={`text-5xl bg-gradient-to-br ${stack.gradient} bg-clip-text text-transparent`}>
                  {stack.icon}
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-white mb-2">{stack.category}</h3>
                  <div className="flex flex-wrap gap-2 mt-4">
                    {stack.technologies.map((tech, techIndex) => (
                      <span
                        key={techIndex}
                        className="px-3 py-1 bg-gray-700 text-gray-300 rounded-full text-sm hover:bg-blue-600 hover:text-white transition-colors cursor-pointer"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Innovation Section */}
        <div
          ref={(el) => {
            sectionRefs.current[5] = el;
          }}
          className={`mb-20 ${visibleSections.has(5) ? 'scroll-reveal' : 'opacity-0'}`}
        >
          <div className="text-center mb-12">
            <h3 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Innovation <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">Driven</span>
            </h3>
            <p className="text-lg text-gray-300">Pushing boundaries with cutting-edge technologies</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {innovations.map((innovation, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700 hover:border-purple-500 transition-all duration-300 group relative overflow-hidden"
              >
                {/* Glow effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-blue-600/0 to-purple-600/0 group-hover:from-blue-600/10 group-hover:to-purple-600/10 transition-all duration-300"></div>

                <div className="relative z-10">
                  <div className="text-5xl mb-4 transform group-hover:scale-110 transition-transform duration-300">
                    {innovation.icon}
                  </div>
                  <h4 className="text-xl font-bold text-white mb-3 group-hover:text-blue-400 transition-colors">
                    {innovation.title}
                  </h4>
                  <p className="text-gray-300 mb-4">{innovation.description}</p>
                  <ul className="space-y-2">
                    {innovation.features.map((feature, idx) => (
                      <li key={idx} className="text-sm text-gray-400 flex items-center gap-2">
                        <span className="w-1.5 h-1.5 bg-blue-500 rounded-full"></span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Achievements Stats */}
        <div
          ref={(el) => {
            sectionRefs.current[6] = el;
          }}
          className={`bg-gradient-to-r from-blue-600 to-purple-600 rounded-3xl p-8 lg:p-12 shadow-2xl ${
            visibleSections.has(6) ? 'scale-in' : 'opacity-0'
          }`}
        >
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {achievements.map((achievement, index) => (
              <div
                key={index}
                className="text-center bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20 hover:bg-white/20 transition-all duration-300 transform hover:scale-105"
              >
                <div className="text-4xl mb-2">{achievement.icon}</div>
                <div className="text-4xl font-bold text-white mb-2">{achievement.number}</div>
                <div className="text-blue-100 text-sm font-medium">{achievement.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default FeaturesSection4;

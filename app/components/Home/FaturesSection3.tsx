"use client"
import React, { useState, useEffect } from 'react';

const FeaturesSection3 = () => {
  const [activeCard, setActiveCard] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
    const interval = setInterval(() => {
      setActiveCard((prev) => (prev + 1) % 4);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const processSteps = [
    {
      number: '01',
      title: 'Discovery & Strategy',
      description: 'We dive deep into your business needs, market, and goals to create a tailored strategy.',
      icon: '🔍',
      color: 'from-blue-500 to-cyan-500',
    },
    {
      number: '02',
      title: 'Design & Prototyping',
      description: 'Crafting beautiful, intuitive interfaces with wireframes and interactive prototypes.',
      icon: '🎨',
      color: 'from-purple-500 to-pink-500',
    },
    {
      number: '03',
      title: 'Development & Testing',
      description: 'Building robust solutions with clean code, rigorous testing, and quality assurance.',
      icon: '💻',
      color: 'from-green-500 to-emerald-500',
    },
    {
      number: '04',
      title: 'Launch & Support',
      description: 'Deploying your product successfully and providing ongoing maintenance and support.',
      icon: '🚀',
      color: 'from-orange-500 to-red-500',
    },
  ];

  const benefits = [
    { icon: '⚡', title: 'Fast Turnaround', stat: '2-4 Weeks', desc: 'From concept to launch' },
    { icon: '💰', title: 'Cost Effective', stat: 'Save 40%', desc: 'Compared to in-house teams' },
    { icon: '🎯', title: 'High Quality', stat: '100%', desc: 'Client satisfaction rate' },
    { icon: '🌍', title: 'Global Reach', stat: '24/7', desc: 'Support worldwide' },
  ];

  const teamStats = [
    { label: 'Expert Developers', value: '25+' },
    { label: 'Projects Completed', value: '150+' },
    { label: 'Happy Clients', value: '80+' },
    { label: 'Years Experience', value: '10+' },
  ];

  return (
    <div className="relative bg-gradient-to-b from-gray-50 to-white py-20 lg:py-32 overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Floating particles */}
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-2 h-2 bg-blue-400 rounded-full opacity-20"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animation: `float ${3 + Math.random() * 2}s ease-in-out infinite`,
              animationDelay: `${Math.random() * 2}s`,
            }}
          />
        ))}

        {/* Gradient orbs */}
        <div className="absolute top-1/4 right-0 w-96 h-96 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full blur-3xl opacity-10 animate-blob"></div>
        <div className="absolute bottom-1/4 left-0 w-96 h-96 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full blur-3xl opacity-10 animate-blob animation-delay-2000"></div>
      </div>

      <style jsx>{`
        @keyframes blob {
          0%, 100% {
            transform: translate(0, 0) scale(1);
          }
          25% {
            transform: translate(20px, -20px) scale(1.1);
          }
          50% {
            transform: translate(-20px, 20px) scale(0.9);
          }
          75% {
            transform: translate(20px, 20px) scale(1.05);
          }
        }
        .animate-blob {
          animation: blob 10s ease-in-out infinite;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        @keyframes float {
          0%, 100% {
            transform: translateY(0) rotate(0deg);
          }
          50% {
            transform: translateY(-20px) rotate(180deg);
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
        .animate-slide-up {
          animation: slideUp 0.6s ease-out forwards;
        }
        @keyframes scaleIn {
          from {
            transform: scale(0.8);
            opacity: 0;
          }
          to {
            transform: scale(1);
            opacity: 1;
          }
        }
        .animate-scale-in {
          animation: scaleIn 0.5s ease-out forwards;
        }
        @keyframes pulse-ring {
          0% {
            transform: scale(1);
            opacity: 1;
          }
          100% {
            transform: scale(1.5);
            opacity: 0;
          }
        }
        .animate-pulse-ring {
          animation: pulse-ring 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
        }
      `}</style>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className={`text-center mb-16 ${isVisible ? 'animate-slide-up' : 'opacity-0'}`}>
          <div className="inline-block mb-4">
            <span className="text-sm font-semibold text-blue-600 uppercase tracking-wider bg-blue-100 px-4 py-2 rounded-full">
              Our Process
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-4">
            How We{' '}
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Deliver Excellence
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            A proven process that transforms your ideas into digital success stories
          </p>
        </div>

        {/* Process Steps - Auto rotating cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {processSteps.map((step, index) => (
            <div
              key={index}
              className={`relative group transition-all duration-500 ${
                activeCard === index
                  ? 'scale-105 z-10 animate-scale-in'
                  : 'opacity-70 hover:opacity-100'
              }`}
              onMouseEnter={() => setActiveCard(index)}
            >
              {/* Card */}
              <div className="relative bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 overflow-hidden">
                {/* Gradient overlay */}
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${step.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}
                ></div>

                {/* Content */}
                <div className="relative z-10">
                  {/* Icon */}
                  <div className="relative mb-4">
                    <div className="text-6xl mb-2 transform group-hover:scale-110 transition-transform duration-300">
                      {step.icon}
                    </div>
                    <div className="text-sm font-bold text-gray-400">{step.number}</div>
                    {activeCard === index && (
                      <div className="absolute -inset-2 rounded-full border-4 border-blue-500 animate-pulse-ring"></div>
                    )}
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors">
                    {step.title}
                  </h3>

                  {/* Description */}
                  <p className="text-gray-600 text-sm leading-relaxed">{step.description}</p>
                </div>

                {/* Connecting line */}
                {index < processSteps.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-3 w-6 h-0.5 bg-gradient-to-r from-blue-400 to-purple-400 transform -translate-y-1/2 z-20"></div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Benefits Section */}
        <div className="mb-20">
          <div className={`grid grid-cols-2 lg:grid-cols-4 gap-6 ${isVisible ? 'animate-slide-up' : 'opacity-0'}`} style={{ animationDelay: '0.2s' }}>
            {benefits.map((benefit, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-white to-gray-50 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100 group"
              >
                <div className="text-5xl mb-3 transform group-hover:scale-110 transition-transform duration-300">
                  {benefit.icon}
                </div>
                <div className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-2">
                  {benefit.stat}
                </div>
                <h4 className="text-lg font-semibold text-gray-900 mb-1">{benefit.title}</h4>
                <p className="text-sm text-gray-500">{benefit.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Team Stats Section */}
        
      </div>
    </div>
  );
};

export default FeaturesSection3;

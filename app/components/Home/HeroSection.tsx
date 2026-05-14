"use client"
import React from 'react'

const HeroSection = () => {
  // Tech-related code snippets for the background
  const codeSnippets = [
    { line: 'const innovation = () => {', indent: 0 },
    { line: '  return cuttingEdge();', indent: 1 },
    { line: '}', indent: 0 },
    { line: '', indent: 0 },
    { line: 'function createDigital() {', indent: 0 },
    { line: '  build.exceptional();', indent: 1 },
    { line: '}', indent: 0 },
    { line: '', indent: 0 },
    { line: '<CyberLoomIT />', indent: 0 },
  ];

  return (
    <section className="relative bg-gradient-to-br from-blue-50 via-white to-purple-50 py-20 lg:py-32 overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Code snippets animation */}
        <div className="absolute top-10 right-10 w-80 opacity-5 animate-pulse">
          <div className="bg-blue-900 rounded-lg p-4 font-mono text-sm">
            {codeSnippets.map((code, i) => (
              <div key={i} style={{ marginLeft: `${code.indent * 20}px` }} className="text-blue-400">
                {code.line}
              </div>
            ))}
          </div>
        </div>

        {/* Circuit board pattern */}
        <svg className="absolute bottom-0 left-0 w-full h-64 opacity-5" viewBox="0 0 1200 300">
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <circle cx="20" cy="20" r="1" fill="currentColor" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
          <path d="M0,150 Q150,50 300,150 T600,150 T900,150 T1200,150" stroke="currentColor" strokeWidth="2" fill="none" />
          <path d="M0,100 Q200,200 400,100" stroke="currentColor" strokeWidth="2" fill="none" />
        </svg>

        {/* Floating tech icons */}
        <div className="absolute top-20 left-10 text-6xl opacity-10 animate-bounce" style={{ animationDuration: '3s' }}>
          {'</>'}
        </div>
        <div className="absolute bottom-32 right-20 text-5xl opacity-10 animate-pulse" style={{ animationDelay: '1s' }}>
          ⚡
        </div>
        <div className="absolute top-1/3 left-1/4 text-4xl opacity-10 animate-bounce" style={{ animationDuration: '4s', animationDelay: '0.5s' }}>
          {'{}'}
        </div>

        {/* Gradient orbs */}
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-blue-400 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob"></div>
        <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-purple-400 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob" style={{ animationDelay: '2s' }}></div>
      </div>

      <style jsx>{`
        @keyframes blob {
          0% {
            transform: translate(0px, 0px) scale(1);
          }
          33% {
            transform: translate(30px, -50px) scale(1.1);
          }
          66% {
            transform: translate(-20px, 20px) scale(0.9);
          }
          100% {
            transform: translate(0px, 0px) scale(1);
          }
        }
        .animate-blob {
          animation: blob 7s infinite;
        }
        @keyframes float {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-20px);
          }
        }
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
      `}</style>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center">
          {/* Decorative element */}
          <div className="inline-block mb-8">
            <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-md border border-blue-100">
              <span className="text-2xl">🚀</span>
              <span className="text-sm font-semibold text-blue-600">Cutting-Edge Technology</span>
            </div>
          </div>

          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-gray-900 mb-6 animate-fade-in-down">
            Welcome to
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent block mt-2">
              CyberLoomIT
            </span>
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-600 mb-8 max-w-3xl mx-auto animate-slide-in-right">
            We craft exceptional digital experiences that drive your business forward. 
            From concept to deployment, we bring your vision to life.
          </p>

          {/* Feature Pills */}
          <div className="flex flex-wrap justify-center gap-3 mb-10">
            <span className="px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-sm font-medium">
              Web Development
            </span>
            <span className="px-4 py-2 bg-purple-100 text-purple-700 rounded-full text-sm font-medium">
              Mobile Apps
            </span>
            <span className="px-4 py-2 bg-indigo-100 text-indigo-700 rounded-full text-sm font-medium">
              UI/UX Design
            </span>
            <span className="px-4 py-2 bg-pink-100 text-pink-700 rounded-full text-sm font-medium">
              Cloud Solutions
            </span>
          </div>

          {/* <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-4 rounded-full text-lg font-semibold hover:from-blue-700 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl">
              Get Started
            </button>
            <button className="border-2 border-gray-300 text-gray-700 px-8 py-4 rounded-full text-lg font-semibold hover:border-blue-600 hover:text-blue-600 transition-all duration-300 bg-white hover:bg-blue-50">
              View Portfolio
            </button>
          </div> */}
        </div>
      </div>

      {/* Animated code brackets at the bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-32 overflow-hidden">
        <div className="flex items-end justify-center gap-12 text-9xl opacity-5">
          <span className="animate-float">{'{'}</span>
          <span className="animate-float" style={{ animationDelay: '1s' }}>{'}'}</span>
        </div>
      </div>
    </section>
  )
}

export default HeroSection
'use client';

import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';

export default function TeamPage() {
  const [isVisible, setIsVisible] = useState(false);
  const [visibleSections, setVisibleSections] = useState<Set<string>>(new Set());
  const [hoveredMember, setHoveredMember] = useState<string | null>(null);
  const sectionRefs = useRef<{ [key: string]: HTMLDivElement | null }>({});

  useEffect(() => {
    setIsVisible(true);
    
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisibleSections(prev => new Set([...prev, entry.target.id]));
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    );

    Object.values(sectionRefs.current).forEach((ref) => {
      if (ref) observer.observe(ref);
    });

    return () => observer.disconnect();
  }, []);

  const teamMembers = [
    {
      id: 'sarah-johnson',
      name: 'Sarah Johnson',
      role: 'CEO & Founder',
      department: 'Leadership',
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop&crop=face',
      description: 'Visionary leader with 10+ years of experience in tech innovation and digital transformation.',
      expertise: ['Strategy', 'Leadership', 'Business Development'],
      social: {
        linkedin: '#',
        twitter: '#',
        email: 'sarah@cyberloom.com'
      },
      gradient: 'from-blue-500 to-cyan-500',
      bgGradient: 'from-blue-50 to-cyan-50'
    },
    {
      id: 'michael-chen',
      name: 'Michael Chen',
      role: 'Lead Developer',
      department: 'Engineering',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face',
      description: 'Full-stack expert specializing in modern web technologies, cloud solutions, and scalable architectures.',
      expertise: ['React', 'Node.js', 'Cloud Architecture'],
      social: {
        linkedin: '#',
        github: '#',
        email: 'michael@cyberloom.com'
      },
      gradient: 'from-purple-500 to-pink-500',
      bgGradient: 'from-purple-50 to-pink-50'
    },
    {
      id: 'emily-rodriguez',
      name: 'Emily Rodriguez',
      role: 'Creative Director',
      department: 'Design',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop&crop=face',
      description: 'Creative designer focused on user-centered design, brand identity, and exceptional user experiences.',
      expertise: ['UI/UX Design', 'Branding', 'Prototyping'],
      social: {
        linkedin: '#',
        dribbble: '#',
        email: 'emily@cyberloom.com'
      },
      gradient: 'from-pink-500 to-rose-500',
      bgGradient: 'from-pink-50 to-rose-50'
    },
    {
      id: 'david-kim',
      name: 'David Kim',
      role: 'Project Manager',
      department: 'Operations',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop&crop=face',
      description: 'Experienced PM ensuring smooth project delivery, client satisfaction, and team coordination.',
      expertise: ['Agile', 'Scrum', 'Client Relations'],
      social: {
        linkedin: '#',
        twitter: '#',
        email: 'david@cyberloom.com'
      },
      gradient: 'from-indigo-500 to-blue-500',
      bgGradient: 'from-indigo-50 to-blue-50'
    },
    {
      id: 'james-wilson',
      name: 'James Wilson',
      role: 'Senior Developer',
      department: 'Engineering',
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop&crop=face',
      description: 'Passionate developer with expertise in building robust, scalable applications and APIs.',
      expertise: ['Python', 'Django', 'API Development'],
      social: {
        linkedin: '#',
        github: '#',
        email: 'james@cyberloom.com'
      },
      gradient: 'from-green-500 to-emerald-500',
      bgGradient: 'from-green-50 to-emerald-50'
    },
    {
      id: 'sophia-martinez',
      name: 'Sophia Martinez',
      role: 'UX Designer',
      department: 'Design',
      image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&h=400&fit=crop&crop=face',
      description: 'User experience specialist dedicated to creating intuitive and accessible digital products.',
      expertise: ['User Research', 'Wireframing', 'Usability Testing'],
      social: {
        linkedin: '#',
        behance: '#',
        email: 'sophia@cyberloom.com'
      },
      gradient: 'from-orange-500 to-red-500',
      bgGradient: 'from-orange-50 to-red-50'
    },
    {
      id: 'robert-taylor',
      name: 'Robert Taylor',
      role: 'DevOps Engineer',
      department: 'Engineering',
      image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&h=400&fit=crop&crop=face',
      description: 'Infrastructure expert focused on automation, CI/CD pipelines, and cloud infrastructure management.',
      expertise: ['Docker', 'Kubernetes', 'AWS'],
      social: {
        linkedin: '#',
        github: '#',
        email: 'robert@cyberloom.com'
      },
      gradient: 'from-teal-500 to-cyan-500',
      bgGradient: 'from-teal-50 to-cyan-50'
    },
    {
      id: 'olivia-brown',
      name: 'Olivia Brown',
      role: 'Marketing Manager',
      department: 'Marketing',
      image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&h=400&fit=crop&crop=face',
      description: 'Digital marketing strategist driving brand growth through innovative campaigns and data-driven insights.',
      expertise: ['SEO', 'Content Strategy', 'Analytics'],
      social: {
        linkedin: '#',
        twitter: '#',
        email: 'olivia@cyberloom.com'
      },
      gradient: 'from-violet-500 to-purple-500',
      bgGradient: 'from-violet-50 to-purple-50'
    },
  ];

  const departments = Array.from(new Set(teamMembers.map(member => member.department)));

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-50">
      {/* Hero Section */}
      <section className="relative py-20 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/10 via-purple-600/10 to-pink-600/10"></div>
        <div className="absolute inset-0">
          <div className="absolute top-20 left-10 w-72 h-72 bg-blue-400 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob"></div>
          <div className="absolute top-40 right-10 w-72 h-72 bg-purple-400 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-2000"></div>
          <div className="absolute -bottom-8 left-1/2 w-72 h-72 bg-pink-400 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-4000"></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className={`text-center transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
              Meet Our{' '}
              <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                Amazing Team
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 max-w-4xl mx-auto mb-8">
              We are a diverse group of passionate professionals dedicated to delivering 
              exceptional digital experiences and driving innovation in every project.
            </p>
          </div>
        </div>
      </section>

      {/* Team Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamMembers.map((member, index) => {
              const isVisible = visibleSections.has(member.id);
              const isHovered = hoveredMember === member.id;
              
              return (
                <div
                  key={member.id}
                  id={member.id}
                  ref={(el) => { sectionRefs.current[member.id] = el; }}
                  className={`group relative transition-all duration-700 transform ${
                    isVisible
                      ? 'opacity-100 translate-y-0 scale-100'
                      : 'opacity-0 translate-y-10 scale-95'
                  }`}
                  style={{ transitionDelay: `${index * 100}ms` }}
                  onMouseEnter={() => setHoveredMember(member.id)}
                  onMouseLeave={() => setHoveredMember(null)}
                >
                  {/* Card */}
                  <div className={`relative bg-white rounded-3xl p-6 shadow-lg transition-all duration-500 transform overflow-hidden h-full border-2 ${
                    isHovered 
                      ? `scale-105 -translate-y-2 shadow-2xl ${member.gradient.includes('blue') ? 'border-blue-300' : member.gradient.includes('purple') ? 'border-purple-300' : member.gradient.includes('pink') ? 'border-pink-300' : 'border-gray-300'}`
                      : 'border-gray-100 scale-100'
                  }`}>
                      {/* Gradient Background on Hover */}
                      <div className={`absolute inset-0 bg-gradient-to-br ${member.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-500`}></div>
                    
                    {/* Image Container */}
                    <div className="relative z-10 mb-6">
                      <div className={`relative w-32 h-32 mx-auto rounded-full overflow-hidden ring-4 ring-white shadow-xl transform transition-all duration-500 ${
                        isHovered ? 'scale-110 ring-8' : 'scale-100'
                      }`}
                      style={{
                        boxShadow: isHovered ? `0 0 30px ${member.gradient.split(' ')[1] === 'from-blue-500' ? 'rgba(59, 130, 246, 0.5)' : member.gradient.split(' ')[1] === 'from-purple-500' ? 'rgba(168, 85, 247, 0.5)' : 'rgba(236, 72, 153, 0.5)'}` : '0 10px 25px rgba(0,0,0,0.1)'
                      }}>
                        <Image
                          src={member.image}
                          alt={member.name}
                          fill
                          sizes="(max-width: 768px) 128px, 128px"
                          className={`object-cover transition-transform duration-700 ${
                            isHovered ? 'scale-125' : 'scale-100'
                          }`}
                          unoptimized
                        />
                        {/* Overlay Gradient */}
                        <div className={`absolute inset-0 bg-gradient-to-t ${member.gradient} opacity-0 group-hover:opacity-20 transition-opacity duration-500`}></div>
                      </div>
                      
                      {/* Floating Badge */}
                      <div className={`absolute -bottom-2 left-1/2 transform -translate-x-1/2 bg-gradient-to-r ${member.gradient} text-white px-4 py-1 rounded-full text-xs font-semibold shadow-lg transition-all duration-500 ${
                        isHovered ? 'scale-110 opacity-100' : 'scale-90 opacity-90'
                      }`}>
                        {member.department}
                      </div>
                    </div>

                    {/* Content */}
                    <div className="relative z-10 text-center">
                      <h3 className={`text-xl font-bold mb-1 transition-all duration-300 ${
                        isHovered ? `bg-gradient-to-r ${member.gradient} bg-clip-text text-transparent` : 'text-gray-900'
                      }`}>
                        {member.name}
                      </h3>
                      <p className="text-sm text-gray-600 mb-3 font-medium">{member.role}</p>
                      <p className="text-sm text-gray-500 mb-4 line-clamp-2">{member.description}</p>

                      {/* Expertise Tags */}
                      <div className="flex flex-wrap gap-2 justify-center mb-4">
                        {member.expertise.slice(0, 2).map((skill, idx) => (
                          <span
                            key={idx}
                            className={`px-3 py-1 text-xs font-medium rounded-full transition-all duration-300 ${
                              isHovered
                                ? `bg-gradient-to-r ${member.gradient} text-white shadow-md`
                                : 'bg-gray-100 text-gray-700'
                            }`}
                            style={{ transitionDelay: `${idx * 50}ms` }}
                          >
                            {skill}
                          </span>
                        ))}
                      </div>

                      {/* Social Links */}
                      <div className={`flex justify-center gap-3 transition-all duration-500 ${
                        isHovered ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                      }`}>
                        {member.social.linkedin && (
                          <a
                            href={member.social.linkedin}
                            className={`w-8 h-8 rounded-full bg-gradient-to-r ${member.gradient} text-white flex items-center justify-center hover:scale-110 transition-transform duration-300 shadow-md`}
                            onClick={(e) => e.stopPropagation()}
                          >
                            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                              <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                            </svg>
                          </a>
                        )}
                        {member.social.github && (
                          <a
                            href={member.social.github}
                            className={`w-8 h-8 rounded-full bg-gradient-to-r ${member.gradient} text-white flex items-center justify-center hover:scale-110 transition-transform duration-300 shadow-md`}
                            onClick={(e) => e.stopPropagation()}
                          >
                            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                              <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                            </svg>
                          </a>
                        )}
                        {member.social.twitter && (
                          <a
                            href={member.social.twitter}
                            className={`w-8 h-8 rounded-full bg-gradient-to-r ${member.gradient} text-white flex items-center justify-center hover:scale-110 transition-transform duration-300 shadow-md`}
                            onClick={(e) => e.stopPropagation()}
                          >
                            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                              <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
                            </svg>
                          </a>
                        )}
                        {member.social.email && (
                          <a
                            href={`mailto:${member.social.email}`}
                            className={`w-8 h-8 rounded-full bg-gradient-to-r ${member.gradient} text-white flex items-center justify-center hover:scale-110 transition-transform duration-300 shadow-md`}
                            onClick={(e) => e.stopPropagation()}
                          >
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                            </svg>
                          </a>
                        )}
                      </div>
                    </div>

                    {/* Decorative Elements */}
                    <div className={`absolute top-4 right-4 w-20 h-20 bg-gradient-to-br ${member.gradient} rounded-full opacity-0 group-hover:opacity-10 blur-2xl transition-opacity duration-500`}></div>
                    <div className={`absolute bottom-4 left-4 w-16 h-16 bg-gradient-to-br ${member.gradient} rounded-full opacity-0 group-hover:opacity-10 blur-xl transition-opacity duration-500`}></div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-purple-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { number: teamMembers.length, label: 'Team Members', icon: '👥' },
              { number: departments.length, label: 'Departments', icon: '🏢' },
              { number: '50+', label: 'Projects', icon: '🚀' },
              { number: '100%', label: 'Dedication', icon: '❤️' }
            ].map((stat, index) => (
              <div
                key={stat.label}
                className="text-center text-white"
              >
                <div className="text-4xl mb-2">{stat.icon}</div>
                <div className="text-4xl md:text-5xl font-bold mb-2">{stat.number}</div>
                <div className="text-blue-100">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 rounded-3xl p-12 text-center shadow-2xl transform hover:scale-105 transition-all duration-300">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Want to Join Our Team?
            </h2>
            <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
              We're always looking for talented individuals who are passionate about technology and innovation.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/careers"
                className="bg-white text-blue-600 px-8 py-4 rounded-full text-lg font-semibold hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 shadow-lg"
              >
                View Open Positions
              </a>
              <a
                href="/contact"
                className="border-2 border-white text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-white hover:text-blue-600 transition-all duration-300"
              >
                Contact Us
              </a>
            </div>
          </div>
        </div>
      </section>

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
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        .animation-delay-4000 {
          animation-delay: 4s;
        }
      `}</style>
    </div>
  );
}


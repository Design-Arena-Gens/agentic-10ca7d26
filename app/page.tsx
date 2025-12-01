'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';

export default function Home() {
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

  const services = [
    {
      title: 'UI Design',
      description: 'Crafting pixel-perfect interfaces that merge aesthetics with functionality',
      icon: '🎨',
    },
    {
      title: 'UX Research',
      description: 'Data-driven insights that transform user behavior into design excellence',
      icon: '🔍',
    },
    {
      title: 'Prototyping',
      description: 'Interactive experiences that bring your vision to life before development',
      icon: '⚡',
    },
    {
      title: 'Design Systems',
      description: 'Scalable frameworks that ensure consistency across all touchpoints',
      icon: '🎯',
    },
  ];

  const projects = [
    {
      name: 'FinTech Dashboard',
      category: 'Financial Technology',
      color: 'from-electric-blue to-blue-600',
    },
    {
      name: 'Healthcare App',
      category: 'Medical Technology',
      color: 'from-vivid-purple to-purple-600',
    },
    {
      name: 'E-Commerce Platform',
      category: 'Retail',
      color: 'from-neon-green to-green-600',
    },
  ];

  return (
    <main className="min-h-screen">
      {/* Navigation */}
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className="fixed top-0 w-full z-50 glass-effect"
      >
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <motion.div
            className="text-2xl font-bold gradient-text from-electric-blue to-vivid-purple"
            whileHover={{ scale: 1.05 }}
          >
            Nexus
          </motion.div>
          <div className="flex gap-8">
            {['Work', 'Services', 'About', 'Contact'].map((item, i) => (
              <motion.a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="text-gray-300 hover:text-white transition-colors"
                whileHover={{ y: -2 }}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
              >
                {item}
              </motion.a>
            ))}
          </div>
        </div>
      </motion.nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden noise-texture">
        <div className="absolute inset-0 bg-mesh-gradient"></div>

        {/* Animated background elements */}
        <motion.div
          className="absolute top-20 left-10 w-72 h-72 bg-electric-blue/20 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div
          className="absolute bottom-20 right-10 w-96 h-96 bg-vivid-purple/20 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />

        <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
          <motion.h1
            className="text-8xl md:text-9xl font-bold mb-6 leading-tight"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="gradient-text from-white to-gray-400">Design That</span>
            <br />
            <span className="gradient-text from-electric-blue via-vivid-purple to-neon-green text-glow">
              Transcends
            </span>
          </motion.h1>

          <motion.p
            className="text-xl md:text-2xl text-gray-400 mb-12 max-w-3xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            We craft digital experiences that captivate, engage, and convert.
            Award-winning UI/UX design for the next generation.
          </motion.p>

          <motion.div
            className="flex gap-6 justify-center"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <motion.button
              className="px-8 py-4 bg-electric-blue text-black font-semibold rounded-full hover:bg-electric-blue/90 transition-all"
              whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(0, 240, 255, 0.5)" }}
              whileTap={{ scale: 0.95 }}
            >
              View Our Work
            </motion.button>
            <motion.button
              className="px-8 py-4 glass-effect rounded-full font-semibold hover:bg-white/10 transition-all"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Get In Touch
            </motion.button>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center p-2">
            <motion.div
              className="w-1.5 h-1.5 bg-white rounded-full"
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          </div>
        </motion.div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-32 px-6 relative">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-20"
          >
            <h2 className="text-6xl md:text-7xl font-bold mb-6 gradient-text from-white to-gray-500">
              Our Expertise
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Comprehensive design solutions tailored to your unique challenges
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-6">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                onMouseEnter={() => setHoveredCard(index)}
                onMouseLeave={() => setHoveredCard(null)}
                className="glass-effect rounded-3xl p-8 hover:bg-white/10 transition-all cursor-pointer group"
                whileHover={{ y: -10 }}
              >
                <motion.div
                  className="text-6xl mb-4"
                  animate={{
                    rotate: hoveredCard === index ? 360 : 0,
                    scale: hoveredCard === index ? 1.1 : 1
                  }}
                  transition={{ duration: 0.6 }}
                >
                  {service.icon}
                </motion.div>
                <h3 className="text-3xl font-bold mb-3 group-hover:text-electric-blue transition-colors">
                  {service.title}
                </h3>
                <p className="text-gray-400 text-lg leading-relaxed">
                  {service.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section id="work" className="py-32 px-6 relative">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-20"
          >
            <h2 className="text-6xl md:text-7xl font-bold mb-6 gradient-text from-white to-gray-500">
              Featured Work
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Projects that pushed boundaries and delivered results
            </p>
          </motion.div>

          <div className="space-y-6">
            {projects.map((project, index) => (
              <motion.div
                key={project.name}
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                className="glass-effect rounded-3xl overflow-hidden cursor-pointer group"
                whileHover={{ scale: 1.02 }}
              >
                <div className="flex flex-col md:flex-row">
                  <div className={`w-full md:w-2/3 h-96 bg-gradient-to-br ${project.color} relative overflow-hidden`}>
                    <motion.div
                      className="absolute inset-0 bg-black/20"
                      whileHover={{ opacity: 0 }}
                      transition={{ duration: 0.4 }}
                    />
                  </div>
                  <div className="w-full md:w-1/3 p-10 flex flex-col justify-center">
                    <p className="text-electric-blue text-sm font-semibold mb-2 uppercase tracking-wider">
                      {project.category}
                    </p>
                    <h3 className="text-4xl font-bold mb-4 group-hover:text-electric-blue transition-colors">
                      {project.name}
                    </h3>
                    <p className="text-gray-400 mb-6">
                      A revolutionary approach to digital design that elevated user engagement by 250%
                    </p>
                    <motion.div
                      className="flex items-center text-white font-semibold"
                      whileHover={{ x: 10 }}
                    >
                      View Case Study
                      <span className="ml-2">→</span>
                    </motion.div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-32 px-6 relative">
        <div className="max-w-7xl mx-auto">
          <div className="glass-effect rounded-3xl p-16">
            <div className="grid md:grid-cols-4 gap-12 text-center">
              {[
                { number: '150+', label: 'Projects Delivered' },
                { number: '50+', label: 'Happy Clients' },
                { number: '15', label: 'Design Awards' },
                { number: '99%', label: 'Client Satisfaction' },
              ].map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                >
                  <div className="text-6xl font-bold gradient-text from-electric-blue to-vivid-purple mb-3">
                    {stat.number}
                  </div>
                  <div className="text-gray-400 text-lg">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-32 px-6 relative">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-6xl md:text-7xl font-bold mb-6">
              <span className="gradient-text from-white to-gray-500">Let's Create</span>
              <br />
              <span className="gradient-text from-electric-blue to-vivid-purple text-glow">
                Something Amazing
              </span>
            </h2>
            <p className="text-xl text-gray-400 mb-12 max-w-2xl mx-auto">
              Ready to transform your digital presence? Let's discuss your project.
            </p>

            <motion.button
              className="px-12 py-5 bg-gradient-to-r from-electric-blue to-vivid-purple text-white text-lg font-semibold rounded-full hover:shadow-2xl transition-all"
              whileHover={{ scale: 1.05, boxShadow: "0 0 40px rgba(0, 240, 255, 0.6)" }}
              whileTap={{ scale: 0.95 }}
            >
              Start Your Project
            </motion.button>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 py-12 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="text-2xl font-bold gradient-text from-electric-blue to-vivid-purple">
              Nexus
            </div>
            <div className="flex gap-8 text-gray-400">
              {['Twitter', 'Instagram', 'LinkedIn', 'Dribbble'].map((social) => (
                <motion.a
                  key={social}
                  href="#"
                  className="hover:text-white transition-colors"
                  whileHover={{ y: -3 }}
                >
                  {social}
                </motion.a>
              ))}
            </div>
            <div className="text-gray-400 text-sm">
              © 2025 Nexus Design Studio. All rights reserved.
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}

'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

const Services = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  const services = [
    {
      title: '3D Web Experiences',
      description: 'Fully immersive 3D websites that engage users like never before. From product showcases to virtual environments, we bring depth to the digital world.',
      gradient: 'from-purple-600 to-primary',
      features: ['WebGL Integration', 'Three.js Mastery', 'Optimized Performance', 'Cross-browser Support'],
    },
    {
      title: 'Advanced Animations',
      description: 'Fluid, purposeful animations that guide users through your content. Every motion tells a story and enhances the user experience.',
      gradient: 'from-primary to-pink-500',
      features: ['Scroll Animations', 'Micro-interactions', 'Physics-based Motion', 'Gesture Controls'],
    },
    {
      title: 'Interactive Design',
      description: 'Interfaces that respond to user input in creative and intuitive ways. We make the web feel tactile and alive.',
      gradient: 'from-pink-500 to-purple-600',
      features: ['Custom Interactions', 'Real-time Feedback', 'Touch-optimized', 'Accessibility First'],
    },
  ]

  return (
    <section id="services" ref={ref} className="relative py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <h2 className="text-5xl md:text-6xl font-bold font-space mb-6">
            <span className="text-gradient">Our Services</span>
          </h2>
          <p className="text-xl text-white/70 max-w-3xl mx-auto">
            Transforming ideas into immersive digital experiences through cutting-edge technology and creative innovation
          </p>
        </motion.div>

        <div className="space-y-12">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              whileHover={{ scale: 1.02 }}
              className="glass-effect rounded-3xl overflow-hidden"
            >
              <div className="grid md:grid-cols-2 gap-8 p-8 md:p-12">
                <div className={index % 2 === 0 ? 'order-1' : 'order-2'}>
                  <motion.div
                    initial={{ scale: 0.8 }}
                    animate={isInView ? { scale: 1 } : {}}
                    transition={{ duration: 0.6, delay: index * 0.2 + 0.3 }}
                    className={`h-64 rounded-2xl bg-gradient-to-br ${service.gradient} flex items-center justify-center relative overflow-hidden`}
                  >
                    <motion.div
                      animate={{
                        rotate: [0, 360],
                        scale: [1, 1.2, 1],
                      }}
                      transition={{
                        duration: 20,
                        repeat: Infinity,
                        ease: 'linear',
                      }}
                      className="absolute inset-0 opacity-20"
                      style={{
                        background: 'radial-gradient(circle, rgba(255,255,255,0.3) 0%, transparent 70%)',
                      }}
                    />
                    <span className="text-8xl z-10">🚀</span>
                  </motion.div>
                </div>
                
                <div className={index % 2 === 0 ? 'order-2' : 'order-1'}>
                  <h3 className="text-3xl font-bold font-space mb-4 text-white">
                    {service.title}
                  </h3>
                  <p className="text-white/70 mb-6 leading-relaxed">
                    {service.description}
                  </p>
                  <ul className="space-y-3">
                    {service.features.map((feature, i) => (
                      <motion.li
                        key={feature}
                        initial={{ opacity: 0, x: -20 }}
                        animate={isInView ? { opacity: 1, x: 0 } : {}}
                        transition={{ delay: index * 0.2 + i * 0.1 + 0.5 }}
                        className="flex items-center gap-3 text-white/80"
                      >
                        <span className="w-2 h-2 rounded-full bg-gradient-to-r from-purple-500 to-primary" />
                        {feature}
                      </motion.li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Services

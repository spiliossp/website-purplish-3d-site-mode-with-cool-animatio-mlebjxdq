'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

const About = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  const features = [
    {
      title: '3D Innovation',
      description: 'Cutting-edge three-dimensional experiences that push the boundaries of web technology',
      icon: '🎨',
    },
    {
      title: 'Fluid Animations',
      description: 'Smooth, performant animations that captivate and engage your audience',
      icon: '✨',
    },
    {
      title: 'Interactive Design',
      description: 'Immersive interfaces that respond to user input in creative ways',
      icon: '🎯',
    },
    {
      title: 'Modern Stack',
      description: 'Built with the latest technologies for optimal performance and scalability',
      icon: '⚡',
    },
  ]

  return (
    <section id="about" ref={ref} className="relative py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <h2 className="text-5xl md:text-6xl font-bold font-space mb-6">
            <span className="text-gradient">About Our Vision</span>
          </h2>
          <p className="text-xl text-white/70 max-w-3xl mx-auto">
            We create digital experiences that exist at the intersection of art and technology,
            transforming ideas into stunning 3D realities that captivate and inspire.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ scale: 1.05, rotateY: 5 }}
              className="glass-effect p-8 rounded-2xl perspective-container"
            >
              <motion.div
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.6 }}
                className="text-6xl mb-4"
              >
                {feature.icon}
              </motion.div>
              <h3 className="text-2xl font-bold font-space mb-3 text-white">
                {feature.title}
              </h3>
              <p className="text-white/70 leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-20 text-center"
        >
          <div className="glass-effect p-12 rounded-3xl max-w-4xl mx-auto">
            <h3 className="text-3xl font-bold font-space mb-6 text-gradient">
              Our Philosophy
            </h3>
            <p className="text-lg text-white/80 leading-relaxed">
              Every pixel, every animation, every interaction is crafted with purpose.
              We believe in creating web experiences that don't just look good—they feel alive.
              Through innovative 3D techniques and thoughtful design, we bring your vision to life
              in ways that were previously impossible.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default About

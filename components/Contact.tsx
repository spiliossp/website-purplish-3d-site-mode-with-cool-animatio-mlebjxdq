'use client'

import { motion, useInView } from 'framer-motion'
import { useRef, useState } from 'react'

const Contact = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const [formState, setFormState] = useState({ name: '', email: '', message: '' })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('Form submitted:', formState)
  }

  return (
    <section id="contact" ref={ref} className="relative py-32 px-6">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-6xl font-bold font-space mb-6">
            <span className="text-gradient">Let's Create Together</span>
          </h2>
          <p className="text-xl text-white/70">
            Ready to bring your vision to life? Let's start a conversation.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="glass-effect rounded-3xl p-8 md:p-12"
        >
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <motion.div
                whileFocus={{ scale: 1.02 }}
                className="relative"
              >
                <label htmlFor="name" className="block text-white/80 mb-2 font-semibold">
                  Your Name
                </label>
                <input
                  type="text"
                  id="name"
                  value={formState.name}
                  onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                  className="w-full px-6 py-4 rounded-xl bg-white/5 border border-white/10 text-white placeholder-white/40 focus:outline-none focus:border-primary-light transition-all"
                  placeholder="John Doe"
                  required
                />
              </motion.div>

              <motion.div
                whileFocus={{ scale: 1.02 }}
                className="relative"
              >
                <label htmlFor="email" className="block text-white/80 mb-2 font-semibold">
                  Your Email
                </label>
                <input
                  type="email"
                  id="email"
                  value={formState.email}
                  onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                  className="w-full px-6 py-4 rounded-xl bg-white/5 border border-white/10 text-white placeholder-white/40 focus:outline-none focus:border-primary-light transition-all"
                  placeholder="john@example.com"
                  required
                />
              </motion.div>
            </div>

            <motion.div
              whileFocus={{ scale: 1.01 }}
              className="relative"
            >
              <label htmlFor="message" className="block text-white/80 mb-2 font-semibold">
                Your Message
              </label>
              <textarea
                id="message"
                value={formState.message}
                onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                rows={6}
                className="w-full px-6 py-4 rounded-xl bg-white/5 border border-white/10 text-white placeholder-white/40 focus:outline-none focus:border-primary-light transition-all resize-none"
                placeholder="Tell us about your project..."
                required
              />
            </motion.div>

            <motion.button
              type="submit"
              whileHover={{ scale: 1.05, boxShadow: '0 0 40px rgba(168, 85, 247, 0.8)' }}
              whileTap={{ scale: 0.95 }}
              className="w-full px-10 py-5 bg-gradient-to-r from-purple-600 to-primary rounded-xl text-white font-bold text-lg shadow-lg glow-purple"
            >
              Send Message
            </motion.button>
          </form>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-16 text-center"
        >
          <p className="text-white/60 mb-4">Or connect with us directly</p>
          <div className="flex justify-center gap-8">
            {['hello@purplish3d.com', '+1 (555) 123-4567'].map((contact, i) => (
              <motion.a
                key={contact}
                href={i === 0 ? `mailto:${contact}` : `tel:${contact}`}
                whileHover={{ scale: 1.1, color: '#a855f7' }}
                className="text-white/80 hover:text-primary-light transition-colors"
              >
                {contact}
              </motion.a>
            ))}
          </div>
        </motion.div>

        <motion.footer
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mt-20 pt-8 border-t border-white/10 text-center text-white/50"
        >
          <p>© 2024 Purplish 3D. Crafted with passion and innovation.</p>
        </motion.footer>
      </div>
    </section>
  )
}

export default Contact

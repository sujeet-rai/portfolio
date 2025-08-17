import { motion } from 'framer-motion'

export default function About() {
  return (
    <section className="px-6 py-24 max-w-4xl mx-auto text-center">
      <motion.h2
        className="text-3xl md:text-4xl font-bold mb-6"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        About Me
      </motion.h2>
      <motion.p
        className="text-gray-300 text-lg leading-relaxed max-w-2xl mx-auto"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        viewport={{ once: true }}
      >
        I’m a passionate professional with experience in digital marketing and SEO, currently diving into data analytics.
        I love solving real-world problems using data and building impactful digital experiences.
      </motion.p>
    </section>
  )
}

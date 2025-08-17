import { motion } from 'framer-motion'

export default function Contact() {
  return (
    <section className="px-6 py-24 bg-gray-800 text-center">
      <motion.h2
        className="text-3xl md:text-4xl font-bold mb-6"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        Get In Touch
      </motion.h2>
      <motion.p
        className="text-gray-300 mb-6"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        viewport={{ once: true }}
      >
        📧 Email: <a href="mailto:sujityuvi7@gmail.com" className="text-blue-400 hover:underline">sujityuvi7@gmail.com</a>
      </motion.p>
      <motion.a
        href="mailto:sujityuvi7@gmail.com"
        className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-full font-semibold transition-all shadow-lg"
        whileHover={{ scale: 1.05 }}
      >
        Say Hello
      </motion.a>
    </section>
  )
}

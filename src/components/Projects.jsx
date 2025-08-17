import { motion } from 'framer-motion'

const projects = [
  { title: '📊 Data Analytics Dashboard', tech: ['Python', 'Pandas', 'Matplotlib'], link: '#' },
  { title: '🌐 SEO Optimized Website', tech: ['WordPress', 'Google Analytics'], link: '#' },
  { title: '👕 Custom T-Shirt Store', tech: ['E-commerce'], link: '#' },
]

export default function Projects() {
  return (
    <section className="px-6 py-24 bg-gray-800">
      <motion.h2
        className="text-3xl md:text-4xl font-bold mb-10 text-center"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        Projects
      </motion.h2>

      <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {projects.map((proj, i) => (
          <motion.a
            key={i}
            href={proj.link}
            className="bg-gray-900 rounded-2xl p-6 shadow-lg hover:shadow-blue-500/50 transition-shadow cursor-pointer border border-white/5"
            whileHover={{ scale: 1.05 }}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: i * 0.15 }}
            viewport={{ once: true }}
          >
            <h3 className="text-xl font-semibold mb-2">{proj.title}</h3>
            <div className="flex flex-wrap gap-2 mb-4">
              {proj.tech.map((t) => (
                <span key={t} className="text-xs bg-gray-700/70 px-2 py-1 rounded-lg">{t}</span>
              ))}
            </div>
            <span className="text-blue-400 hover:underline">View Project</span>
          </motion.a>
        ))}
      </div>
    </section>
  )
}

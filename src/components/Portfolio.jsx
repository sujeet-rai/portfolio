import { motion } from 'framer-motion'
import { FaGithub, FaLinkedin, FaInstagram } from 'react-icons/fa'
import Typed from 'react-typed'

export default function Portfolio() {
  const roles = ['Data Analytics Enthusiast', 'Digital Marketer', 'SEO Specialist']

  return (
    <section className="flex flex-col items-center justify-center min-h-screen text-center px-6 relative">
      <div className="pt-24" /> {/* offset for navbar */}
      <motion.img
        src="/src/assets/profile.jpg"
        alt="Sujeet Rai Profile Picture"
        className="w-40 h-40 rounded-full border-4 border-blue-500 shadow-lg mb-6 object-cover"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ duration: 0.8 }}
        loading="lazy"
      />

      <motion.h1
        className="text-4xl md:text-6xl font-bold"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.3 }}
      >
        Hi, I'm Sujeet Rai 👋
      </motion.h1>

      <motion.p
        className="text-lg md:text-2xl text-blue-400 mt-4"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <Typed
          strings={roles}
          typeSpeed={60}
          backSpeed={40}
          backDelay={1200}
          loop
        />
      </motion.p>

      {/* Social Links */}
      <div className="flex gap-6 mt-6 text-2xl">
        <a href="https://github.com/sujeet-rai" target="_blank" rel="noreferrer" title="GitHub">
          <FaGithub className="hover:text-blue-400 transition-colors" />
        </a>
        <a href="https://www.linkedin.com/in/sujeet-rai-18080a248/" target="_blank" rel="noreferrer" title="LinkedIn">
          <FaLinkedin className="hover:text-blue-400 transition-colors" />
        </a>
        <a href="https://www.instagram.com/vampire_yuvi_/" target="_blank" rel="noreferrer" title="Instagram">
          <FaInstagram className="hover:text-blue-400 transition-colors" />
        </a>
      </div>
    </section>
  )
}

import { useState } from 'react';
import { motion } from 'framer-motion';

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const navItems = [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Projects', href: '#projects' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-gray-900/70 backdrop-blur-md border-b border-white/10">
      <nav className="max-w-6xl mx-auto flex items-center justify-between px-6 py-4">
        <a href="#home" className="font-bold tracking-wide text-xl">Sujeet<span className="text-blue-400">.</span></a>

        {/* Desktop */}
        <ul className="hidden md:flex items-center gap-8 text-sm">
          {navItems.map((item) => (
            <li key={item.href}>
              <a className="hover:text-blue-400 transition-colors" href={item.href}>{item.label}</a>
            </li>
          ))}
          <li>
            <a href="#contact" className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-full text-sm transition-colors">
              Hire Me
            </a>
          </li>
        </ul>

        {/* Mobile */}
        <button className="md:hidden border border-white/20 rounded-lg px-3 py-2" onClick={() => setOpen(!open)} aria-label="Toggle menu">
          ☰
        </button>
      </nav>

      {/* Mobile menu */}
      {open && (
        <motion.ul
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden px-6 pb-4 space-y-2"
        >
          {navItems.map((item) => (
            <li key={item.href}>
              <a className="block py-2 hover:text-blue-400" href={item.href} onClick={() => setOpen(false)}>{item.label}</a>
            </li>
          ))}
          <li>
            <a href="#contact" className="inline-block bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-full">
              Hire Me
            </a>
          </li>
        </motion.ul>
      )}
    </header>
  );
}

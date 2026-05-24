import { useEffect, useState } from 'react'
import { FiGithub, FiMail, FiMoon, FiSun } from 'react-icons/fi'
import { motion } from 'framer-motion'
import { useTheme } from '../hooks/useTheme'
import profileImage from '../assets/DIT-E-Canio-Romel-B_sablay-square.jpeg'

type NavbarProps = {
  projectTech: string[]
}

const navItems = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'certificates', label: 'Certificates' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
]

export default function Navbar({ projectTech }: NavbarProps) {
  const { theme, toggleTheme } = useTheme()
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrollActive, setScrollActive] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrollActive(window.scrollY > 20)
    handleScroll()
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header className={`fixed inset-x-0 top-0 z-50 border-b transition-all duration-500 backdrop-blur-xl ${scrollActive ? 'bg-white/95 shadow-xl border-slate-200/80 dark:bg-slate-950/95 dark:border-slate-700/80' : 'bg-white/95 shadow-sm border-slate-200/60 dark:bg-slate-950/95 dark:border-slate-700/70'}`}>
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 sm:px-10 lg:px-12">
        <a className="flex items-center gap-3 rounded-3xl border border-slate-200/70 bg-white/80 px-3 py-2 text-sm text-slate-950 shadow-sm shadow-slate-950/5 backdrop-blur-md dark:border-slate-700/70 dark:bg-slate-900/70 dark:text-slate-100" href="#home">
          <img src={profileImage} alt="Romel profile" className="h-10 w-10 rounded-full border border-sky-300/20" />
          <span className="font-semibold">Romel B.</span>
        </a>

        <nav className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => (
            <a key={item.id} href={`#${item.id}`} className="rounded-full px-4 py-2 text-sm text-slate-600 transition hover:bg-slate-100 hover:text-slate-950 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-slate-100">
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={toggleTheme}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-slate-200/80 bg-white/85 text-slate-900 shadow-sm shadow-slate-950/5 transition hover:border-sky-400/40 hover:text-sky-600 dark:border-slate-700/80 dark:bg-slate-900/80 dark:text-slate-100 dark:hover:text-sky-300"
            aria-label="Toggle theme"
          >
            <motion.div animate={{ rotate: theme === 'dark' ? 360 : 0 }} transition={{ duration: 0.6 }}>
              {theme === 'dark' ? <FiMoon size={20} /> : <FiSun size={20} />}
            </motion.div>
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((value) => !value)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-slate-200/80 bg-white/85 text-slate-900 shadow-sm shadow-slate-950/5 transition hover:border-sky-400/40 dark:border-slate-700/80 dark:bg-slate-900/80 dark:text-slate-100"
            aria-label="Toggle mobile menu"
          >
            <span className="sr-only">Toggle navigation</span>
            <span className={`block h-0.5 w-5 rounded-full bg-current transition ${menuOpen ? 'translate-y-0 rotate-45' : '-translate-y-1.5'}`} />
            <span className={`block h-0.5 w-5 rounded-full bg-current transition ${menuOpen ? 'opacity-0' : 'opacity-100'}`} />
            <span className={`block h-0.5 w-5 rounded-full bg-current transition ${menuOpen ? 'translate-y-0 -rotate-45' : 'translate-y-1.5'}`} />
          </button>
        </div>
      </div>

      <div className={`lg:hidden ${menuOpen ? 'block' : 'hidden'} border-t border-slate-200/80 bg-white/90 py-4 backdrop-blur-xl dark:border-slate-700/80 dark:bg-slate-950/90`}>
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-6 sm:px-10 lg:px-12">
          {navItems.map((item) => (
            <a key={item.id} href={`#${item.id}`} onClick={() => setMenuOpen(false)} className="rounded-2xl px-4 py-3 text-base text-slate-700 transition hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800">
              {item.label}
            </a>
          ))}
          <div className="mt-4 flex flex-wrap gap-2 text-sm text-slate-500 dark:text-slate-400">
            {projectTech.slice(0, 5).map((tech) => (
              <span key={tech} className="rounded-full border border-slate-200/80 bg-slate-100 px-3 py-2 dark:border-slate-700/80 dark:bg-slate-900/80">
                {tech}
              </span>
            ))}
          </div>
          <div className="mt-4 flex gap-3 text-slate-700 dark:text-slate-200">
            <a href="https://github.com/" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-2xl bg-slate-100 px-4 py-3 dark:bg-slate-900/80">
              <FiGithub /> GitHub
            </a>
            <a href="mailto:romel.canio@example.com" className="inline-flex items-center gap-2 rounded-2xl bg-slate-100 px-4 py-3 dark:bg-slate-900/80">
              <FiMail /> Contact
            </a>
          </div>
        </div>
      </div>
    </header>
  )
}

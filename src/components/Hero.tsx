import { motion } from 'framer-motion'
import { useState } from 'react'
import { FiArrowRight, FiBriefcase, FiMail, FiX } from 'react-icons/fi'
import { useTypingText } from '../hooks/useTypingText'
import profileImage from '../assets/DIT-E-Canio-Romel-B_sablay-square.jpeg'

const messages = ['Beginner Web Developer', 'Still Learning and Improving My Skills']

export default function Hero() {
  const { text } = useTypingText(messages, 120, 1500)
  const [isViewerOpen, setIsViewerOpen] = useState(false)

  return (
    <section className="grid gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
      <div className="space-y-6">
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="text-5xl font-semibold tracking-tight text-slate-950 dark:text-slate-100 sm:text-6xl"
        > 
          Hi, I’m Romel B. Canio
        </motion.h1>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="space-y-4 max-w-2xl"
        >
          <motion.p
            className="text-xl font-medium text-slate-700 dark:text-slate-300"
            animate={{ x: [0, 6, 0, -6, 0], rotate: [0, 1, 0, -1, 0] }}
            transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
          >
            <span className="rounded-3xl bg-sky-500/10 px-4 py-2 text-sky-700 shadow-sky-500/10 ring-1 ring-sky-200/70 dark:bg-sky-400/10 dark:text-sky-200 dark:ring-sky-400/20">
              {text}
            </span>
          </motion.p>
          <p className="text-base leading-8 text-slate-600 dark:text-slate-300">
            I build clean web experiences while learning modern frontend tools and collaboration workflows.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="flex flex-wrap gap-4"
        >
          <a href="#projects" className="inline-flex items-center gap-2 rounded-full bg-slate-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800">
            View Projects <FiArrowRight />
          </a>
          <a href="#contact" className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-950 transition hover:border-slate-400 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100">
            Contact Me <FiMail />
          </a>
          <button
            type="button"
            onClick={() => setIsViewerOpen(true)}
            className="inline-flex items-center gap-2 rounded-full border border-sky-300/80 bg-white px-5 py-3 text-sm font-semibold text-sky-700 transition hover:bg-sky-50 dark:bg-slate-800 dark:text-sky-200"
          >
            View Resume
          </button>
        </motion.div>

        {isViewerOpen ? (
          <div className="fixed inset-0 z-50 flex items-center justify-center:bg-black/60">
            <div className="relative mx-auto h-[90vh] w-[90vw] bg-white dark:bg-slate-900">
              <button
                onClick={() => setIsViewerOpen(false)}
                aria-label="Close resume viewer"
                className="absolute right-3 top-3 z-10 inline-flex items-center justify-center rounded-full bg-white p-2 shadow dark:bg-slate-800"
              >
                <FiX />
              </button>
              <iframe src="/resume.pdf" title="Resume" className="h-full w-full" />
            </div>
          </div>
        ) : null}

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="grid gap-4 rounded-[28px] border border-slate-200/80 bg-white/90 p-6 shadow-xl shadow-slate-900/5 dark:border-slate-700/70 dark:bg-slate-900/75"
        >
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm uppercase tracking-[0.28em] text-slate-500 dark:text-slate-400">Current status</p>
              <p className="mt-1 text-xl font-semibold text-slate-950 dark:text-slate-100">Beginner / Still Learning</p>
            </div>
            <div className="inline-flex items-center gap-2 rounded-3xl bg-slate-100 px-4 py-2 text-sm font-medium text-slate-900 dark:bg-slate-800 dark:text-slate-100">
              <FiBriefcase /> Web Development
            </div>
          </div>
          <p className="text-slate-600 dark:text-slate-300">
            Focusing on interactive websites, learning projects, and growth through GitHub collaboration and modern tooling.
          </p>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.9, delay: 0.3 }}
        className="relative mx-auto max-w-md lg:ml-auto"
      >
        <div className="absolute -left-8 top-10 h-24 w-24 rounded-full bg-sky-400/20 blur-3xl" />
        <div className="absolute -right-12 bottom-10 h-24 w-24 rounded-full bg-fuchsia-400/20 blur-3xl" />
        <figure className="glass-panel relative overflow-hidden px-6 py-8 text-center sm:px-8">
          <img src={profileImage} alt="Romel profile" className="mx-auto h-32 w-32 rounded-full border-4 border-white/90 object-cover shadow-2xl shadow-slate-900/10" />
          <figcaption className="mt-6 space-y-4">
            <p className="text-sm uppercase tracking-[0.4em] text-sky-500">Profile Snapshot</p>
            <h3 className="text-2xl font-semibold text-slate-950 dark:text-slate-100">Romel B. Canio</h3>
            <p className="text-slate-600 dark:text-slate-300">A beginner web developer building a thoughtful portfolio with modern UI/UX.</p>
          </figcaption>
        </figure>
      </motion.div>
    </section>
  )
}

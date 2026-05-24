import { motion } from 'framer-motion'
import { FiAward, FiCode, FiHeart } from 'react-icons/fi'
import SectionHeading from './SectionHeading'

export default function About() {
  return (
    <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
      <div>
        <SectionHeading
          subtitle="About"
          title="Passion for building web experiences"
          description="I enjoy creating responsive and user-friendly websites while learning modern frontend design concepts and improving my coding practices. My goal is to write cleaner code, develop better interfaces, and continue growing my knowledge through every project I build."
        />
        <div className="space-y-6 text-slate-600 dark:text-slate-300">
          <p>
            I&apos;m Romel, a beginner web developer focused on improving my skills with every project. My journey blends creativity with practical learning, and I enjoy turning ideas into websites that are both usable and attractive.
          </p>
          <p>
            I enjoy exploring programming languages and technologies such as HTML, CSS, JavaScript, React, GitHub, Supabase, and MySQL while gaining hands-on experience in web development.
          </p>
        </div>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        {[
          {
            icon: <FiCode size={22} />,
            label: 'Practice Projects',
            detail: 'Learning through small websites and UI experiments.',
          },
          {
            icon: <FiHeart size={22} />,
            label: 'Beginner-Friendly',
            detail: 'Designed to feel approachable while growing my skillset.',
          },
          {
            icon: <FiAward size={22} />,
            label: 'Continuous Growth',
            detail: 'Keeping a learning mindset with each new challenge.',
          },
          {
            icon: <FiCode size={22} />,
            label: 'React & TypeScript',
            detail: 'Building reusable components with modern tooling.',
          },
        ].map((card) => (
          <motion.article
            key={card.label}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.55 }}
            className="glass-panel p-6"
          >
            <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-3xl bg-sky-500/10 text-sky-500 dark:bg-sky-500/15 dark:text-sky-300">
              {card.icon}
            </div>
            <h3 className="text-lg font-semibold text-slate-950 dark:text-slate-100">{card.label}</h3>
            <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-300">{card.detail}</p>
          </motion.article>
        ))}
      </div>
    </div>
  )
}

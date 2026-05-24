import { motion } from 'framer-motion'
import SectionHeading from './SectionHeading'

const skills = [
  { name: 'HTML', level: 40 },
  { name: 'CSS', level: 45 },
  { name: 'JavaScript', level: 40 },
  { name: 'React', level: 25 },
  { name: 'TypeScript', level: 25 },
  { name: 'GitHub', level: 30 },
  { name: 'Supabase', level: 40 },
  { name: 'MySQL', level: 30 },
]

export default function Skills() {
  return (
    <div className="space-y-12">
      <SectionHeading
        subtitle="Skills"
        title="Core tools I&apos;m learning"
        description="A snapshot of the languages and platforms I use for web development work and practice projects."
      />
      <div className="grid gap-6 sm:grid-cols-2">
        {skills.map((skill) => (
          <motion.div
            key={skill.name}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.55 }}
            className="glass-panel p-6"
          >
            <div className="flex items-center justify-between gap-4">
              <div>
                <h3 className="text-lg font-semibold text-slate-950 dark:text-slate-100">{skill.name}</h3>
                <p className="mt-2 text-sm uppercase tracking-[0.32em] text-slate-500 dark:text-slate-400">Beginner / Still Learning</p>
              </div>
              <span className="rounded-full bg-slate-100 px-3 py-1 text-sm font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-200">
                {skill.level}%
              </span>
            </div>
            <div className="mt-6 h-3 rounded-full bg-slate-200/80 dark:bg-slate-700">
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: `${skill.level}%` }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 1.1, ease: 'easeOut' }}
                className="h-3 rounded-full bg-gradient-to-r from-sky-500 via-cyan-400 to-sky-400"
              />
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}

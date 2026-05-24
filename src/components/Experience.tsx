import { motion } from 'framer-motion'
import { FiBookOpen, FiCheckCircle } from 'react-icons/fi'
import SectionHeading from './SectionHeading'
import type { Experience } from '../types/portfolio'

type ExperienceProps = {
  experiences: Experience[]
}

export default function Experience({ experiences }: ExperienceProps) {
  return (
    <div className="space-y-8">
      <SectionHeading
        subtitle="Experience"
        title="Learning timeline and project milestones"
        description="A compact timeline of beginner experiences, project work, and certifications stored in Supabase."
      />
      <div className="space-y-6">
        {experiences.map((item, index) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, x: index % 2 === 0 ? -24 : 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.55 }}
            className="glass-panel p-6"
          >
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-sm uppercase tracking-[0.32em] text-sky-500">{item.date}</p>
                <h3 className="mt-3 text-xl font-semibold text-slate-950 dark:text-slate-100">{item.title}</h3>
                <p className="mt-2 text-sm font-medium text-slate-600 dark:text-slate-300">{item.company}</p>
              </div>
              <div className="inline-flex items-center gap-2 rounded-full bg-slate-100 px-4 py-2 text-sm font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-200">
                <FiCheckCircle /> Beginner Growth
              </div>
            </div>
            <p className="mt-5 text-slate-600 dark:text-slate-300">{item.description}</p>
            {item.certificateUrl ? (
              <a href={item.certificateUrl} target="_blank" rel="noreferrer" className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-sky-600 transition hover:text-sky-500">
                <FiBookOpen /> View attachment
              </a>
            ) : null}
          </motion.div>
        ))}
      </div>
    </div>
  )
}

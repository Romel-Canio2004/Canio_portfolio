import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { FiArrowRight, FiCode, FiExternalLink } from 'react-icons/fi'
import SectionHeading from './SectionHeading'
import type { Project } from '../types/portfolio'

const fallbackProjects: Project[] = [
  {
    id: 'p1',
    title: 'KaOne Click Ordering System',
    description: "Welcome to KaonOne, your premier destination for delicious food delivered right to your doorstep! We are passionate about bringing you the finest culinary experiences with exceptional service, making great food accessible to everyone in the comfort of their homes.",
    techStack: ['Html', 'Javascript', 'Css'],
    repoUrl: 'https://replit.com/@rbcaniostudent/Ordering-System',
    liveUrl: undefined,
    imageUrl: '/profile.svg',
  },
]

type ProjectsProps = {
  projects: Project[]
}

const renderHighlightedTitle = (title: string) => {
  const highlight = 'KaOne Click'
  const index = title.indexOf(highlight)

  if (index === -1) {
    return title
  }

  return (
    <>
      {title.slice(0, index)}
      <span className="text-sky-500">{highlight}</span>
      {title.slice(index + highlight.length)}
    </>
  )
}

export default function Projects({ projects }: ProjectsProps) {
  const [selectedTech, setSelectedTech] = useState('All')
  const items = useMemo(() => (projects.length ? projects : fallbackProjects), [projects])
  const techList = useMemo(() => ['All', ...Array.from(new Set(items.flatMap((project) => project.techStack)))], [items])
  const filtered = selectedTech === 'All' ? items : items.filter((project) => project.techStack.includes(selectedTech))

  return (
    <div className="space-y-10">
      <SectionHeading
        subtitle="Projects"
        title="Latest GitHub work and learning projects"
        description="Projects are fetched from GitHub automatically with filterable tech tags."
      />
      <div className="flex flex-wrap gap-3">
        {techList.map((tech) => (
          <button
            key={tech}
            type="button"
            onClick={() => setSelectedTech(tech)}
            className={`rounded-full border px-4 py-2 text-sm transition ${selectedTech === tech ? 'border-sky-500 bg-sky-500/10 text-sky-700 dark:border-sky-400 dark:bg-sky-400/15 dark:text-sky-200' : 'border-slate-300 bg-white text-slate-700 hover:border-slate-400 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'}`}
          >
            {tech}
          </button>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {filtered.map((project) => (
          <motion.article
            key={project.id}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.55 }}
            className="glass-panel overflow-hidden p-6"
          >
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-sm uppercase tracking-[0.32em] text-sky-500">Project</p>
                <h3 className="mt-3 text-xl font-semibold text-slate-950 dark:text-slate-100">{renderHighlightedTitle(project.title)}</h3>
              </div>
              <div className="grid h-14 w-14 place-items-center rounded-3xl bg-slate-100 dark:bg-slate-800">
                <FiCode className="text-sky-500" size={20} />
              </div>
            </div>
            <p className="mt-4 text-slate-600 dark:text-slate-300">{project.description}</p>
            <div className="mt-5 flex flex-wrap gap-2">
              {project.techStack.map((tech) => (
                <span key={tech} className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-200">
                  {tech}
                </span>
              ))}
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href={project.repoUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-slate-950 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-800">
                View Code <FiExternalLink />
              </a>
              {project.liveUrl ? (
                <a href={project.liveUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800">
                  Live Demo <FiArrowRight />
                </a>
              ) : null}
            </div>
          </motion.article>
        ))}
      </div>
    </div>
  )
}

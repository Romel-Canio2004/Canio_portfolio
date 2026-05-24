import { useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Certificates from './components/Certificates'
import Projects from './components/Projects'
import Experience from './components/Experience'
import Contact from './components/Contact'
import Footer from './components/Footer'
import ScrollTop from './components/ScrollTop'
import LoadingScreen from './components/LoadingScreen'
import { fetchCertificates, fetchExperiences } from './services/supabase'
import { fetchGithubProjects } from './services/github' // Fixed: changed from githubService to github
import type { Certificate, ExperienceItem, Project } from './types/portfolio'
import { fadeUp } from './animations/motion'

const defaultCertificates: Certificate[] = [
  {
    id: 'c1',
    title: 'Legacy Web Responsive Design V8',
    description: 'Completed the FreeCodeCamp Responsive Web Design certification, focusing on building responsive and mobile-friendly web interfaces.',
    date: '2025-04-5',
    link: 'https://www.freecodecamp.org/certification/fcc391eeb72-d7fc-49c3-bebe-797819ab043d/responsive-web-design',
    imageUrl: '',
  },
  {
    id: 'c2',
    title: 'JavaScript Algorithms and Data Structures',
    description: 'FreeCodeCamp certificate for writing algorithms and solving coding challenges in JavaScript.',
    date: '2026-05-01',
    link: 'https://www.freecodecamp.org/certification/fcc391eeb72-d7fc-49c3-bebe-797819ab043d/javascript-algorithms-and-data-structures-v8',
    imageUrl: '',
  },
  {
    id: 'c3',
    title: 'Front End Development Libraries',
    description: 'Completed the FreeCodeCamp Front End Development Libraries certification, focusing on creating dynamic and responsive user interfaces.',
    date: '2025-05-23',
    link: 'https://www.freecodecamp.org/certification/fcc391eeb72-d7fc-49c3-bebe-797819ab043d/front-end-development-libraries',
    imageUrl: '',
  },
]

const defaultExperiences: ExperienceItem[] = [
  {
    id: 'e1',
    title: 'Learning Project: Portfolio Website',
    company: 'Self-directed study',
    description: 'Designed and developed a beginner portfolio website using React, TypeScript, and Tailwind CSS.',
    date: '2026',
    certificateUrl: undefined,
  },
  {
    id: 'e2',
    title: 'Open Source Practice',
    company: 'GitHub learning',
    description: 'Contributed to starter projects, practiced version control, and built small web components.',
    date: '2025',
    certificateUrl: undefined,
  },
]

function App() {
  const [projects, setProjects] = useState<Project[]>([])
  const [certificates, setCertificates] = useState<Certificate[]>(defaultCertificates)
  const [experiences, setExperiences] = useState<ExperienceItem[]>(defaultExperiences)
  const [isLoading, setIsLoading] = useState(true)
  
  const activeProjectTech = useMemo(
    () => Array.from(new Set(projects.flatMap((project) => project.techStack))).slice(0, 6),
    [projects],
  )

  useEffect(() => {
    async function loadData() {
      setIsLoading(true)
      try {
        const [projectsData, certificatesData, experiencesData] = await Promise.all([
          fetchGithubProjects(),
          fetchCertificates(),
          fetchExperiences(),
        ])
        setProjects(projectsData)
        if (certificatesData.length) setCertificates(certificatesData)
        if (experiencesData.length) setExperiences(experiencesData)
      } catch (error) {
        console.error('Error loading data:', error)
      } finally {
        setIsLoading(false)
      }
    }

    loadData()
  }, [])

  return (
    <div className="relative overflow-hidden bg-slate-50 text-slate-950 transition-colors duration-500 dark:bg-slate-950 dark:text-slate-100">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-72 bg-gradient-to-b from-sky-400/20 via-transparent to-transparent" />
      <Navbar projectTech={activeProjectTech} />
      <main className="relative mx-auto flex min-h-screen max-w-7xl flex-col gap-20 px-6 pb-20 pt-6 md:px-10 lg:px-12">
        <AnimatePresence>{isLoading && <LoadingScreen />}</AnimatePresence>
        <motion.section
          id="home"
          className="pt-16"
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >
          <Hero />
        </motion.section>
        <motion.section
          id="about"
          className="pt-16"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease: 'easeOut', delay: 0.1 }}
        >
          <About />
        </motion.section>
        <motion.section
          id="skills"
          className="pt-16"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease: 'easeOut', delay: 0.15 }}
        >
          <Skills />
        </motion.section>
        <motion.section
          id="certificates"
          className="pt-16"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease: 'easeOut', delay: 0.2 }}
        >
          <Certificates certificates={certificates} />
        </motion.section>
        <motion.section
          id="projects"
          className="pt-16"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease: 'easeOut', delay: 0.25 }}
        >
          <Projects projects={projects} />
        </motion.section>
        <motion.section
          id="experience"
          className="pt-16"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease: 'easeOut', delay: 0.3 }}
        >
          <Experience experiences={experiences} />
        </motion.section>
        <motion.section
          id="contact"
          className="pt-16"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease: 'easeOut', delay: 0.35 }}
        >
          <Contact />
        </motion.section>
      </main>
      <Footer />
      <ScrollTop />
    </div>
  )
}

export default App
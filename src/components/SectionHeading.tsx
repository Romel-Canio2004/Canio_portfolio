import { motion } from 'framer-motion'
import { fadeUp } from '../animations/motion'

type SectionHeadingProps = {
  title: string
  subtitle: string
  description?: string
}

export default function SectionHeading({ title, subtitle, description }: SectionHeadingProps) {
  return (
    <motion.div variants={fadeUp} className="mb-8 max-w-3xl">
      <p className="text-sm uppercase tracking-[0.36em] text-sky-500">{subtitle}</p>
      <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-950 dark:text-slate-100 sm:text-4xl">{title}</h2>
      {description ? <p className="mt-3 text-slate-600 dark:text-slate-300">{description}</p> : null}
    </motion.div>
  )
}

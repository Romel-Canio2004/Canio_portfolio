import { motion } from 'framer-motion'
import { FiExternalLink } from 'react-icons/fi'
import SectionHeading from './SectionHeading'
import type { Certificate } from '../types/portfolio'

type CertificatesProps = {
  certificates: Certificate[]
}

export default function Certificates({ certificates }: CertificatesProps) {
  return (
    <div className="space-y-8">
      <SectionHeading
        subtitle="Certificates"
        title="Credentials and learning progress"
        description="A collection of certificates from online courses and learning platforms that I have completed to enhance my web development skills."
      />

      <div className="grid gap-6 md:grid-cols-2">
        {certificates.map((certificate) => (
          <motion.article
            key={certificate.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="glass-panel overflow-hidden p-6"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-sm uppercase tracking-[0.32em] text-sky-500">Certificate</p>
                <h3 className="mt-3 text-xl font-semibold text-slate-950 dark:text-slate-100">{certificate.title}</h3>
              </div>
              <span className="rounded-full bg-slate-100 px-3 py-2 text-xs font-semibold uppercase text-slate-700 dark:bg-slate-800 dark:text-slate-200">
                {certificate.date}
              </span>
            </div>

            {certificate.imageUrl ? (
              <div className="mt-6 overflow-hidden rounded-3xl border border-slate-200/80 bg-slate-50 dark:border-slate-700/70 dark:bg-slate-950">
                <img src={certificate.imageUrl} alt={certificate.title} className="h-56 w-full object-cover" />
              </div>
            ) : null}

            <p className="mt-6 text-sm leading-7 text-slate-600 dark:text-slate-300">{certificate.description}</p>
            <div className="mt-6 flex items-center gap-3">
              <a
                href={certificate.link}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-sm font-semibold text-sky-600 transition hover:text-sky-500 dark:text-sky-300"
              >
                View certificate <FiExternalLink />
              </a>
            </div>
          </motion.article>
        ))}
      </div>
    </div>
  )
}

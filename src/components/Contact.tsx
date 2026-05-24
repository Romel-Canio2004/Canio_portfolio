import { useState } from 'react'
import type { FormEvent } from 'react'
import { FiGithub, FiLinkedin, FiMail, FiSend } from 'react-icons/fi'
import SectionHeading from './SectionHeading'
import { supabase } from '../services/supabase'

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState<string | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setIsSubmitting(true)
    setStatus('Sending...')

    try {
      // Insert directly into Supabase
      const { data, error } = await supabase
        .from('contact_messages')
        .insert([
          {
            name: formData.name,
            email: formData.email,
            message: formData.message,
            created_at: new Date().toISOString(),
          },
        ])
        .select()

      if (error) {
        console.error('Supabase error:', error)
        setStatus(`Error: ${error.message}`)
      } else {
        console.log('Message saved:', data)
        setStatus('✅ Message sent successfully!')
        setFormData({ name: '', email: '', message: '' }) // Clear form
      }
    } catch (error) {
      console.error('Error:', error)
      setStatus('❌ Failed to send message. Check console for details.')
    } finally {
      setIsSubmitting(false)
      setTimeout(() => setStatus(null), 5000)
    }
  }

  return (
    <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
      <div>
        <SectionHeading
          subtitle="Contact"
          title="Let's connect and build something together"
          description="Send me a message about a project, collaboration, or learning opportunity."
        />
        <div className="glass-panel p-8 shadow-inner">
          <h3 className="text-2xl font-semibold text-slate-950 dark:text-slate-100">Reach out directly</h3>
          <p className="mt-4 text-lg text-slate-600 dark:text-slate-300">I love hearing about new ideas, small team work, and beginner-friendly collaborations.</p>
          <div className="mt-8 space-y-4 text-base text-slate-600 dark:text-slate-300">
            <p className="inline-flex items-center gap-3">📧 <span>romelcanio@gmail.com</span></p>
            <p className="inline-flex items-center gap-3">💼 <span>Available for learning projects and mentorship.</span></p>
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="https://github.com/" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-slate-200 px-5 py-3 text-base font-semibold text-slate-700 transition hover:border-slate-300 dark:border-slate-700 dark:text-slate-200">
              <FiGithub size={18} /> GitHub
            </a>
            <a href="https://linkedin.com/" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-slate-200 px-5 py-3 text-base font-semibold text-slate-700 transition hover:border-slate-300 dark:border-slate-700 dark:text-slate-200">
              <FiLinkedin size={18} /> LinkedIn
            </a>
            <a href="mailto:romelcanio@gmail.com" className="inline-flex items-center gap-2 rounded-full border border-slate-200 px-5 py-3 text-base font-semibold text-slate-700 transition hover:border-slate-300 dark:border-slate-700 dark:text-slate-200">
              <FiMail size={18} /> Gmail
            </a>
          </div>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="glass-panel p-8">
        <div className="grid gap-6">
          <label className="space-y-3 text-base text-slate-700 dark:text-slate-200">
            <span className="font-medium">Name</span>
            <input
              required
              value={formData.name}
              onChange={(event) => handleChange('name', event.target.value)}
              className="w-full rounded-3xl border border-slate-200 bg-white/90 px-5 py-4 text-base text-slate-900 outline-none transition focus:border-sky-400 focus:ring-4 focus:ring-sky-100 dark:border-slate-700 dark:bg-slate-900/80 dark:text-slate-100 dark:focus:border-sky-400 dark:focus:ring-sky-500/20"
              placeholder="Your name"
            />
          </label>
          <label className="space-y-3 text-base text-slate-700 dark:text-slate-200">
            <span className="font-medium">Email</span>
            <input
              required
              type="email"
              value={formData.email}
              onChange={(event) => handleChange('email', event.target.value)}
              className="w-full rounded-3xl border border-slate-200 bg-white/90 px-5 py-4 text-base text-slate-900 outline-none transition focus:border-sky-400 focus:ring-4 focus:ring-sky-100 dark:border-slate-700 dark:bg-slate-900/80 dark:text-slate-100 dark:focus:border-sky-400 dark:focus:ring-sky-500/20"
              placeholder="Your email"
            />
          </label>
          <label className="space-y-3 text-base text-slate-700 dark:text-slate-200">
            <span className="font-medium">Message</span>
            <textarea
              required
              value={formData.message}
              onChange={(event) => handleChange('message', event.target.value)}
              rows={8}
              className="w-full rounded-3xl border border-slate-200 bg-white/90 px-5 py-4 text-base text-slate-900 outline-none transition focus:border-sky-400 focus:ring-4 focus:ring-sky-100 dark:border-slate-700 dark:bg-slate-900/80 dark:text-slate-100 dark:focus:border-sky-400 dark:focus:ring-sky-500/20"
              placeholder="Tell me about your project or question"
            />
          </label>
          <button
            type="submit"
            disabled={isSubmitting}
            className="inline-flex items-center justify-center gap-3 rounded-full bg-sky-500 px-6 py-4 text-base font-semibold text-white transition hover:bg-sky-400 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isSubmitting ? 'Sending...' : 'Send Message'} <FiSend size={18} />
          </button>
          {status && (
            <p className={`text-base ${
              status.includes('✅') 
                ? 'text-green-600 dark:text-green-400' 
                : status.includes('Error') 
                ? 'text-red-600 dark:text-red-400'
                : 'text-slate-600 dark:text-slate-300'
            }`}>
              {status}
            </p>
          )}
        </div>
      </form>
    </div>
  )
}
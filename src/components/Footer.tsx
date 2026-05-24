export default function Footer() {
  return (
    <footer className="mx-auto w-full max-w-7xl px-6 pb-10 text-sm text-slate-500 dark:text-slate-400 sm:px-10 lg:px-12">
      <div className="border-t border-slate-200/80 py-6 dark:border-slate-700/70">
        <p>© {new Date().getFullYear()} Romel B. Canio. Built with React, TypeScript, Tailwind CSS, and Supabase.</p>
      </div>
    </footer>
  )
}

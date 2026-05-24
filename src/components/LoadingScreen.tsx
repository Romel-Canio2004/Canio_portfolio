import { motion } from 'framer-motion'

export default function LoadingScreen() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-sm"
    >
      <div className="flex flex-col items-center gap-4 rounded-3xl border border-slate-200/10 bg-white/10 px-6 py-8 text-center text-white shadow-2xl shadow-slate-950/20 backdrop-blur-xl">
        <div className="h-16 w-16 animate-spin rounded-full border-4 border-sky-400 border-t-transparent" />
        <p className="max-w-xs text-sm leading-6 text-slate-100">Loading portfolio data and GitHub projects…</p>
      </div>
    </motion.div>
  )
}

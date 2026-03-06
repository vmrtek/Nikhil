'use client'

import { motion } from 'framer-motion'
import { skillsByCategory } from '@/data/portfolio'

const categories = Object.entries(skillsByCategory)

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.06, delayChildren: 0.1 },
  },
}

const item = {
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, y: 0 },
}

export default function SkillsPage() {
  return (
    <div className="grid-bg min-h-[calc(100vh-theme(spacing.16))]">
      <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 sm:py-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <h1 className="text-4xl font-bold text-slate-100 sm:text-5xl">
            <span className="gradient-text">Skills</span>
          </h1>
          <p className="mt-4 max-w-2xl text-slate-400">
            Grouped by category—programming, databases, Tandem platform, integration, performance, security, and more.
          </p>
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="grid gap-6 sm:grid-cols-2"
        >
          {categories.map(([category, skills]) => (
            <motion.div
              key={category}
              variants={item}
              className="rounded-xl border border-slate-700/80 bg-surface-900/80 p-6 backdrop-blur"
            >
              <h2 className="text-lg font-semibold text-cyan-400">
                {category}
              </h2>
              <ul className="mt-3 flex flex-wrap gap-2">
                {skills.map((skill) => (
                  <li
                    key={skill}
                    className="rounded-md bg-slate-800/80 px-2.5 py-1 text-sm text-slate-300"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  )
}

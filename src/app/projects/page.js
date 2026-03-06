'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { projects } from '@/data/portfolio'

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.1 },
  },
}

const item = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0 },
}

export default function ProjectsPage() {
  return (
    <div className="grid-bg min-h-[calc(100vh-theme(spacing.16))]">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <h1 className="text-4xl font-bold text-slate-100 sm:text-5xl">
            <span className="gradient-text">Projects</span>
          </h1>
          <p className="mt-4 max-w-2xl text-slate-400">
            Selected initiatives from enterprise payment processing, retail POS, and commercial banking—TAL, Enscribe, Pathway, and integrations.
          </p>
        </motion.div>

        <motion.ul
          variants={container}
          initial="hidden"
          animate="show"
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {projects.map((project) => (
            <motion.li key={project.id} variants={item}>
              <Link
                href={`/projects/${project.id}`}
                className="card-hover block rounded-xl border border-slate-700/80 bg-surface-900/80 p-6 backdrop-blur"
              >
                <h2 className="text-lg font-semibold text-slate-100">
                  {project.title}
                </h2>
                <p className="mt-2 text-sm text-slate-400 line-clamp-3">
                  {project.shortDescription}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {project.technologies.slice(0, 4).map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md bg-slate-800 px-2 py-0.5 text-xs text-cyan-400"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <p className="mt-3 text-xs text-slate-500">
                  {project.company} · {project.period}
                </p>
              </Link>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </div>
  )
}

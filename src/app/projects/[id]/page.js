'use client'

import { useParams } from 'next/navigation'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { projects } from '@/data/portfolio'

export default function ProjectDetailPage() {
  const params = useParams()
  const router = useRouter()
  const project = projects.find((p) => p.id === params.id)

  if (!project) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 text-center">
        <p className="text-slate-400">Project not found.</p>
        <Link href="/projects" className="mt-4 inline-block text-cyan-400 hover:underline">
          Back to Projects
        </Link>
      </div>
    )
  }

  return (
    <div className="grid-bg min-h-[calc(100vh-theme(spacing.16))]">
      <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 sm:py-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <Link
            href="/projects"
            className="text-sm text-cyan-400 hover:underline"
          >
            ← Back to Projects
          </Link>
          <h1 className="mt-6 text-3xl font-bold text-slate-100 sm:text-4xl">
            {project.title}
          </h1>
          <p className="mt-2 text-slate-500">
            {project.company} · {project.period}
          </p>

          <section className="mt-10">
            <h2 className="text-lg font-semibold text-cyan-400">
              Business Problem
            </h2>
            <p className="mt-2 leading-relaxed text-slate-300">
              {project.businessProblem}
            </p>
          </section>

          <section className="mt-10">
            <h2 className="text-lg font-semibold text-cyan-400">
              Technical Solution
            </h2>
            <p className="mt-2 leading-relaxed text-slate-300">
              {project.technicalSolution}
            </p>
          </section>

          <section className="mt-10">
            <h2 className="text-lg font-semibold text-cyan-400">
              My Contribution & Skills
            </h2>
            <p className="mt-2 leading-relaxed text-slate-300">
              {project.myContribution}
            </p>
          </section>

          {project.outcomes && project.outcomes.length > 0 && (
            <section className="mt-10">
              <h2 className="text-lg font-semibold text-cyan-400">
                Outcomes
              </h2>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-slate-300">
                {project.outcomes.map((outcome, i) => (
                  <li key={i}>{outcome}</li>
                ))}
              </ul>
            </section>
          )}

          <section className="mt-10">
            <h2 className="text-lg font-semibold text-cyan-400">
              Technologies
            </h2>
            <div className="mt-2 flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md bg-slate-800 px-3 py-1 text-sm text-cyan-400"
                >
                  {tech}
                </span>
              ))}
            </div>
          </section>
        </motion.div>
      </div>
    </div>
  )
}

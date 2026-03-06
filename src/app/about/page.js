'use client'

import Image from 'next/image'
import { useState } from 'react'
import { motion } from 'framer-motion'
import { aboutNarrative, experience, education } from '@/data/portfolio'

function ClientLogo({ src, alt }) {
  const [error, setError] = useState(false)
  const initial = (alt || '?').slice(0, 1).toUpperCase()
  if (error) {
    return (
      <div className="flex h-full w-full items-center justify-center rounded bg-slate-700 text-lg font-bold text-slate-300">
        {initial}
      </div>
    )
  }
  return (
    <Image
      src={src}
      alt={alt}
      fill
      className="object-contain"
      sizes="48px"
      onError={() => setError(true)}
    />
  )
}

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

export default function AboutPage() {
  return (
    <div className="grid-bg min-h-[calc(100vh-theme(spacing.16))]">
      <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 sm:py-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <h1 className="text-4xl font-bold text-slate-100 sm:text-5xl">
            <span className="gradient-text">About Me</span>
          </h1>
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="space-y-12"
        >
          <motion.section variants={item}>
            <p className="leading-relaxed text-slate-300 whitespace-pre-line">
              {aboutNarrative}
            </p>
          </motion.section>

          <motion.section variants={item}>
            <h2 className="text-2xl font-semibold text-slate-100">
              Professional Experience
            </h2>
            <div className="mt-6 space-y-10">
              {experience.map((exp) => (
                <div
                  key={`${exp.company}-${exp.role}`}
                  className="rounded-xl border border-slate-700/80 bg-surface-900/50 p-6"
                >
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div className="flex items-center gap-4">
                      {exp.logo && (
                        <div className="relative h-12 w-12 flex-shrink-0 overflow-hidden rounded-lg border border-slate-600/80 bg-white p-1.5">
                          <ClientLogo src={exp.logo} alt={`${exp.company} logo`} />
                        </div>
                      )}
                      <div>
                        <h3 className="text-lg font-semibold text-cyan-400">
                          {exp.role}
                        </h3>
                        <p className="mt-0.5 font-medium text-slate-200">
                          {exp.company}
                        </p>
                        <p className="text-sm text-slate-500">{exp.location}</p>
                      </div>
                    </div>
                    <span className="text-sm text-slate-500 whitespace-nowrap">
                      {exp.startDate} – {exp.endDate}
                    </span>
                  </div>
                  <div className="mt-4 space-y-4 text-slate-400 leading-relaxed">
                    {exp.passages.map((paragraph, i) => (
                      <p key={i}>{paragraph}</p>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </motion.section>

          {education && education.length > 0 && (
            <motion.section variants={item}>
              <h2 className="text-2xl font-semibold text-slate-100">
                Education
              </h2>
              <div className="mt-6 space-y-4">
                {education.map((edu) => (
                  <div
                    key={edu.school}
                    className="rounded-xl border border-slate-700/80 bg-surface-900/50 p-6"
                  >
                    <div className="flex items-start gap-4">
                      {edu.logo && (
                        <div className="relative h-12 w-12 flex-shrink-0 overflow-hidden rounded-lg border border-slate-600/80 bg-white p-1.5">
                          <ClientLogo src={edu.logo} alt={`${edu.school} logo`} />
                        </div>
                      )}
                      <div className="min-w-0 flex-1">
                        <h3 className="font-semibold text-cyan-400">{edu.degree}</h3>
                        <p className="mt-0.5 text-slate-200">{edu.school}</p>
                        <p className="text-sm text-slate-500">
                          {edu.startDate} – {edu.endDate}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.section>
          )}
        </motion.div>
      </div>
    </div>
  )
}

'use client'

import Link from 'next/link'
import Image from 'next/image'
import { useState } from 'react'
import { motion } from 'framer-motion'
import { profile, projects, homeDomainAreas, homeWhatIDo, homeStrengths } from '@/data/portfolio'

function HeroPhoto() {
  const [photoError, setPhotoError] = useState(false)
  const initials = profile.fullName
    .split(' ')
    .map((n) => n[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()
  if (photoError) {
    return (
      <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-cyan-600/30 to-emerald-600/30 text-3xl font-bold text-cyan-300">
        {initials}
      </div>
    )
  }
  return (
    <Image
      src={profile.photo}
      alt={profile.fullName}
      fill
      className="object-cover"
      sizes="224px"
      priority
      unoptimized
      onError={() => setPhotoError(true)}
    />
  )
}

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.2 },
  },
}

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 },
}

const highlightCards = [
  { label: 'Years of Experience', value: profile.yearsExperience, suffix: '+' },
  { label: 'Key Domain', value: profile.keyDomain },
  { label: 'Core Tech', value: profile.keyTech },
]

const domainIcons = {
  payment: '💳',
  banking: '🏦',
  retail: '🛒',
}

export default function Home() {
  const featuredProjects = projects.slice(0, 3)

  return (
    <div className="home-bg min-h-[calc(100vh-theme(spacing.16))]">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
        {/* Hero */}
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="flex flex-col items-center gap-12 lg:flex-row lg:items-start lg:gap-16"
        >
          <motion.div variants={item} className="flex-shrink-0">
            <div className="relative h-48 w-48 overflow-hidden rounded-2xl border-2 border-cyan-500/30 shadow-xl shadow-cyan-500/10 sm:h-56 sm:w-56 bg-surface-800">
              <HeroPhoto />
            </div>
          </motion.div>
          <div className="flex-1 text-center lg:text-left">
            <motion.h1
              variants={item}
              className="text-4xl font-bold tracking-tight text-slate-100 sm:text-5xl lg:text-6xl"
            >
              Hi, I&apos;m{' '}
              <span className="gradient-text">{profile.fullName}</span>
            </motion.h1>
            <motion.p
              variants={item}
              className="mt-2 text-xl text-cyan-400 sm:text-2xl"
            >
              {profile.title}
            </motion.p>
            {profile.tagline && (
              <motion.p variants={item} className="mt-3 text-lg text-emerald-400/90 font-medium">
                {profile.tagline}
              </motion.p>
            )}
            <motion.p variants={item} className="mt-6 max-w-2xl text-slate-400 leading-relaxed">
              {profile.summary}
            </motion.p>
            <motion.div
              variants={item}
              className="mt-8 flex flex-wrap justify-center gap-4 lg:justify-start"
            >
              <Link
                href="/projects"
                className="rounded-lg bg-cyan-500 px-5 py-2.5 font-medium text-slate-900 transition hover:bg-cyan-400"
              >
                View Projects
              </Link>
              <Link
                href="/about"
                className="rounded-lg border border-slate-600 px-5 py-2.5 font-medium text-slate-300 transition hover:border-cyan-500/50 hover:text-cyan-400"
              >
                About Me
              </Link>
              <Link
                href="/contact"
                className="rounded-lg border border-slate-600 px-5 py-2.5 font-medium text-slate-300 transition hover:border-cyan-500/50 hover:text-cyan-400"
              >
                Contact
              </Link>
            </motion.div>
          </div>
        </motion.div>

        {/* Stats */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="mt-24 grid gap-6 sm:grid-cols-3"
        >
          {highlightCards.map((card) => (
            <motion.div
              key={card.label}
              variants={item}
              className="card-hover rounded-xl border border-slate-700/80 bg-surface-900/80 p-6 backdrop-blur"
            >
              <p className="text-sm font-medium uppercase tracking-wider text-cyan-400/90">
                {card.label}
              </p>
              <p className="mt-2 text-2xl font-bold text-slate-100">
                {card.value}
                {card.suffix ?? ''}
              </p>
            </motion.div>
          ))}
        </motion.div>

        {/* Domain expertise */}
        <motion.section
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-24"
        >
          <h2 className="text-2xl font-bold text-slate-100 sm:text-3xl">
            Domain <span className="gradient-text">Expertise</span>
          </h2>
          <p className="mt-2 max-w-2xl text-slate-400">
            Hands-on experience across payment processing, banking, and retail—from authorization to settlement and compliance.
          </p>
          <div className="mt-8 grid gap-6 sm:grid-cols-3">
            {homeDomainAreas.map((area) => (
              <motion.div
                key={area.title}
                whileHover={{ y: -4 }}
                className="card-hover rounded-xl border border-slate-700/80 bg-surface-900/80 p-6 backdrop-blur"
              >
                <span className="text-2xl" aria-hidden="true">{domainIcons[area.icon] || '•'}</span>
                <h3 className="mt-3 text-lg font-semibold text-slate-100">{area.title}</h3>
                <p className="mt-2 text-sm text-slate-400 leading-relaxed">{area.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* What I do */}
        <motion.section
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-24"
        >
          <h2 className="text-2xl font-bold text-slate-100 sm:text-3xl">
            What I <span className="gradient-text">Do</span>
          </h2>
          <p className="mt-2 max-w-2xl text-slate-400">
            End-to-end ownership on Tandem NonStop: design, build, optimize, and support production systems.
          </p>
          <ul className="mt-8 space-y-4">
            {homeWhatIDo.map((line, i) => (
              <motion.li
                key={i}
                initial={{ opacity: 0, x: -12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="flex gap-3 text-slate-300"
              >
                <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-cyan-400" />
                <span>{line}</span>
              </motion.li>
            ))}
          </ul>
        </motion.section>

        {/* Strengths */}
        <motion.section
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-24"
        >
          <h2 className="text-2xl font-bold text-slate-100 sm:text-3xl">
            Why <span className="gradient-text">Me</span>
          </h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-3">
            {homeStrengths.map((s) => (
              <div
                key={s.label}
                className="rounded-xl border border-slate-700/80 bg-surface-900/80 p-6 backdrop-blur"
              >
                <p className="font-semibold text-cyan-400">{s.label}</p>
                <p className="mt-2 text-sm text-slate-400">{s.value}</p>
              </div>
            ))}
          </div>
        </motion.section>

        {/* Featured projects */}
        <motion.section
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-24 pb-16"
        >
          <h2 className="text-2xl font-bold text-slate-100 sm:text-3xl">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <p className="mt-2 max-w-2xl text-slate-400">
            A few highlights from payment, retail, and banking engagements.
          </p>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featuredProjects.map((project) => (
              <Link
                key={project.id}
                href={`/projects/${project.id}`}
                className="card-hover block rounded-xl border border-slate-700/80 bg-surface-900/80 p-6 backdrop-blur"
              >
                <h3 className="text-lg font-semibold text-slate-100">{project.title}</h3>
                <p className="mt-2 line-clamp-2 text-sm text-slate-400">{project.shortDescription}</p>
                <p className="mt-3 text-xs text-slate-500">{project.company} · {project.period}</p>
              </Link>
            ))}
          </div>
          <div className="mt-8 text-center sm:text-left">
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 rounded-lg border border-cyan-500/50 px-4 py-2 text-cyan-400 transition hover:bg-cyan-500/10"
            >
              View all projects →
            </Link>
          </div>
        </motion.section>
      </div>
    </div>
  )
}

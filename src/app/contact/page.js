'use client'

import { motion } from 'framer-motion'
import { contact } from '@/data/portfolio'

export default function ContactPage() {
  return (
    <div className="grid-bg min-h-[calc(100vh-theme(spacing.16))]">
      <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6 sm:py-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="text-4xl font-bold text-slate-100 sm:text-5xl">
            <span className="gradient-text">Contact</span>
          </h1>
          <p className="mt-4 text-slate-400">
            Reach out via email, phone, or LinkedIn.
          </p>

          <div className="mt-12 space-y-6">
            <div className="rounded-xl border border-slate-700/80 bg-surface-900/80 p-6">
              <p className="text-sm font-medium uppercase tracking-wider text-cyan-400/90">
                Email
              </p>
              <a
                href={`mailto:${contact.email}`}
                className="mt-2 block text-lg text-slate-200 hover:text-cyan-400"
              >
                {contact.email}
              </a>
            </div>
            <div className="rounded-xl border border-slate-700/80 bg-surface-900/80 p-6">
              <p className="text-sm font-medium uppercase tracking-wider text-cyan-400/90">
                Phone
              </p>
              <a
                href={`tel:${contact.phone.replace(/\s/g, '')}`}
                className="mt-2 block text-lg text-slate-200 hover:text-cyan-400"
              >
                {contact.phone}
              </a>
            </div>
            {contact.linkedin && (
              <div className="rounded-xl border border-slate-700/80 bg-surface-900/80 p-6">
                <p className="text-sm font-medium uppercase tracking-wider text-cyan-400/90">
                  LinkedIn
                </p>
                <a
                  href={contact.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 block text-lg text-slate-200 hover:text-cyan-400"
                >
                  {contact.linkedin}
                </a>
              </div>
            )}
            {contact.github && (
              <div className="rounded-xl border border-slate-700/80 bg-surface-900/80 p-6">
                <p className="text-sm font-medium uppercase tracking-wider text-cyan-400/90">
                  GitHub
                </p>
                <a
                  href={contact.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 block text-lg text-slate-200 hover:text-cyan-400"
                >
                  {contact.github}
                </a>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  )
}

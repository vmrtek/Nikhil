import Link from 'next/link'
import { profile } from '@/data/portfolio'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-slate-800/80 bg-surface-950 py-6">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <p className="text-center text-sm text-slate-500">
          © {year} {profile.fullName}. All rights reserved.
        </p>
      </div>
    </footer>
  )
}

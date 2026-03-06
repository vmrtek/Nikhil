import { Inter } from 'next/font/google'
import './globals.css'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'

const inter = Inter({ subsets: ['latin'], variable: '--font-geist-sans' })

export const metadata = {
  title: 'Nikhil Yadav | Tandem Developer',
  description: 'Portfolio of Nikhil Yadav — Tandem Developer with expertise in NonStop, Enscribe, Pathway, and enterprise payment systems.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="min-h-screen flex flex-col">
        <Nav />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  )
}

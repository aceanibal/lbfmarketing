import React from "react"
import type { Metadata } from 'next'
import { Inter, Syne } from 'next/font/google'

import './globals.css'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })
const syne = Syne({ subsets: ['latin'], variable: '--font-syne' })

export const metadata: Metadata = {
  title: 'LBF Consulting | We Don\'t Just Build. We Finish.',
  description: 'LBF Consulting bridges the gap between "almost built" and "ready for business." Full-stack development, SEO, and digital modernization for founders and small businesses.',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${syne.variable} font-sans antialiased`}>{children}</body>
    </html>
  )
}

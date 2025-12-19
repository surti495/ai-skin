import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import Header from '@/components/Header'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'AI Skin Consultant | Personalized Skin Analysis',
  description: 'AI-powered skin analysis and product recommendations',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-gray-50 min-h-screen`}>
        <Header />
        <main className="container mx-auto px-4 py-8">
          {children}
        </main>
        <footer className="border-t mt-12 py-6 text-center text-gray-600">
          <p>© 2024 AI Skin Consultant. This is a demo application for educational purposes.</p>
        </footer>
      </body>
    </html>
  )
}
import './globals.css'
import { Inter } from 'next/font/google'

const inter = Inter({ subsets: ['latin'] })

export const metadata = {
  title: 'ELOI Consulting - Import & Export Solutions',
  description: 'Connecting businesses worldwide with seamless import and export services. Your trusted partner in international trade.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  )
}


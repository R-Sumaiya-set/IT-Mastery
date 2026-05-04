import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title:       'IT Mastery — Sri Lanka IT Quiz Platform',
  description: 'Daily lesson-based IT quizzes for National O/L ICT and Cambridge IT students.',
  keywords:    'IT quiz, Sri Lanka, O/L ICT, A/L ICT, Cambridge, computer science',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body style={{ margin: 0, padding: 0, background: '#07090f' }}>
        {children}
      </body>
    </html>
  )
}

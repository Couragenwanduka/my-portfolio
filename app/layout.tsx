import type { Metadata } from 'next'
import { Geist, Geist_Mono, Instrument_Serif } from 'next/font/google'
import { Toaster } from 'sonner'
import './globals.css'

const sans = Geist({ subsets: ['latin'], variable: '--font-geist' })
const mono = Geist_Mono({ subsets: ['latin'], variable: '--font-geist-mono' })
const serif = Instrument_Serif({
  subsets: ['latin'],
  weight: '400',
  style: ['normal', 'italic'],
  variable: '--font-instrument',
})

export const metadata: Metadata = {
  title: 'Courage Nduka · Full Stack Engineer, open to remote roles',
  description:
    'Full stack engineer in Abuja. Interface to API to database. Multi-tenant SaaS, real-time systems and production rescue.',
  openGraph: {
    title: 'Courage Nduka · Full Stack Engineer, open to remote roles',
    description: 'Software that stays up when it matters.',
  },
}

const RootLayout = ({ children }: Readonly<{ children: React.ReactNode }>) => (
  <html lang="en" className={`${sans.variable} ${mono.variable} ${serif.variable}`}>
    <body>
      {children}
      <Toaster theme="dark" position="bottom-center" />
    </body>
  </html>
)

export default RootLayout

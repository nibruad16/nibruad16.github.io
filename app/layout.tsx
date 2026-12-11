import type { Metadata, Viewport } from 'next'
import { Host_Grotesk, IBM_Plex_Mono, IBM_Plex_Sans } from 'next/font/google'
import './globals.css'

const display = Host_Grotesk({ subsets: ['latin'], weight: ['700', '800'], variable: '--font-retro-display', display: 'swap' })
const interfaceFont = IBM_Plex_Sans({ subsets: ['latin'], weight: ['400', '500', '700'], variable: '--font-retro-interface', display: 'swap' })
const mono = IBM_Plex_Mono({ subsets: ['latin'], weight: ['400', '500'], variable: '--font-retro-mono', display: 'swap' })

export const metadata: Metadata = {
  metadataBase: new URL('https://nibruad16.github.io'),
  title: 'Nibru Kefyalew Tessema — Full-Stack AI Developer',
  description: 'Full-stack AI developer: Next.js and Node.js apps, AI features inside your product, and AI agents and automation that remove manual work.',
  openGraph: {
    title: 'Nibru Kefyalew Tessema — Full-Stack AI Developer',
    description: 'I build full-stack apps and AI that remove manual work.',
    url: '/',
    type: 'website',
  },
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#008080',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${display.variable} ${interfaceFont.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        {/* Visitors from Upwork (?ref=upwork) don't see contact details, per Upwork's rules. Remembered for the visit. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var s=sessionStorage;if(/[?&]ref=upwork\\b/.test(location.search))s.setItem('ref','upwork');if(s.getItem('ref')==='upwork')document.documentElement.classList.add('from-upwork')}catch(e){}`,
          }}
        />
      </head>
      <body className="antialiased">
        {children}
      </body>
    </html>
  )
}

import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Marketing Pulse - Curated Marketing News',
  description: 'Stay updated with the latest marketing news, trends, and insights curated by students.',
  keywords: ['marketing', 'news', 'trends', 'advertising', 'digital marketing', 'brand strategy'],
  authors: [{ name: 'Marketing Pulse Team' }],
  openGraph: {
    title: 'Marketing Pulse - Curated Marketing News',
    description: 'Stay updated with the latest marketing news, trends, and insights.',
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Marketing Pulse',
    description: 'Curated marketing news and insights',
  },
  viewport: 'width=device-width, initial-scale=1',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#111827' },
  ],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              try {
                if (localStorage.getItem('marketing-pulse-dark-mode') === 'true' ||
                    (!localStorage.getItem('marketing-pulse-dark-mode') && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
                  document.documentElement.classList.add('dark')
                }
              } catch (e) {}
            `,
          }}
        />
      </head>
      <body className={inter.className}>
        {children}
      </body>
    </html>
  )
}

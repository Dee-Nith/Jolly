import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { Providers } from './providers'
import { Toaster } from 'react-hot-toast'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Jolyo - The Future of Job Applications',
  description: 'The most advanced AI-powered job application, portfolio, and recruiter networking platform for tech/data/design professionals globally.',
  keywords: ['job application', 'AI', 'recruitment', 'portfolio', 'networking', 'career', 'tech jobs'],
  authors: [{ name: 'Jolyo Team' }],
  creator: 'Jolyo',
  publisher: 'Jolyo',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('https://jolyo.com'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://jolyo.com',
    title: 'Jolyo - The Future of Job Applications',
    description: 'The most advanced AI-powered job application, portfolio, and recruiter networking platform for tech/data/design professionals globally.',
    siteName: 'Jolyo',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Jolyo - The Future of Job Applications',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Jolyo - The Future of Job Applications',
    description: 'The most advanced AI-powered job application, portfolio, and recruiter networking platform for tech/data/design professionals globally.',
    images: ['/og-image.jpg'],
    creator: '@jolyo',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: 'your-google-verification-code',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="h-full">
      <body className={`${inter.className} h-full antialiased`}>
        <Providers>
          {children}
          <Toaster
            position="top-right"
            toastOptions={{
              duration: 4000,
              style: {
                background: '#363636',
                color: '#fff',
              },
              success: {
                duration: 3000,
                iconTheme: {
                  primary: '#22c55e',
                  secondary: '#fff',
                },
              },
              error: {
                duration: 5000,
                iconTheme: {
                  primary: '#ef4444',
                  secondary: '#fff',
                },
              },
            }}
          />
        </Providers>
      </body>
    </html>
  )
}


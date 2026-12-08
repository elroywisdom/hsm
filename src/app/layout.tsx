import type { Metadata, Viewport } from 'next'
import { Fraunces, Plus_Jakarta_Sans, Yellowtail } from 'next/font/google'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { siteUrl } from '@/lib/site'
import './globals.css'

const fraunces = Fraunces({ subsets: ['latin'], variable: '--font-fraunces', axes: ['SOFT', 'WONK'] })
const jakarta = Plus_Jakarta_Sans({ subsets: ['latin'], variable: '--font-jakarta' })
const script = Yellowtail({ subsets: ['latin'], weight: '400', variable: '--font-script' })

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'HSM International | Biscuits, Bread & Confectionery in Abuja',
    template: '%s | HSM International',
  },
  description:
    'HSM International Limited bakes malted milk biscuits, fresh bread and confectionery in Abuja, Nigeria since 1992. Enjoy the taste. Distributor and wholesale enquiries welcome.',
  keywords: ['HSM International', 'biscuits Abuja', 'bread Abuja', 'malted milk biscuits', 'bakery Nigeria', 'bread distributor Nigeria', 'confectionery Abuja'],
  openGraph: {
    type: 'website',
    locale: 'en_NG',
    siteName: 'HSM International',
  },
  twitter: { card: 'summary_large_image' },
  alternates: { canonical: '/' },
}

export const viewport: Viewport = {
  themeColor: '#136b33',
}

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="en-NG" className={`${fraunces.variable} ${jakarta.variable} ${script.variable}`}>
      <body className="flex min-h-dvh flex-col">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-sun-400 focus:px-4 focus:py-2 focus:font-bold">
          Skip to content
        </a>
        <Header />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  )
}

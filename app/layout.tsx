import type { Metadata, Viewport } from 'next';
import { inter } from '@/lib/fonts';
import { cn } from '@/lib/utils';
import './globals.css';
import { SmoothScrollProvider } from '@/components/smooth-scroll-provider';
import { Navbar } from '@/components/navbar';
import { Loader } from '@/components/loader';
import { CustomCursor } from '@/components/ui/custom-cursor';

const BASE_URL = 'https://anujdev.site';

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: {
    default: 'Anuj Bishnoi | Full Stack Developer',
    template: '%s | Anuj Bishnoi',
  },
  description:
    'Full Stack Developer specializing in Node.js, Express.js, React.js, MySQL, Docker, Kubernetes, CI/CD, WebSockets, REST APIs, and scalable web applications.',
  keywords: [
    'Anuj Bishnoi',
    'Full Stack Developer',
    'Node.js Developer',
    'React Developer',
    'Express.js Developer',
    'JavaScript Developer',
    'Backend Developer',
    'Docker',
    'Kubernetes',
    'CI/CD',
    'WebSocket',
    'MySQL',
    'REST API',
    'Software Engineer',
    'Portfolio',
    'Resume',
    'CV',
    'Hire Developer India',
  ],
  authors: [{ name: 'Anuj Bishnoi', url: BASE_URL }],
  creator: 'Anuj Bishnoi',
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: BASE_URL,
    siteName: 'Anuj Bishnoi Portfolio',
    title: 'Anuj Bishnoi | Full Stack Developer',
    description:
      'Full Stack Developer specializing in Node.js, Express.js, React.js, MySQL, Docker, Kubernetes, CI/CD, WebSockets, REST APIs, and scalable web applications.',
    images: [
      {
        url: `${BASE_URL}/og-image.png`,
        width: 1200,
        height: 630,
        alt: 'Anuj Bishnoi | Full Stack Developer Portfolio',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Anuj Bishnoi | Full Stack Developer',
    description:
      'Full Stack Developer specializing in Node.js, Express.js, React.js, MySQL, Docker, Kubernetes, CI/CD, WebSockets, REST APIs, and scalable web applications.',
    images: [`${BASE_URL}/og-image.png`],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large' },
  },
  alternates: {
    canonical: BASE_URL,
  },
  manifest: '/manifest.json',
};

export const viewport: Viewport = {
  themeColor: '#0A0A0A',
  colorScheme: 'dark',
  width: 'device-width',
  initialScale: 1,
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Person',
      name: 'Anuj Bishnoi',
      jobTitle: 'Full Stack Developer',
      url: 'https://anujdev.site',
      email: 'anujbishnoi93061@gmail.com',
      telephone: '+91-9306196929',
      sameAs: [
        'https://github.com/Anujbishnoi2900',
        'https://www.linkedin.com/in/anuj-bishnoi-a42826317',
      ],
    },
    {
      '@type': 'WebSite',
      name: 'Anuj Bishnoi Portfolio',
      url: 'https://anujdev.site',
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd),
          }}
        />
      </head>

      <body
        className={cn(
          inter.variable,
          'bg-bg font-sans text-text antialiased'
        )}
      >
        <SmoothScrollProvider>
          <CustomCursor />
          <Loader />
          <Navbar />
          {children}
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
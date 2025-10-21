import type { Metadata } from 'next';
import './globals.css';
import { Toaster } from "@/components/ui/toaster";
import { ThemeProvider } from '@/components/theme-provider';
import { BackgroundProvider } from '@/context/background-provider';

export const metadata: Metadata = {
  title: 'SplitTip - AI Powered Tipping Calculator',
  description: 'Easily calculate and split tips with friends. Use our AI-powered tip suggestion for the perfect amount every time. Fast, free, and user-friendly.',
  keywords: ['tip calculator', 'split bill', 'restaurant tip', 'tipping', 'AI tip suggestion', 'SplitTip'],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "name": "SplitTip",
    "operatingSystem": "Web",
    "applicationCategory": "FinanceApplication",
    "offers": {
      "@type": "Offer",
      "price": "0"
    },
    "description": "An intelligent tipping calculator to help you calculate and split the bill among friends. Get AI-powered tip suggestions based on service quality.",
    "creator": {
      "@type": "Organization",
      "name": "SplitTip"
    }
  };

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </head>
      <body>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <BackgroundProvider>
            {children}
            <Toaster />
          </BackgroundProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}

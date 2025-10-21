"use client";

import AdSense from '@/components/adsense';
import TipCalculator from '@/components/tip-calculator';
import { ThemeToggle } from '@/components/theme-toggle';
import { cn } from '@/lib/utils';

export default function Home() {

  return (
    <div className={cn("flex min-h-screen flex-col items-center justify-center p-4 antialiased transition-colors duration-300 bg-background")}>
      <div className="absolute top-4 right-4 flex items-center gap-2">
        <ThemeToggle />
      </div>
      <header className="py-6 text-center">
        <h1 className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-primary to-chart-2">
          Tip Split. AI
        </h1>
        <p className="text-muted-foreground mt-2">
          The smart way to calculate and split the bill.
        </p>
      </header>
      <main className="w-full flex-grow flex items-start justify-center">
        <div className="w-full max-w-2xl mx-auto space-y-8">
          <TipCalculator />
          <AdSense adSlotId="YOUR_AD_SLOT_ID_HERE" />
        </div>
      </main>
      <footer className="w-full text-center py-6 text-sm text-muted-foreground">
        <p>&copy; {new Date().getFullYear()} Tip Split. AI. All rights reserved.</p>
      </footer>
    </div>
  );
}

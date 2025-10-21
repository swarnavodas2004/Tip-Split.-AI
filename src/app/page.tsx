import AdSense from '@/components/adsense';
import TipCalculator from '@/components/tip-calculator';
import { ThemeToggle } from '@/components/theme-toggle';

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-br from-background to-muted/50 p-4 antialiased">
      <div className="absolute top-4 right-4">
        <ThemeToggle />
      </div>
      <header className="py-6 text-center">
        <h1 className="text-4xl md:text-5xl font-bold text-foreground">
          SplitTip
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
        <p>&copy; {new Date().getFullYear()} SplitTip. All rights reserved.</p>
      </footer>
    </div>
  );
}

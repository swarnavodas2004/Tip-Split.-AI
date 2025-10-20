import AdSense from '@/components/adsense';
import TipCalculator from '@/components/tip-calculator';

export default function Home() {
  return (
    <div className="min-h-screen bg-background font-body">
      <header className="py-6">
        <div className="container mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground font-headline">
            SplitTip
          </h1>
          <p className="text-muted-foreground mt-2">
            The smart way to calculate and split the bill.
          </p>
        </div>
      </header>
      <main className="container mx-auto p-4 flex flex-col items-center">
        <div className="w-full max-w-2xl mx-auto space-y-8">
          <TipCalculator />
          <AdSense adSlotId="YOUR_AD_SLOT_ID_HERE" />
        </div>
      </main>
      <footer className="container mx-auto text-center py-6 text-sm text-muted-foreground">
        <p>&copy; {new Date().getFullYear()} SplitTip. All rights reserved.</p>
      </footer>
    </div>
  );
}

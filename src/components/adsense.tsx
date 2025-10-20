"use client";

import Script from 'next/script';
import { useEffect } from 'react';
import { adsense } from '@/config';
import { Card, CardContent } from './ui/card';

type AdSenseProps = {
  adSlotId: string;
};

const AdSense = ({ adSlotId }: AdSenseProps) => {
  // If the publisher ID or ad slot ID are placeholders, render a placeholder UI
  if (adsense.publisherId.startsWith("ca-pub-XXXX") || adSlotId.startsWith("YOUR_AD_SLOT_ID")) {
    return (
      <Card className="border-dashed">
        <CardContent className="p-6 text-center text-muted-foreground">
          <h3 className="font-semibold text-foreground">Advertisement</h3>
          <p className="text-sm">Your ad unit will be displayed here.</p>
          <p className="text-xs mt-2">To enable ads, update `src/config.ts` with your AdSense Publisher ID and pass your Ad Slot ID to the `AdSense` component on this page.</p>
        </CardContent>
      </Card>
    );
  }

  // Load the ad script
  useEffect(() => {
    try {
      // This is a global function from the adsbygoogle script.
      // We are telling it to process any ads on the page.
      ((window as any).adsbygoogle = (window as any).adsbygoogle || []).push({});
    } catch (err) {
      console.error("AdSense error:", err);
    }
  }, []);

  return (
    <div className="text-center my-4">
      <ins
        className="adsbygoogle"
        style={{ display: 'block' }}
        data-ad-client={adsense.publisherId}
        data-ad-slot={adSlotId}
        data-ad-format="auto"
        data-full-width-responsive="true"
      ></ins>
      <Script
        id="adsbygoogle-init"
        strategy="afterInteractive"
        crossOrigin="anonymous"
        src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${adsense.publisherId}`}
      />
    </div>
  );
};

export default AdSense;

'use client';

import Script from 'next/script';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { googleAnalyticsId } from '@/lib/site';

// gtag reports the full URL, fragment included. The receipt link carries a private capability
// token in its fragment — keep analytics off that route and disable completely when unset.
const privatePath = '/run/receipt/';

export default function Analytics() {
  const pathname = usePathname();
  const isPrivate = pathname === '/run/receipt' || pathname.startsWith(privatePath);
  const [startedOnReceipt] = useState(isPrivate);
  if (!googleAnalyticsId || isPrivate) return null;

  const source = `https://www.googletagmanager.com/gtag/js?id=${googleAnalyticsId}`;
  const initialize = `
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
    gtag('config', '${googleAnalyticsId}');
  `;

  if (startedOnReceipt) {
    return (
      <>
        <Script src={source} strategy="afterInteractive" />
        <Script id="google-analytics" strategy="afterInteractive">{initialize}</Script>
      </>
    );
  }

  return (
    <>
      <script async src={source} />
      <script id="google-analytics" dangerouslySetInnerHTML={{ __html: initialize }} />
    </>
  );
}

"use client";

import { useSyncExternalStore } from "react";
import Script from "next/script";
import { GA_MEASUREMENT_ID, isProductionHost } from "@/lib/site";

// The hostname never changes during a visit, so there is nothing to subscribe to.
const subscribe = () => () => {};
const onProductionHost = () => isProductionHost(window.location.hostname);
const duringServerRender = () => false;

// Loads Google Analytics only when the page is served from a production
// hostname. The check uses the browser's actual hostname rather than NODE_ENV,
// because a production build also runs on localhost and on preview URLs.
// This component lives in the root layout, which persists across client-side
// navigation, so the scripts are added once per visit.
export default function Analytics() {
  const enabled = useSyncExternalStore(subscribe, onProductionHost, duringServerRender);

  if (!enabled) return null;

  return (
    <>
      <Script
        id="ga-loader"
        src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
        strategy="afterInteractive"
      />
      <Script id="ga-init" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', '${GA_MEASUREMENT_ID}');
        `}
      </Script>
    </>
  );
}

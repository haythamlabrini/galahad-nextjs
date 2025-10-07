"use client";

import { useReportWebVitals } from "next/web-vitals";

export function WebVitals() {
  useReportWebVitals((metric) => {
    // Log to console in development
    if (process.env.NODE_ENV === "development") {
      // eslint-disable-next-line no-console
      console.log("Web Vitals:", {
        name: metric.name,
        value: metric.value,
        rating: metric.rating,
        id: metric.id,
      });
    }

    // In production, send to analytics
    // You can replace this with your analytics service (e.g., Google Analytics, Vercel Analytics, etc.)
    if (process.env.NODE_ENV === "production") {
      // Example: Send to Google Analytics
      if (typeof window !== "undefined" && (window as any).gtag) {
        (window as any).gtag("event", metric.name, {
          value: Math.round(
            metric.name === "CLS" ? metric.value * 1000 : metric.value
          ),
          event_label: metric.id,
          non_interaction: true,
        });
      }

      // Example: Send to custom analytics endpoint
      // Uncomment and configure your analytics endpoint
      // const body = JSON.stringify({
      //   name: metric.name,
      //   value: metric.value,
      //   rating: metric.rating,
      //   delta: metric.delta,
      //   id: metric.id,
      //   navigationType: metric.navigationType,
      // });
      // fetch('/api/analytics/vitals', {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body,
      //   keepalive: true,
      // }).catch(console.error);

      // For Vercel Analytics, you can use their built-in solution:
      // import { sendGAEvent } from '@next/third-parties/google'
      // sendGAEvent({ event: metric.name, value: metric.value })
    }
  });

  // This component doesn't render anything
  return null;
}

import { NextRequest, NextResponse } from "next/server";

export const runtime = "edge";

interface WebVitalMetric {
  name: string;
  value: number;
  rating: "good" | "needs-improvement" | "poor";
  delta: number;
  id: string;
  navigationType: string;
}

export async function POST(request: NextRequest) {
  try {
    const metric = (await request.json()) as WebVitalMetric;

    // Validate the metric data
    if (!metric.name || typeof metric.value !== "number") {
      return NextResponse.json(
        { error: "Invalid metric data" },
        { status: 400 }
      );
    }

    // Log the metric (in production, you would send this to your analytics service)
    // eslint-disable-next-line no-console
    console.log("Web Vitals Metric Received:", {
      name: metric.name,
      value: metric.value,
      rating: metric.rating,
      id: metric.id,
      timestamp: new Date().toISOString(),
    });

    // Example: Send to external analytics service
    // await fetch('https://your-analytics-service.com/api/metrics', {
    //   method: 'POST',
    //   headers: { 'Content-Type': 'application/json' },
    //   body: JSON.stringify({
    //     ...metric,
    //     timestamp: new Date().toISOString(),
    //     userAgent: request.headers.get('user-agent'),
    //   }),
    // });

    return NextResponse.json(
      { success: true, metric: metric.name },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error processing Web Vitals metric:", error);
    return NextResponse.json(
      { error: "Failed to process metric" },
      { status: 500 }
    );
  }
}

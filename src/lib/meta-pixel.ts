/** Browser-side Meta Pixel helper. Safe to call before the pixel has loaded. */

type Fbq = (...args: unknown[]) => void;

export function trackPixel(
  eventName: string,
  params: Record<string, unknown> = {},
  eventId?: string
): void {
  if (typeof window === "undefined") return;
  const fbq = (window as unknown as { fbq?: Fbq }).fbq;
  if (typeof fbq !== "function") return;
  if (eventId) {
    fbq("track", eventName, params, { eventID: eventId });
  } else {
    fbq("track", eventName, params);
  }
}

export const BOOTCAMP_CONTENT = {
  content_name: "AI Hunar Bootcamp",
  content_type: "product",
  content_ids: ["ai-hunar-bootcamp"],
};

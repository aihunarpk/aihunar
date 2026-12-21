"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { trackPixel } from "@/lib/meta-pixel";

/**
 * Site-wide pixel extras:
 * - PageView on client-side route changes (the base code only fires on first load)
 * - Contact whenever someone taps a WhatsApp or phone link
 */
export function MetaPixelEvents() {
  const pathname = usePathname();

  useEffect(() => {
    // Skip the very first render: the base pixel code already sent that PageView.
    const w = window as unknown as { __aihPvSeen?: boolean };
    if (!w.__aihPvSeen) {
      w.__aihPvSeen = true;
      return;
    }
    trackPixel("PageView");
  }, [pathname]);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const link = (e.target as HTMLElement | null)?.closest?.("a");
      const href = link?.getAttribute("href") ?? "";
      if (/wa\.me|whatsapp\.com|^tel:/i.test(href)) {
        trackPixel("Contact", { method: href.startsWith("tel:") ? "phone" : "whatsapp" });
      }
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  return null;
}

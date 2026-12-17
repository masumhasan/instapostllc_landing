"use client";

import { useEffect } from "react";

// iPad (Safari/Chrome) can keep the portrait page width after rotating to landscape,
// which leaves a blank strip on the right. Re-applying the viewport tag after a
// rotation makes the browser measure the page again.
export default function ViewportRefresh() {
  useEffect(() => {
    const refresh = () => {
      const meta = document.querySelector<HTMLMetaElement>('meta[name="viewport"]');
      if (!meta) return;
      const content = meta.content;
      meta.content = "width=device-width, initial-scale=1, minimum-scale=1";
      requestAnimationFrame(() => {
        meta.content = content;
      });
    };
    window.addEventListener("orientationchange", refresh);
    return () => window.removeEventListener("orientationchange", refresh);
  }, []);
  return null;
}

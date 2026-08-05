"use client";

import { useEffect } from "react";

export default function VisitorTracker() {
  useEffect(() => {
    if (typeof window === "undefined") return;

    const hasVisited = localStorage.getItem("kovai_visited");
    if (!hasVisited) {
      const details = {
        userAgent: navigator.userAgent,
        language: navigator.language,
        referrer: document.referrer || "",
        screenResolution: `${window.screen.width}x${window.screen.height}`,
        timezone: Intl.DateTimeFormat().resolvedOptions().timeZone || "Unknown",
      };

      fetch("/api/track-visit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(details),
      })
        .then((res) => {
          if (res.ok) {
            localStorage.setItem("kovai_visited", "true");
          }
        })
        .catch((err) => {
          console.error("Error sending visitor tracking details:", err);
        });
    }
  }, []);

  return null;
}

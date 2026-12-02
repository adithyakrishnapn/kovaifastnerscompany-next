"use client";

import { useEffect } from "react";

export default function VisitorTracker() {
  useEffect(() => {
    if (typeof window === "undefined") return;

    const hasVisited = localStorage.getItem("kovai_visited");
    if (!hasVisited) {
      // Set the visited flag immediately to prevent duplicate requests on page navigation or refresh
      localStorage.setItem("kovai_visited", "true");

      fetch("/api/track-visit", { method: "POST" }).catch((err) => {
        console.error("Error updating visitor count:", err);
      });
    }
  }, []);

  return null;
}

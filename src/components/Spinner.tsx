"use client";

import { useEffect } from "react";

export default function Spinner() {
  useEffect(() => {
    const spinner = document.getElementById("spinner");
    
    // Remove the spinner after page loads completely
    const removeSpinner = () => {
      if (spinner) {
        spinner.classList.add("hide");
        // Remove from DOM after fade out animation
        setTimeout(() => {
          if (spinner && spinner.parentNode) {
            spinner.parentNode.removeChild(spinner);
          }
        }, 500);
      }
    };

    // Wait for page to fully load before removing spinner
    if (document.readyState === "complete") {
      // If already loaded, remove after a brief delay
      setTimeout(removeSpinner, 1500);
    } else {
      // Otherwise wait for load event
      window.addEventListener("load", () => {
        setTimeout(removeSpinner, 1500);
      });
    }

    return () => {
      window.removeEventListener("load", removeSpinner);
    };
  }, []);

  return (
    <div id="spinner" className="loading-overlay show">
      <div className="loading-container">
        <div className="loading-circle"></div>
        <div className="loading-circle"></div>
        <div className="loading-circle"></div>
        <div className="loading-text">Loading</div>
      </div>
    </div>
  );
}

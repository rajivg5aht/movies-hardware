"use client";

import { useState } from "react";

export function BlogShareButton({ title }: { title: string }) {
  const [message, setMessage] = useState("");

  const shareArticle = async () => {
    setMessage("");

    if (typeof navigator.share === "function") {
      try {
        await navigator.share({ title, url: window.location.href });
        return;
      } catch (error) {
        if (error instanceof DOMException && error.name === "AbortError") return;
        console.error("Native article sharing failed.", error);
      }
    }

    if (!navigator.clipboard) {
      setMessage("Sharing is not available in this browser.");
      return;
    }

    try {
      await navigator.clipboard.writeText(window.location.href);
      setMessage("Link copied.");
    } catch (error) {
      console.error("Could not copy the article link.", error);
      setMessage("Could not copy the link.");
    }
  };

  return (
    <div className="blog-share">
      <button type="button" onClick={shareArticle}>
        Share
      </button>
      <span role="status" aria-live="polite">
        {message}
      </span>
    </div>
  );
}

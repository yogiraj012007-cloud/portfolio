"use client";

import { useEffect } from "react";

export default function ScrollUnlocker() {
  useEffect(() => {
    // Force release scroll on mount — catches any stuck state from hot reload
    document.body.style.overflow = 'auto'
    document.documentElement.style.overflow = 'auto'

    return () => {
      document.body.style.overflow = 'auto'
      document.documentElement.style.overflow = 'auto'
    }
  }, [])

  return null;
}

"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { OPEN_RESUME_EVENT } from "@/lib/resume";

// The dialog only downloads the first time the resume is opened.
const ResumeDialog = dynamic(() => import("./ResumeDialog"), { ssr: false });

export default function ResumeHost() {
  // Where it was opened from, for the download event; null while closed.
  const [location, setLocation] = useState<string | null>(null);

  useEffect(() => {
    const onOpen = (e: Event) => setLocation((e as CustomEvent<{ location: string }>).detail?.location ?? "unknown");
    window.addEventListener(OPEN_RESUME_EVENT, onOpen);
    return () => window.removeEventListener(OPEN_RESUME_EVENT, onOpen);
  }, []);

  if (location === null) return null;
  return <ResumeDialog location={location} onClose={() => setLocation(null)} />;
}

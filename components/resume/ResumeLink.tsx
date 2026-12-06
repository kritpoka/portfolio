"use client";

import type { ComponentProps } from "react";
import { trackEvent } from "@/lib/analytics";
import { openResume } from "@/lib/resume";
import { RESUME_PATH } from "@/lib/site";

type Props = Omit<ComponentProps<"a">, "href"> & { location: string };

/**
 * Opens the resume preview. It stays a real link to the PDF, so it works
 * without JavaScript and ⌘/Ctrl/middle-click still opens the PDF in a new tab.
 */
export default function ResumeLink({ location, onClick, ...props }: Props) {
  return (
    <a
      {...props}
      href={RESUME_PATH}
      aria-haspopup="dialog"
      onClick={(e) => {
        onClick?.(e);
        trackEvent({ name: "Resume click", location });
        if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
        e.preventDefault();
        openResume(location);
      }}
    />
  );
}

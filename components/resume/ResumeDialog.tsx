"use client";

import * as Dialog from "@radix-ui/react-dialog";
import Image from "next/image";
import { trackEvent } from "@/lib/analytics";
import { RESUME_PREVIEW } from "@/lib/resume-preview";
import { RESUME_FILENAME, RESUME_PATH } from "@/lib/site";

type Props = { location: string; onClose: () => void };

/** Resume preview: the page as an image, with Download and Open-in-new-tab. */
export default function ResumeDialog({ location, onClose }: Props) {
  return (
    <Dialog.Root open onOpenChange={(open) => !open && onClose()}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-scrim" />
        <Dialog.Content
          aria-describedby={undefined}
          className="fixed inset-0 z-[51] m-auto flex h-[calc(100dvh-24px)] w-[min(840px,calc(100%-24px))] flex-col overflow-hidden rounded-xl border border-line bg-raise text-ink shadow-card outline-none sm:h-[calc(100dvh-48px)]"
        >
          <div className="flex items-center justify-between gap-2 border-b border-line py-2 pr-2 pl-4">
            <Dialog.Title className="label">Resume</Dialog.Title>
            <div className="flex items-center gap-2">
              <a
                href={RESUME_PATH}
                download={RESUME_FILENAME}
                onClick={() => trackEvent({ name: "Resume download", location })}
                className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-ink px-4 text-[15px] font-medium text-paper no-underline"
              >
                Download <span className="font-mono text-[11px] leading-none font-normal opacity-75">PDF</span>
              </a>
              <a href={RESUME_PATH} target="_blank" rel="noopener" className="btn text-[15px]" aria-label="Open PDF in a new tab">
                <span className="max-sm:hidden">Open</span>
                <span aria-hidden="true" className="text-muted">
                  ↗
                </span>
              </a>
              <Dialog.Close className="btn min-w-11 justify-center text-[15px]" aria-label="Close resume">
                ✕
              </Dialog.Close>
            </div>
          </div>
          <div className="min-h-0 flex-1 overflow-auto overscroll-contain bg-surface p-3 sm:p-6">
            <Image
              src={RESUME_PREVIEW.src}
              width={RESUME_PREVIEW.width}
              height={RESUME_PREVIEW.height}
              alt="Krit Poka's resume, one page. Download or open the PDF for selectable text."
              sizes="(min-width: 864px) 790px, calc(100vw - 50px)"
              loading="eager"
              className="mx-auto block h-auto w-full max-w-[790px] rounded-sm border border-line bg-white shadow-card"
            />
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

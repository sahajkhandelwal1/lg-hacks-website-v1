"use client";

import { useState } from "react";
import { Halftone } from "@/components/print/halftone";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { Marquee } from "@/components/ui/marquee";
import type { Photo } from "@/content/site";

/**
 * A moving strip of halftone photos from past events. Hovering a photo
 * shows it in colour; selecting it opens a larger colour view.
 */
export function PhotoStrip({ photos }: { photos: Photo[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const current = openIndex === null ? null : photos[openIndex];

  const step = (by: number) =>
    setOpenIndex((i) =>
      i === null ? i : (i + by + photos.length) % photos.length,
    );

  return (
    <section aria-label="Photos from past LG Hacks events" className="pb-14">
      <Marquee pauseOnHover className="border-y-2 py-4 [--duration:90s]">
        {photos.map((photo, i) => (
          <button
            key={photo.slug}
            type="button"
            onClick={() => setOpenIndex(i)}
            className="halftone-reveal strip-photo shrink-0"
            style={{ aspectRatio: `${photo.width} / ${photo.height}` }}
            aria-label={`View photo: ${photo.alt}`}
          >
            <Halftone
              photo={photo}
              dot={5}
              reveal
              plate={i % 3 === 1 ? "orange" : "paper"}
              className="size-full"
            />
          </button>
        ))}
      </Marquee>
      <p className="sheet mt-4 text-base">
        Photos from LG Hacks 1 and 2.0. Select one to see it in colour.
      </p>

      <Dialog
        open={current !== null}
        onOpenChange={(open) => !open && setOpenIndex(null)}
      >
        <DialogContent
          showCloseButton={false}
          onKeyDown={(event) => {
            if (event.key === "ArrowRight") step(1);
            if (event.key === "ArrowLeft") step(-1);
          }}
          className="flex max-h-[calc(100dvh-2rem)] w-full max-w-[calc(100%-2rem)] flex-col gap-0 bg-paper p-3 text-base text-blue ring-0 sm:max-w-4xl sm:p-4"
        >
          {current && openIndex !== null && (
            <>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={`/photos/${current.slug}-1600.webp`}
                alt={current.alt}
                width={current.width}
                height={current.height}
                className="min-h-0 w-full flex-1 bg-overprint object-contain"
              />
              <div className="mt-3 flex flex-wrap items-start justify-between gap-x-6 gap-y-3">
                <div className="max-w-[40rem]">
                  <DialogTitle className="font-display text-xl leading-none font-extrabold">
                    Photo {openIndex + 1} of {photos.length}
                  </DialogTitle>
                  <DialogDescription className="mt-1 text-base text-blue">
                    {current.alt}
                  </DialogDescription>
                </div>
                <div className="heading flex gap-2 text-lg">
                  <button
                    type="button"
                    onClick={() => step(-1)}
                    className="border-2 px-3 py-1.5"
                  >
                    Previous
                  </button>
                  <button
                    type="button"
                    onClick={() => step(1)}
                    className="border-2 px-3 py-1.5"
                  >
                    Next
                  </button>
                  <DialogClose className="border-2 border-blue bg-blue px-3 py-1.5 text-paper">
                    Close
                  </DialogClose>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
